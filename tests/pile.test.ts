import * as THREE from 'three'
import { describe, expect, test } from 'vitest'
import type { PileArea } from '../src/scripts/three/drops'
import { createPile } from '../src/scripts/three/pile'

const BALL_RADIUS = 1.25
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
  const [balls, books, coins, dumbbells] = pile.group.children.map(placedItems)
  return { pile, balls: balls!, books: books!, coins: coins!, dumbbells: dumbbells! }
}

describe('createPile', () => {
  test.each(areas)('コインと本がボールにめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { balls, books, coins } = settledPile(area)

    expect(Math.min(balls.length, books.length, coins.length)).toBeGreaterThan(0)
    const sinks = balls.flatMap((ball) => [...books, ...coins].map((item) => BALL_RADIUS * ball.scale - ball.position.distanceTo(item.position)))
    expect(Math.max(...sinks)).toBeLessThan(0)
  })

  test.each(areas)('床と左右の壁の内側に収まる: 幅 $halfWidth 量 $amount', (area) => {
    const { balls, books, coins, dumbbells } = settledPile(area)

    const all = [...balls, ...books, ...coins, ...dumbbells]
    expect(all.length).toBeGreaterThan(10)
    expect(all.every(({ position }) => position.y > 0 && Math.abs(position.x) < area.halfWidth)).toBe(true)
  })

  test('同じ広さでもう一度呼ぶと、同じ山を再現する', () => {
    const { pile, ...first } = settledPile(areas[0]!)
    pile.settle(areas[1]!)
    pile.settle(areas[0]!)

    const [balls, books, coins, dumbbells] = pile.group.children.map(placedItems)
    expect({ balls, books, coins, dumbbells }).toEqual(first)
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
