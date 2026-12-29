import { Body, Box, ConvexPolyhedron, Cylinder, Plane, Quaternion, SAPBroadphase, Sphere, Vec3, World, type Shape } from 'cannon-es'
import * as THREE from 'three'
import { planDrops, type Drop, type DropKind, type PileArea } from './drops'
import { createBall, createBook, createCoin, createCube, createDumbbell, createFan, createOrb, createPrism, FAN, PRISM } from './props'
import { bake, type ModelFactory } from './shapes'

type Collider = [shape: Shape, offset?: Vec3, orientation?: Quaternion]
interface Point {
  x: number
  y: number
}

const turned = (x: number, y: number, z: number, angle: number): Quaternion => new Quaternion().setFromAxisAngle(new Vec3(x, y, z), angle)
const FACE_FRONT = turned(1, 0, 0, Math.PI / 2)
const FACE_SIDE = turned(0, 0, 1, Math.PI / 2)
const APEX_UP = turned(1, 0, 0, -Math.PI / 2)
const CYLINDER_SIDES = 10
const PRISM_SIDES = 3

// 四角い箱で囲むと、扇の下の角に何も無いすき間ができ、ほかの小物が浮いて見える。
export function createFanCollider(scale: number): ConvexPolyhedron {
  const { outline, halfDepth } = FAN
  const vertices = [-halfDepth, halfDepth].flatMap((z) => outline.map(([x, y]) => new Vec3(x * scale, y * scale, z * scale)))
  const count = outline.length
  const front = outline.map((_, i) => count + i)
  const back = outline.map((_, i) => count - 1 - i)
  const sides = outline.map((_, i) => {
    const next = (i + 1) % count
    return [i, next, count + next, count + i]
  })
  return new ConvexPolyhedron({ vertices, faces: [front, back, ...sides] })
}

interface Kind {
  create: ModelFactory
  surface: THREE.MeshPhysicalMaterialParameters
  tints?: readonly string[]
  colliders: (scale: number) => Collider[]
}

const BLUE = '#2349e0'
const GREEN = '#1f9e63'
const PINK = '#ff8fab'
const RED = '#ff5a36'
const WHITE = '#ffffff'

/** 小物を足すときは、props.ts に形を作り、ここと drops.ts の DropKind・mix に1つずつ加える。 */
const kinds: Record<DropKind, Kind> = {
  cube: { create: createCube, surface: { roughness: 0.5 }, tints: [BLUE, WHITE, RED], colliders: (s) => [[new Box(new Vec3(s, s, s))]] },
  prism: {
    create: createPrism,
    surface: { roughness: 0.5 },
    tints: [GREEN, PINK, BLUE],
    colliders: (s) => [[new Cylinder(PRISM.radius * s, PRISM.radius * s, PRISM.depth * s, PRISM_SIDES), new Vec3(), APEX_UP]],
  },
  orb: { create: createOrb, surface: { roughness: 0.5 }, tints: [PINK, BLUE, WHITE], colliders: (s) => [[new Sphere(s)]] },
  ball: { create: createBall, surface: { roughness: 0.65 }, colliders: (s) => [[new Sphere(1.25 * s)]] },
  book: {
    create: createBook,
    surface: { roughness: 0.6 },
    tints: [WHITE, '#ff9d78', WHITE, '#ffd9a0'],
    colliders: (s) => [[new Box(new Vec3(s, 1.25 * s, 0.3 * s))]],
  },
  coin: {
    create: createCoin,
    surface: { roughness: 0.3, metalness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.18 },
    colliders: (s) => [[new Cylinder(0.78 * s, 0.78 * s, 0.3 * s, CYLINDER_SIDES), new Vec3(), FACE_FRONT]],
  },
  dumbbell: {
    create: createDumbbell,
    surface: { roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.18 },
    colliders: (s) => [-1, 1].map((side) => [new Cylinder(0.92 * s, 0.92 * s, 0.48 * s, CYLINDER_SIDES), new Vec3(1.23 * side * s, 0, 0), FACE_SIDE]),
  },
  cards: { create: createFan, surface: { roughness: 0.5 }, colliders: (s) => [[createFanCollider(s)]] },
}

// これより粗いと、速く落ちるコインがボールにめり込んだまま戻らない。
const STEP = 1 / 120
const MAX_STEPS_PER_FRAME = 6
const FRONT_WALL = 1.25
const BACK_WALL = -1.45
const HAND_RADIUS = 0.62
const HAND_PARKED_Y = -50
const HAND_MAX_SPEED = 22
const BURST_RADIUS = 2.6
const SLAM_GAP = 0.2
const LEAD_TURN = -0.2
const REST_AFTER = 5
const SETTLE_STEPS = 660
const CAPACITY = 64
const DETAIL = 0.62

interface Item {
  body: Body
  mesh: THREE.InstancedMesh
  index: number
  scale: number
}

interface Snapshot {
  count: number
  matrices: Float32Array
  colors: Float32Array
}

interface Pile {
  group: THREE.Group
  isResting: () => boolean
  reset: (area: PileArea) => void
  update: (seconds: number, pointer: Point | null) => void
  settle: (area: PileArea) => void
  burst: (point: Point) => void
  wake: () => void
}

function createKindMesh(kind: DropKind): THREE.InstancedMesh {
  const { create, surface } = kinds[kind]
  const surfaceMaterial = surface.clearcoat
    ? new THREE.MeshPhysicalMaterial({ vertexColors: true, ...surface })
    : new THREE.MeshStandardMaterial({ vertexColors: true, ...surface })
  const instanced = new THREE.InstancedMesh(bake(create, DETAIL), surfaceMaterial, CAPACITY)
  instanced.name = kind
  instanced.castShadow = instanced.receiveShadow = true
  instanced.frustumCulled = false
  // 色の有無でシェーダーが変わる。最初から付けておかないと、落下の最中に作り直しで引っかかる。
  instanced.setColorAt(0, new THREE.Color(WHITE))
  instanced.count = 0
  return instanced
}

const snapshotMesh = ({ count, instanceMatrix, instanceColor }: THREE.InstancedMesh): Snapshot => ({
  count,
  matrices: Float32Array.from(instanceMatrix.array),
  colors: Float32Array.from(instanceColor?.array ?? []),
})

function restoreMesh(mesh: THREE.InstancedMesh, { count, matrices, colors }: Snapshot): void {
  mesh.count = count
  mesh.instanceMatrix.array.set(matrices)
  mesh.instanceMatrix.needsUpdate = true
  if (!mesh.instanceColor) return
  mesh.instanceColor.array.set(colors)
  mesh.instanceColor.needsUpdate = true
}

export function createPile(onSlam: (x: number) => void): Pile {
  const kindNames = Object.keys(kinds) as DropKind[]
  const meshes = Object.fromEntries(kindNames.map((kind) => [kind, createKindMesh(kind)])) as Record<DropKind, THREE.InstancedMesh>
  const all = Object.values(meshes)
  const group = new THREE.Group().add(...all)

  const matrix = new THREE.Matrix4()
  const position = new THREE.Vector3()
  const rotation = new THREE.Quaternion()
  const size = new THREE.Vector3()
  const color = new THREE.Color()
  const settled = new Map<string, Snapshot[]>()
  let world = new World()
  let hand = new Body()
  let items: Item[] = []
  let queue: Drop[] = []
  let time = 0
  let pending = 0
  let restless = 0
  let hasSlammed = false

  function addWall(x: number, z: number, orientation: Quaternion): void {
    const wall = new Body({ type: Body.STATIC, shape: new Plane() })
    wall.position.set(x, 0, z)
    wall.quaternion.copy(orientation)
    world.addBody(wall)
  }

  function spawn({ kind, scale, x, y, z, speed, isLead = false }: Drop): void {
    const spin = items.length * 2.4
    const body = new Body({ mass: scale ** 3 * 10, linearDamping: 0.05, angularDamping: 0.25, fixedRotation: isLead })
    for (const collider of kinds[kind].colliders(scale)) body.addShape(...collider)
    body.position.set(x, y, z)
    body.velocity.set(0, -speed, 0)
    body.quaternion.setFromEuler(spin, spin * 1.7, spin * 0.6)
    body.angularVelocity.set(Math.sin(spin) * 4, Math.cos(spin) * 3, Math.sin(spin * 2) * 4)
    if (isLead) {
      // 傾くと四角・三角に見えなくなるので、回さずに正面を向けておく。
      body.quaternion.setFromEuler(0, LEAD_TURN, 0)
      body.angularVelocity.setZero()
    }
    world.addBody(body)
    const target = meshes[kind]
    const index = target.count++
    const tints = kinds[kind].tints ?? [WHITE]
    target.setColorAt(index, color.set(tints[index % tints.length]!))
    if (target.instanceColor) target.instanceColor.needsUpdate = true
    items.push({ body, mesh: target, index, scale })
  }

  function step(): void {
    time += STEP
    restless -= STEP
    while (queue[0] && queue[0].at <= time) spawn(queue.shift()!)
    world.step(STEP)
    const first = items[0]
    if (!hasSlammed && first && first.body.position.y < first.scale + SLAM_GAP) {
      hasSlammed = true
      onSlam(first.body.position.x)
    }
  }

  function syncMeshes(): void {
    for (const { body, mesh, index, scale } of items) {
      const { x, y, z, w } = body.quaternion
      position.set(body.position.x, body.position.y, body.position.z)
      mesh.setMatrixAt(index, matrix.compose(position, rotation.set(x, y, z, w), size.setScalar(scale)))
    }
    for (const mesh of all) mesh.instanceMatrix.needsUpdate = true
  }

  function moveHand(pointer: Point | null, seconds: number): void {
    if (!pointer) {
      hand.position.set(0, HAND_PARKED_Y, 0)
      hand.velocity.setZero()
      return
    }
    if (hand.position.y === HAND_PARKED_Y) {
      hand.position.set(pointer.x, pointer.y, 0.15)
      return
    }
    // 物理演算に押す強さを伝えるため、位置ではなく速さで動かす。
    const toSpeed = (distance: number): number => THREE.MathUtils.clamp(distance / seconds, -HAND_MAX_SPEED, HAND_MAX_SPEED)
    hand.velocity.set(toSpeed(pointer.x - hand.position.x), toSpeed(pointer.y - hand.position.y), 0)
  }

  const wake = (): void => {
    restless = REST_AFTER
  }
  // 細かい揺れが残って物理演算の自動停止が効かないため、時間で止めて電池の消費を抑える。
  const isResting = (): boolean => queue.length === 0 && restless <= 0

  function reset(area: PileArea): void {
    world = new World({ gravity: new Vec3(0, -24, 0) })
    world.broadphase = new SAPBroadphase(world)
    world.defaultContactMaterial.friction = 0.4
    world.defaultContactMaterial.restitution = 0.18
    items = []
    queue = planDrops(area)
    time = pending = 0
    hasSlammed = false
    restless = (queue.at(-1)?.at ?? 0) + REST_AFTER
    for (const mesh of all) mesh.count = 0
    addWall(0, 0, turned(1, 0, 0, -Math.PI / 2))
    addWall(0, BACK_WALL, new Quaternion())
    addWall(0, FRONT_WALL, turned(0, 1, 0, Math.PI))
    addWall(-area.halfWidth, 0, turned(0, 1, 0, Math.PI / 2))
    addWall(area.halfWidth, 0, turned(0, 1, 0, -Math.PI / 2))
    hand = new Body({ type: Body.KINEMATIC, shape: new Sphere(HAND_RADIUS) })
    hand.position.set(0, HAND_PARKED_Y, 0)
    world.addBody(hand)
  }

  return {
    group,
    isResting,
    wake,
    reset,
    update(seconds, pointer) {
      if (isResting()) return
      pending = Math.min(pending + seconds, STEP * MAX_STEPS_PER_FRAME)
      const count = Math.floor(pending / STEP)
      if (count === 0) return
      pending -= count * STEP
      moveHand(pointer, count * STEP)
      for (let i = 0; i < count; i++) step()
      syncMeshes()
    },
    settle(area) {
      const key = JSON.stringify(area)
      const known = settled.get(key)
      reset(area)
      if (known) {
        queue = []
        known.forEach((snapshot, i) => restoreMesh(all[i]!, snapshot))
      } else {
        for (let i = 0; i < SETTLE_STEPS; i++) step()
        syncMeshes()
        settled.set(key, all.map(snapshotMesh))
      }
      restless = 0
    },
    burst({ x, y }) {
      wake()
      for (const { body } of items) {
        const dx = body.position.x - x
        const dy = body.position.y - y + 0.5
        const distance = Math.hypot(dx, dy, 0.4)
        if (distance >= BURST_RADIUS) continue
        const force = (BURST_RADIUS - distance) * 6
        body.velocity.x += (dx / distance) * force
        body.velocity.y += (dy / distance) * force + force * 0.8
        if (body.fixedRotation) continue
        body.angularVelocity.x += force * 0.4
        body.angularVelocity.z -= dx * force * 0.4
      }
    },
  }
}
