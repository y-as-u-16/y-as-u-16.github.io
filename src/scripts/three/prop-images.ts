import * as THREE from 'three'
import { propFactories } from './scenes'
import { createView } from './view'

const MARGIN = 1.04

/** 小物を1つずつ、背景が透明な正方形の PNG（data URL）にする。npm run props が使う。 */
export function renderPropImages(size: number): Record<string, string> {
  const canvas = document.createElement('canvas')
  const { renderer, scene, camera, sun } = createView(canvas, false, true)
  sun.castShadow = true
  scene.traverse((part) => {
    if (part instanceof THREE.Mesh) part.visible = false
  })
  renderer.setSize(size, size, false)

  const render = (create: () => THREE.Object3D): string => {
    const prop = create()
    prop.traverse((part) => {
      if (!(part instanceof THREE.Mesh)) return
      part.castShadow = true
      part.receiveShadow = true
    })
    const holder = new THREE.Group().add(prop)
    const bounds = new THREE.Box3().setFromObject(holder, true)
    holder.position.copy(bounds.getCenter(new THREE.Vector3())).negate()
    const { x, y, z } = bounds.getSize(new THREE.Vector3())
    const halfHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    camera.position.set(0, 0, (Math.max(x, y) * MARGIN) / (2 * halfHeight) + z / 2)
    scene.add(holder)
    renderer.render(scene, camera)
    scene.remove(holder)
    return canvas.toDataURL('image/png')
  }

  return Object.fromEntries(Object.entries(propFactories).map(([id, create]) => [id, render(create)]))
}
