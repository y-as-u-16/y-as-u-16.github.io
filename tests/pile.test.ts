import * as THREE from 'three'
import { describe, expect, test } from 'vitest'
import type { DropKind, PileArea } from '../src/scripts/three/drops'
import { createPile } from '../src/scripts/three/pile'

const BALL_RADIUS = 1.25
const ORB_RADIUS = 1
const CUBE_HALF = 1
const areas: PileArea[] = [
  { halfWidth: 5.28, height: 6.31, isWide: true, amount: 1 },
  { halfWidth: 5.28, height: 6.31, isWide: true, amount: 0.62 },
  { halfWidth: 1.46, height: 6.31, isWide: false, amount: 1 },
]

interface Placed {
  position: THREE.Vector3
  scale: number
}

const placedItems = (mesh: THREE.Object3D | undefined): Placed[] => {
  if (!(mesh instanceof THREE.InstancedMesh)) throw new Error('山の部品がありません')
  return Array.from({ length: mesh.count }, (_, i) => {
    const matrix = new THREE.Matrix4()
    mesh.getMatrixAt(i, matrix)
    return { position: new THREE.Vector3().setFromMatrixPosition(matrix), scale: new THREE.Vector3().setFromMatrixScale(matrix).x }
  })
}

const settledPile = (area: PileArea) => {
  const pile = createPile(() => {})
  pile.settle(area)
  return { pile, itemsOf: (kind: DropKind) => placedItems(pile.group.getObjectByName(kind)), all: pile.group.children.flatMap(placedItems) }
}

const deepestSink = (rounds: Placed[], radius: number, others: Placed[], reach = 0): number =>
  Math.max(...rounds.flatMap((round) => others.map((other) => radius * round.scale + reach * other.scale - round.position.distanceTo(other.position))))

describe('createPile', () => {
  test.each(areas)('コインと本がボールにめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { itemsOf } = settledPile(area)
    const [balls, books, coins] = [itemsOf('ball'), itemsOf('book'), itemsOf('coin')]

    expect(Math.min(balls.length, books.length, coins.length)).toBeGreaterThan(0)
    expect(deepestSink(balls, BALL_RADIUS, [...books, ...coins])).toBeLessThan(0)
  })

  test.each(areas)('大きな積み木どうしや小物が、丸い積み木にめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { itemsOf } = settledPile(area)
    const orbs = itemsOf('orb')

    expect(orbs.length).toBeGreaterThan(0)
    expect(deepestSink(orbs, ORB_RADIUS, itemsOf('cube'), CUBE_HALF)).toBeLessThan(0.05)
    expect(deepestSink(orbs, ORB_RADIUS, [...itemsOf('book'), ...itemsOf('coin')])).toBeLessThan(0)
  })

  test.each(areas)('大きな四角・三角・丸は、山が落ち着いたあとも床の上にある: 幅 $halfWidth 量 $amount', (area) => {
    const { itemsOf } = settledPile(area)

    for (const kind of ['cube', 'prism', 'orb'] as const) {
      const lead = itemsOf(kind)[0]!
      expect(lead.position.y).toBeGreaterThan(lead.scale * 0.6)
    }
  })

  test.each(areas)('大きな三角は、頂点を上にして落ち着く: 幅 $halfWidth 量 $amount', (area) => {
    const { pile } = settledPile(area)
    const prisms = pile.group.getObjectByName('prism') as THREE.InstancedMesh
    const matrix = new THREE.Matrix4()
    prisms.getMatrixAt(0, matrix)

    const apex = new THREE.Vector3(0, 1, 0).transformDirection(matrix)
    expect(apex.y).toBeGreaterThan(0.8)
  })

  test.each(areas)('床と左右の壁の内側に収まる: 幅 $halfWidth 量 $amount', (area) => {
    const { all } = settledPile(area)

    expect(all.length).toBeGreaterThan(10)
    expect(all.every(({ position }) => position.y > 0 && Math.abs(position.x) < area.halfWidth)).toBe(true)
  })

  test('同じ広さでもう一度呼ぶと、同じ山を再現する', () => {
    const { pile, all } = settledPile(areas[0]!)
    pile.settle(areas[1]!)
    pile.settle(areas[0]!)

    expect(pile.group.children.flatMap(placedItems)).toEqual(all)
  })

  test('画面で動かすと落ちてきて、やがて止まり、つつくと動き出す', () => {
    const pile = createPile(() => {})
    const run = (seconds: number) => {
      for (let i = 0; i < seconds * 60; i++) pile.update(1 / 60, null)
    }
    pile.reset(areas[2]!)
    run(1)
    const falling = pile.group.children.flatMap(placedItems)
    run(9)
    const resting = pile.group.children.flatMap(placedItems)

    expect(falling.length).toBeGreaterThan(0)
    expect(resting.length).toBeGreaterThan(falling.length)
    expect(pile.isResting()).toBe(true)

    pile.burst({ x: 0, y: 1 })
    run(0.2)
    expect(pile.isResting()).toBe(false)
    expect(pile.group.children.flatMap(placedItems)).not.toEqual(resting)
  })
})
