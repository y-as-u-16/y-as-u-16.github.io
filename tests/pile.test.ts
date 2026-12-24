import * as THREE from 'three'
import { describe, expect, test } from 'vitest'
import type { PileArea } from '../src/scripts/three/drops'
import { createPile } from '../src/scripts/three/pile'

const BALL_RADIUS = 1.25
const VISIBLE_SINK = 0.12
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
  pile.reset(area)
  pile.settle()
  const [balls, books, coins, dumbbells] = pile.group.children.map(placedItems)
  return { pile, balls: balls!, books: books!, coins: coins!, dumbbells: dumbbells! }
}

describe('createPile', () => {
  test.each(areas)('コインと本がボールにめり込まない: 幅 $halfWidth 量 $amount', (area) => {
    const { balls, books, coins } = settledPile(area)

    const sinks = balls.flatMap((ball) => [...books, ...coins].map((item) => BALL_RADIUS * ball.scale - ball.position.distanceTo(item.position)))
    expect(Math.max(...sinks)).toBeLessThan(VISIBLE_SINK)
  })

  test.each(areas)('床と左右の壁の内側に収まる: 幅 $halfWidth 量 $amount', (area) => {
    const { balls, books, coins, dumbbells } = settledPile(area)

    const all = [...balls, ...books, ...coins, ...dumbbells]
    expect(all.length).toBeGreaterThan(10)
    expect(all.every(({ position }) => position.y > 0 && Math.abs(position.x) < area.halfWidth)).toBe(true)
  })

  test('落ち着いたら止まり、つつくと動き出す', () => {
    const { pile } = settledPile(areas[0]!)

    expect(pile.isResting()).toBe(true)
    pile.burst({ x: 0, y: 1 })
    expect(pile.isResting()).toBe(false)
  })
})
