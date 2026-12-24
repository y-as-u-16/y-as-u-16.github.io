import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { material, mesh } from './models'
import type { Model } from './scenes'

const COLUMNS = 32
const ROWS = 24
const CELL = 0.21
const RISE = 1.7

const ramp = [
  { at: 0, color: new THREE.Color('#142c9b') },
  { at: 0.35, color: new THREE.Color('#3f6bff') },
  { at: 0.62, color: new THREE.Color('#bcd4ff') },
  { at: 0.8, color: new THREE.Color('#fff6d0') },
  { at: 1, color: new THREE.Color('#ffc21a') },
]
const hills = [
  { x: -0.42, z: 0.1, width: 0.3, height: 0.75, phase: 0 },
  { x: 0.35, z: -0.28, width: 0.26, height: 1, phase: 2 },
  { x: 0.45, z: 0.45, width: 0.34, height: 0.7, phase: 4 },
  { x: -0.2, z: -0.6, width: 0.25, height: 0.55, phase: 1 },
]
const pinnedHills = hills.slice(0, 3)

function shade(height: number, target: THREE.Color): THREE.Color {
  const upper = Math.max(1, ramp.findIndex(({ at }) => at >= height))
  const from = ramp[upper - 1]!
  const to = ramp[upper]!
  return target.copy(from.color).lerp(to.color, THREE.MathUtils.clamp((height - from.at) / (to.at - from.at), 0, 1))
}

function heightAt(x: number, z: number, time: number): number {
  const sum = hills.reduce((total, hill) => {
    const dx = x - hill.x - Math.sin(time * 0.35 + hill.phase) * 0.1
    const dz = z - hill.z - Math.cos(time * 0.3 + hill.phase) * 0.1
    const swell = 0.8 + 0.2 * Math.sin(time * 0.8 + hill.phase)
    return total + hill.height * swell * Math.exp(-(dx * dx + dz * dz) / (hill.width * hill.width))
  }, 0.03)
  return Math.min(1, sum)
}

function createPin(): THREE.Group {
  const profile = [[0, 0], [0.05, 0.06], [0.2, 0.42], [0.3, 0.62], [0.34, 0.8], [0.3, 0.98], [0.17, 1.12], [0, 1.16]] as const
  const curve = new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y)))
  return new THREE.Group().add(
    mesh(new THREE.LatheGeometry(curve.getPoints(40), 40), material('#ff4a2e', 0.32)),
    mesh(new THREE.SphereGeometry(0.16, 24, 16), material('#ffffff', 0.4), 0, 0.82, 0.24),
  )
}

export function createTerrain(): Model {
  const block = new RoundedBoxGeometry(CELL * 0.9, 1, CELL * 0.9, 1, 0.025).translate(0, 0.5, 0)
  const blocks = new THREE.InstancedMesh(block, material('#ffffff', 0.5), COLUMNS * ROWS)
  blocks.frustumCulled = false
  const pins = pinnedHills.map((hill) => ({ hill, pin: createPin() }))
  const holder = new THREE.Object3D()
  const color = new THREE.Color()
  const toWorldX = (x: number): number => (x * COLUMNS * CELL) / 2
  const toWorldZ = (z: number): number => (z * ROWS * CELL) / 2

  return {
    root: new THREE.Group().add(blocks, ...pins.map(({ pin }) => pin)),
    tick(time) {
      for (let column = 0; column < COLUMNS; column++) {
        for (let row = 0; row < ROWS; row++) {
          const x = (column / (COLUMNS - 1)) * 2 - 1
          const z = (row / (ROWS - 1)) * 2 - 1
          const height = heightAt(x, z, time)
          const index = column * ROWS + row
          holder.position.set(toWorldX(x), 0, toWorldZ(z))
          holder.scale.set(1, 0.12 + height * RISE, 1)
          holder.updateMatrix()
          blocks.setMatrixAt(index, holder.matrix)
          blocks.setColorAt(index, shade(height, color))
        }
      }
      blocks.instanceMatrix.needsUpdate = true
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true
      pins.forEach(({ hill, pin }, i) => {
        const hop = Math.abs(Math.sin(time * 1.6 + i)) * 0.22
        pin.position.set(toWorldX(hill.x), 0.3 + heightAt(hill.x, hill.z, time) * RISE + hop, toWorldZ(hill.z))
      })
    },
  }
}
