import * as THREE from 'three'
import type { AppId } from '../../data/apps'
import type { WorkId } from '../../data/home'
import { createGallery } from './gallery'
import { createPhone } from './phone'
import { createBall, createBook, createCards, createCoin, createDumbbell } from './props'
import { bake, material, mesh, type Model } from './shapes'
import { createTerrain } from './terrain'

export type SceneId = AppId | WorkId

interface SceneContext {
  screenUrl: string
  onLoad: (texture: THREE.Texture) => void
}

type Triple = [number, number, number]

function place<T extends THREE.Object3D>(target: T, position: Triple, scale: number, rotation: Triple): T {
  target.position.set(...position)
  target.scale.setScalar(scale)
  target.rotation.set(...rotation)
  return target
}

const createStandingPhone = ({ screenUrl, onLoad }: SceneContext): THREE.Group =>
  place(createPhone(screenUrl, onLoad), [-0.62, 0.1, -0.3], 1, [0.02, 0.42, 0.07])

function phoneWith(context: SceneContext, prop: THREE.Object3D, sway: (time: number) => Triple): Model {
  const [x, y, z] = prop.rotation.toArray() as Triple
  return {
    root: new THREE.Group().add(createStandingPhone(context), prop),
    tick(time) {
      const [dx, dy, dz] = sway(time)
      prop.rotation.set(x + dx, y + dy, z + dz)
    },
  }
}

const MONTHS = 12

function createEmblem(): { emblem: THREE.Group; coin: THREE.Group } {
  const coin = createCoin()
  const track = mesh(new THREE.TorusGeometry(1.32, 0.13, 20, 100), material('#5fbf90', 0.6))
  const arcLength = Math.PI * 1.25
  const arc = mesh(new THREE.TorusGeometry(1.32, 0.17, 24, 100, arcLength), material('#1d5f43', 0.4))
  arc.rotation.z = Math.PI / 2 - arcLength
  const caps = [0, arcLength].map((angle) => mesh(new THREE.SphereGeometry(0.17, 24, 16), arc.material as THREE.Material, Math.cos(angle) * 1.32, Math.sin(angle) * 1.32))
  arc.add(...caps)
  return { emblem: new THREE.Group().add(coin, track, arc), coin }
}

function createSubscriptionScene(context: SceneContext): Model {
  const { emblem, coin } = createEmblem()
  place(emblem, [1.2, -1.1, 1.1], 1, [0.08, -0.35, 0])

  const coinShape = bake(createCoin, 0.62)
  const coinSurface = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.3 })
  const orbit = place(new THREE.Group(), [-0.3, 0.2, 0], 1, [0.3, 0, -0.36])
  const months = Array.from({ length: MONTHS }, (_, i) => {
    const angle = (i / MONTHS) * Math.PI * 2
    return place(mesh(coinShape, coinSurface), [Math.cos(angle) * 2.35, 0, Math.sin(angle) * 2.35], 0.34, [0, 0, 0])
  })
  orbit.add(...months)

  return {
    root: new THREE.Group().add(createStandingPhone(context), emblem, orbit),
    tick(time) {
      coin.rotation.y = Math.sin(time * 0.8) * 0.6
      emblem.rotation.y = -0.35 + Math.sin(time * 0.5) * 0.12
      orbit.rotation.y = time * 0.35
      months.forEach((month, i) => {
        month.rotation.y = -time * 0.35 + Math.sin(time + i) * 0.5
      })
    },
  }
}

// アプリのアイコンと同じ傾き。後ろのカードから順に並ぶ。
const CARD_TILTS = [-0.38, -0.07, 0.23]

function createCardScene(context: SceneContext): Model {
  const cards = createCards()
  const fan = place(new THREE.Group().add(...cards), [0.72, -2.4, 1.1], 0.9, [0.06, -0.3, 0])
  return {
    root: new THREE.Group().add(createStandingPhone(context), fan),
    tick(time) {
      const spread = 1 + Math.sin(time * 0.9) * 0.22
      cards.forEach((card, i) => {
        card.rotation.z = CARD_TILTS[i]! * spread
      })
      fan.rotation.y = -0.3 + Math.sin(time * 0.6) * 0.14
    },
  }
}

function createFan(): THREE.Group {
  const cards = createCards()
  cards.forEach((card, i) => {
    card.rotation.z = CARD_TILTS[i]!
  })
  return new THREE.Group().add(...cards)
}

/** カードから飛び出す画像にするときの、小物と向き。 */
export const propFactories: Record<AppId, () => THREE.Object3D> = {
  basematch: () => place(createBall(), [0, 0, 0], 1, [0.35, -0.3, 0.25]),
  cookory: () => place(createBook(), [0, 0, 0], 1, [0.22, -0.5, -0.16]),
  subslife: () => place(createEmblem().emblem, [0, 0, 0], 1, [0.16, -0.5, 0.06]),
  liftra: () => place(createDumbbell(), [0, 0, 0], 1, [0.3, 0.5, -0.3]),
  asobento: () => place(createFan(), [0, 0, 0], 1, [0.12, -0.4, 0]),
}

export const sceneFactories: Record<SceneId, (context: SceneContext) => Model> = {
  basematch: (context) =>
    phoneWith(context, place(createBall(), [1.1, -1.15, 1.15], 1.02, [0.35, -0.3, 0.25]), (t) => [t * 0.25, t * 0.4, 0]),
  cookory: (context) =>
    phoneWith(context, place(createBook(), [1.2, -1.05, 1.1], 0.98, [0.1, -0.45, -0.14]), (t) => [0, Math.sin(t * 0.8) * 0.16, 0]),
  subslife: createSubscriptionScene,
  liftra: (context) =>
    phoneWith(context, place(createDumbbell(), [0.75, -1.2, 1.35], 0.92, [0.3, 0.5, -0.3]), (t) => [
      Math.sin(t * 0.9) * 0.12,
      Math.sin(t * 0.6) * 0.22,
      Math.sin(t * 1.1) * 0.08,
    ]),
  asobento: createCardScene,
  map: createTerrain,
  photo: createGallery,
}

interface Pose {
  rotation: Triple
  wideX: number
  wideScale: number
  narrowScale: number
}

const standard: Pose = { rotation: [0, 0, 0], wideX: 0.5, wideScale: 1, narrowScale: 1 }
const special: Partial<Record<SceneId, Pose>> = {
  map: { rotation: [0.62, -0.55, 0], wideX: 0.58, wideScale: 1.02, narrowScale: 1.02 },
  photo: { rotation: [0.12, 0, -0.16], wideX: 0.5, wideScale: 0.98, narrowScale: 0.84 },
}
export const poseOf = (id: SceneId): Pose => special[id] ?? standard
export const isSceneId = (id: string): id is SceneId => Object.hasOwn(sceneFactories, id)
