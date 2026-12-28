import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export interface Model {
  root: THREE.Object3D
  tick: (time: number) => void
}

/** detail は丸みの細かさ。たくさん並べる物は 1 より小さくして軽くする。 */
export type ModelFactory = (detail?: number) => THREE.Group

export const material = (color: string, roughness = 0.55, metalness = 0): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness })

export function mesh(geometry: THREE.BufferGeometry, surface: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const result = new THREE.Mesh(geometry, surface)
  result.position.set(x, y, z)
  return result
}

const HALF_TURN = Math.PI

export function roundedRect(width: number, height: number, radius: number): THREE.Shape {
  const x = width / 2 - radius
  const y = height / 2 - radius
  return new THREE.Shape()
    .absarc(x, -y, radius, -HALF_TURN / 2, 0)
    .absarc(x, y, radius, 0, HALF_TURN / 2)
    .absarc(-x, y, radius, HALF_TURN / 2, HALF_TURN)
    .absarc(-x, -y, radius, HALF_TURN, HALF_TURN * 1.5)
}

export function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts)
  if (!merged) throw new Error('形をまとめられません')
  return merged
}

/** 複数の部品を、色を頂点に持たせた1つの形にまとめる。描画回数を減らすため。 */
export function bake(create: ModelFactory, detail: number): THREE.BufferGeometry {
  const root = create(detail)
  root.updateMatrixWorld(true)
  const parts: THREE.BufferGeometry[] = []
  root.traverse((part) => {
    if (!(part instanceof THREE.Mesh) || !(part.material instanceof THREE.MeshStandardMaterial)) return
    const geometry: THREE.BufferGeometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone()
    geometry.applyMatrix4(part.matrixWorld)
    geometry.deleteAttribute('uv')
    const count = geometry.getAttribute('position').count
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) part.material.color.toArray(colors, i * 3)
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    parts.push(geometry)
  })
  return merge(parts)
}
