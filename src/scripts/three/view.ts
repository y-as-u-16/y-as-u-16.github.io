import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { isSoftwareRenderer } from './quality'

export const CAMERA_DISTANCE = 11
const FIELD_OF_VIEW = 32
export const VIEW_HEIGHT = 2 * Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * CAMERA_DISTANCE

export interface View {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  sun: THREE.DirectionalLight
}

export function usesSoftwareRenderer(): boolean {
  const context = document.createElement('canvas').getContext('webgl2')
  if (!context) throw new Error('WebGL2 が使えません')
  const info = context.getExtension('WEBGL_debug_renderer_info')
  const name = info ? String(context.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
  context.getExtension('WEBGL_lose_context')?.loseContext()
  return isSoftwareRenderer(name)
}

export function createView(canvas: HTMLCanvasElement, isNarrow: boolean, antialias: boolean): View {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias, alpha: true })
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const scene = new THREE.Scene()
  const environment = new THREE.PMREMGenerator(renderer)
  scene.environment = environment.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.7
  environment.dispose()

  const sun = new THREE.DirectionalLight('#ffffff', 2.1)
  sun.position.set(-5, 8, 9)
  sun.shadow.mapSize.setScalar(isNarrow ? 1024 : 2048)
  sun.shadow.radius = 5
  sun.shadow.normalBias = 0.03
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 6, bottom: -6, near: 1, far: 26 })
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.ShadowMaterial({ opacity: isNarrow ? 0.17 : 0.26 }))
  wall.position.z = -1.7
  wall.receiveShadow = true
  scene.add(sun, wall)

  return { renderer, scene, camera: new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 60), sun }
}
