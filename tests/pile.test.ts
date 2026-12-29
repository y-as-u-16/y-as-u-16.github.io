import * as THREE from 'three'
import { describe, expect, test } from 'vitest'
import type { DropKind, PileArea } from '../src/scripts/three/drops'
import { createFanCollider, createPile } from '../src/scripts/three/pile'
import { createFan } from '../src/scripts/three/props'
import { bake } from '../src/scripts/three/shapes'

const BALL_RADIUS = 1.25
const ORB_RADIUS = 1
const CUBE_HALF = 1
// 大きな積み木が回れる作りだと、三角が大きく傾く広さ。
const tiltProneArea: PileArea = { halfWidth: 1.71, height: 6.31, isWide: false, amount: 1 }
const LEAD_FRONT_DIRECTION = new THREE.Vector3(Math.sin(-0.2), 0, Math.cos(-0.2))
const areas: PileArea[] = [
  { halfWidth: 5.28, height: 6.31, isWide: true, amount: 1 },
  { halfWidth: 5.28, height: 6.31, isWide: true, amount: 0.62 },
  { halfWidth: 3.2, height: 6.31, isWide: true, amount: 1 },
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

const pointsOf = (geometry: THREE.BufferGeometry): THREE.Vector3[] => {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  return Array.from({ length: position.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(position, i))
}

const placedShapes = (mesh: THREE.Object3D | undefined): THREE.Vector3[][] => {
  if (!(mesh instanceof THREE.InstancedMesh)) throw new Error('山の部品がありません')
  return Array.from({ length: mesh.count }, (_, i) => {
    const matrix = new THREE.Matrix4()
    mesh.getMatrixAt(i, matrix)
    return pointsOf(mesh.geometry.clone().applyMatrix4(matrix))
  })
}

const reachTo = (points: readonly { x: number; y: number }[], angle: number): number =>
  points.reduce((reach, { x, y }) => Math.max(reach, x * Math.cos(angle) + y * Math.sin(angle)), -Infinity)

const firstOf = (mesh: THREE.Object3D | undefined): { matrix: THREE.Matrix4; geometry: THREE.BufferGeometry } => {
  if (!(mesh instanceof THREE.InstancedMesh)) throw new Error('山の部品がありません')
  const matrix = new THREE.Matrix4()
  mesh.getMatrixAt(0, matrix)
  return { matrix, geometry: mesh.geometry.clone() }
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

  test.each(areas)('四角・本・コインが、丸い積み木にめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { itemsOf } = settledPile(area)
    const orbs = itemsOf('orb')

    expect(orbs.length).toBeGreaterThan(0)
    expect(deepestSink(orbs, ORB_RADIUS, itemsOf('cube'), CUBE_HALF)).toBeLessThan(0.05)
    expect(deepestSink(orbs, ORB_RADIUS, [...itemsOf('book'), ...itemsOf('coin')])).toBeLessThan(0)
  })

  test.each(areas)('カードの端まで、丸い物・床・左右の壁にめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { pile, itemsOf } = settledPile(area)
    const shapes = placedShapes(pile.group.getObjectByName('cards'))
    const points = shapes.flat()
    const rounds = [
      ...itemsOf('ball').map(({ position, scale }) => ({ position, radius: BALL_RADIUS * scale })),
      ...itemsOf('orb').map(({ position, scale }) => ({ position, radius: ORB_RADIUS * scale })),
    ]
    const sinks = rounds.map(({ position, radius }) => radius - points.reduce((nearest, point) => Math.min(nearest, point.distanceTo(position)), Infinity))

    expect(shapes.length).toBeGreaterThan(0)
    expect(Math.max(...sinks)).toBeLessThan(0.03)
    expect(points.every(({ y }) => y > -0.05)).toBe(true)
    expect(points.every(({ x }) => Math.abs(x) < area.halfWidth + 0.05)).toBe(true)
  })

  test('カードの当たり判定が、見た目の輪郭・厚みとそろっている', () => {
    const { vertices, faces, faceNormals } = createFanCollider(1)
    const points = pointsOf(bake(createFan, 1))
    const gaps = Array.from({ length: 72 }, (_, i) => {
      const angle = (i / 72) * Math.PI * 2
      return reachTo(vertices, angle) - reachTo(points, angle)
    })
    const depthOf = (list: readonly { z: number }[]) => list.reduce((depth, { z }) => Math.max(depth, Math.abs(z)), 0)

    expect(Math.min(...gaps)).toBeGreaterThan(-0.06)
    expect(Math.max(...gaps)).toBeLessThan(0.12)
    expect(Math.abs(depthOf(vertices) - depthOf(points))).toBeLessThan(0.02)
    expect(faces.every(([first], i) => faceNormals[i]!.dot(vertices[first!]!) > 0)).toBe(true)
  })

  test.each([...areas, tiltProneArea])('大きな四角と三角は正面を向いて床に立ち、丸は四角の上に乗る: 幅 $halfWidth 量 $amount', (area) => {
    const { pile, itemsOf } = settledPile(area)

    for (const kind of ['cube', 'prism'] as const) {
      const { matrix, geometry } = firstOf(pile.group.getObjectByName(kind))
      const { min, max } = new THREE.Box3().setFromBufferAttribute(geometry.applyMatrix4(matrix).getAttribute('position') as THREE.BufferAttribute)
      const front = new THREE.Vector3(0, 0, 1).transformDirection(matrix)

      expect(Math.abs(min.y)).toBeLessThan(0.015)
      expect(Math.max(-min.x, max.x)).toBeLessThan(area.halfWidth)
      expect(front.angleTo(LEAD_FRONT_DIRECTION)).toBeLessThan(0.01)
    }
    const [cube] = itemsOf('cube')
    const [orb] = itemsOf('orb')
    expect(orb!.position.y).toBeGreaterThan(cube!.position.y + cube!.scale * CUBE_HALF)
    const apex = new THREE.Vector3(0, 1, 0).transformDirection(firstOf(pile.group.getObjectByName('prism')).matrix)
    expect(apex.y).toBeGreaterThan(0.99)
  })

  test('最初の積み木が床に着くときに、1回だけ知らせる', () => {
    const slams: number[] = []
    const heights: number[] = []
    const pile = createPile((x) => slams.push(x))
    pile.reset(areas[0]!)
    for (let i = 0; i < 180; i++) {
      const known = slams.length
      pile.update(1 / 60, null)
      if (slams.length === known) continue
      const [cube] = placedItems(pile.group.getObjectByName('cube'))
      heights.push(cube!.position.y - cube!.scale * CUBE_HALF)
    }

    expect(slams).toHaveLength(1)
    expect(slams[0]).toBeGreaterThan(0)
    expect(heights[0]).toBeLessThan(0.25)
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

  test('つついて跳ねても、大きな三角は傾かない', () => {
    const pile = createPile(() => {})
    const run = (seconds: number) => {
      for (let i = 0; i < seconds * 60; i++) pile.update(1 / 60, null)
    }
    const prism = () => firstOf(pile.group.getObjectByName('prism')).matrix
    pile.reset(tiltProneArea)
    run(9)
    const resting = prism()
    pile.burst({ x: 0.8, y: 0.2 })
    run(0.2)
    const bounced = prism()
    run(6)

    expect(bounced.equals(resting)).toBe(false)
    for (const matrix of [bounced, prism()]) expect(new THREE.Vector3(0, 1, 0).transformDirection(matrix).y).toBeGreaterThan(0.99)
  })

  test('画面で動かすと落ちてきて、やがて止まり、つつくと動き出す', () => {
    const pile = createPile(() => {})
    const run = (seconds: number) => {
      for (let i = 0; i < seconds * 60; i++) pile.update(1 / 60, null)
    }
    pile.reset(areas.at(-1)!)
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
