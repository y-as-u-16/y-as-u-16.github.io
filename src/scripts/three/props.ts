import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { material, merge, mesh, roundedRect, type ModelFactory } from './shapes'

const FULL_TURN = Math.PI * 2

class FunctionCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private readonly at: (t: number) => [number, number, number]) {
    super()
  }

  override getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    return target.set(...this.at(t))
  }
}

const steps = (count: number, detail: number): number => Math.max(6, Math.round(count * detail))
const roundedBox = (w: number, h: number, d: number, radius: number, detail: number): RoundedBoxGeometry =>
  new RoundedBoxGeometry(w, h, d, detail < 1 ? 2 : 5, radius)

// 色は並べるときに1つずつ付けるので、ここでは白にしておく。
const paint = (): THREE.MeshStandardMaterial => material('#ffffff', 0.5)

export const createCube: ModelFactory = (detail = 1) => new THREE.Group().add(mesh(roundedBox(2, 2, 2, 0.18, detail), paint()))

export const createOrb: ModelFactory = (detail = 1) =>
  new THREE.Group().add(mesh(new THREE.SphereGeometry(1, steps(64, detail), steps(48, detail)), paint()))

/** 角の向きは、30度を1とした数で、左回りの順に渡す。 */
const roundedTriangle = (reach: number, corner: number, sixths: readonly [number, number, number]): THREE.Shape =>
  sixths.reduce((shape, sixth) => {
    const angle = (sixth * Math.PI) / 6
    return shape.absarc(Math.cos(angle) * reach, Math.sin(angle) * reach, corner, angle - Math.PI / 3, angle + Math.PI / 3)
  }, new THREE.Shape())

export const PRISM = { radius: 1.4, depth: 1.5 } as const

export const createPrism: ModelFactory = (detail = 1) => {
  const corner = 0.1
  const bevel = 0.08
  const reach = PRISM.radius - 2 * (corner + bevel)
  const triangle = roundedTriangle(reach, corner, [-5, -1, 3])
  const depth = PRISM.depth - bevel * 2
  const geometry = new THREE.ExtrudeGeometry(triangle, {
    depth,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: steps(12, detail),
  })
  return new THREE.Group().add(mesh(geometry.translate(0, 0, -depth / 2), paint()))
}

export const createBall: ModelFactory = (detail = 1) => {
  const radius = 1.25
  const a = 0.72
  const b = 0.28
  const c = 2 * Math.sqrt(a * b)
  const seam = new FunctionCurve((t) => {
    const u = t * FULL_TURN
    return [(a * Math.cos(u) + b * Math.cos(3 * u)) * radius, (a * Math.sin(u) - b * Math.sin(3 * u)) * radius, c * Math.sin(2 * u) * radius]
  })
  const count = detail < 1 ? 64 : 108
  const stitch = detail < 1 ? new THREE.BoxGeometry(0.05, 0.2, 0.05) : new THREE.CapsuleGeometry(0.018, 0.13, 3, 6)
  const up = new THREE.Vector3(0, 1, 0)
  const holder = new THREE.Object3D()
  const stitches: THREE.BufferGeometry[] = []
  for (let i = 0; i < count; i++) {
    const point = seam.getPoint(i / count)
    const tangent = seam.getTangent(i / count)
    for (const direction of [1, -1]) {
      const side = point.clone().normalize().cross(tangent).multiplyScalar(direction)
      holder.position.copy(point).addScaledVector(side, 0.075).setLength(radius * 1.004)
      holder.quaternion.setFromUnitVectors(up, side.addScaledVector(tangent, 0.7).normalize())
      holder.updateMatrix()
      stitches.push(stitch.clone().applyMatrix4(holder.matrix))
    }
  }
  return new THREE.Group().add(
    mesh(new THREE.SphereGeometry(radius, steps(64, detail), steps(48, detail)), material('#f7f3ea', 0.7)),
    mesh(merge(stitches), material('#c01f2c', 0.5)),
  )
}

export const createBook: ModelFactory = (detail = 1) => {
  const cover = material('#fff3df', 0.6)
  const spine = material('#efc9a2', 0.6)
  const plate = mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.1, steps(64, detail)), material('#e9d9c2', 0.3), 0.16, -0.15, 0.34)
  plate.rotation.x = Math.PI / 2
  const food = mesh(new THREE.SphereGeometry(0.4, steps(48, detail), steps(24, detail)), material('#e8663d', 0.35), 0.16, -0.15, 0.39)
  food.scale.z = 0.42
  const steam = new THREE.TubeGeometry(new FunctionCurve((t) => [Math.sin(t * FULL_TURN) * 0.06, t * 0.42, 0]), steps(40, detail), 0.042, 6)
  const steamColor = material('#ef9a6d')
  return new THREE.Group().add(
    mesh(roundedBox(2, 2.5, 0.1, 0.05, detail), cover, 0, 0, 0.24),
    mesh(roundedBox(2, 2.5, 0.1, 0.05, detail), cover, 0, 0, -0.24),
    mesh(new THREE.BoxGeometry(1.86, 2.36, 0.4), material('#ffffff', 0.95), -0.02),
    mesh(roundedBox(0.36, 2.52, 0.6, 0.1, detail), spine, -0.86),
    plate,
    food,
    mesh(roundedBox(0.9, 0.09, 0.05, 0.02, detail), spine, 0.16, -0.98, 0.3),
    mesh(steam, steamColor, -0.06, 0.62, 0.34),
    mesh(steam, steamColor, 0.36, 0.62, 0.34),
  )
}

const yenStrokes = [
  [-0.26, 0.36, 0, 0.02],
  [0.26, 0.36, 0, 0.02],
  [0, 0.02, 0, -0.4],
  [-0.22, -0.04, 0.22, -0.04],
  [-0.22, -0.2, 0.22, -0.2],
] as const

export const createCoin: ModelFactory = (detail = 1) => {
  const orange = material('#ff9a26', 0.3, 0.3)
  const mark = material('#a35400', 0.5)
  const body = mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.2, steps(96, detail)), orange)
  body.rotation.x = Math.PI / 2
  const group = new THREE.Group().add(body)
  for (const side of [1, -1]) {
    group.add(mesh(new THREE.TorusGeometry(0.72, 0.06, steps(16, detail), steps(96, detail)), orange, 0, 0, 0.1 * side))
    for (const [x1, y1, x2, y2] of yenStrokes) {
      const line = new THREE.LineCurve3(new THREE.Vector3(x1, y1, 0.12 * side), new THREE.Vector3(x2, y2, 0.12 * side))
      group.add(mesh(new THREE.TubeGeometry(line, 1, 0.045, 8), mark))
    }
  }
  return group
}

const CARD = { width: 1.4, height: 2, radius: 0.28, gap: 0.16 } as const
const CARD_GREEN = '#0b5d4e'
const CARD_WHITE = '#f7f7f2'

const cardBevel = (detail: number) =>
  ({ bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: detail < 1 ? 1 : 3, curveSegments: steps(16, detail) }) as const

const createCardMark = (color: string, z: number, detail: number): THREE.Mesh => {
  const triangle = roundedTriangle(0.36, 0.07, [-4, 0, 4])
  const geometry = new THREE.ExtrudeGeometry(triangle, { depth: 0.02, ...cardBevel(detail) })
  return mesh(geometry, material(color, 0.5), 0, CARD.height / 2, z)
}

/** 重ねて扇のように開くカード。後ろから順に並べて返すので、呼び出し側で傾ける。 */
export const createCards = (detail = 1): THREE.Group[] => {
  const shape = new THREE.ExtrudeGeometry(roundedRect(CARD.width, CARD.height, CARD.radius), { depth: 0.05, ...cardBevel(detail) })
  const cards = [CARD_GREEN, '#ff8a5b', CARD_WHITE].map((color, i) => {
    // 下の端を軸にして開くように、カードを上へずらしておく。
    return new THREE.Group().add(mesh(shape, material(color, 0.5), 0, CARD.height / 2, i * CARD.gap))
  })
  cards.at(-1)!.add(createCardMark(CARD_GREEN, (cards.length - 1) * CARD.gap + 0.08, detail))
  return cards
}

/** アプリのアイコンと同じ傾き。後ろのカードから順に並ぶ。 */
export const CARD_TILTS = [-0.38, -0.07, 0.23] as const

/** 扇の輪郭（左下から左回り）と厚み。扇の中心を原点とし、当たり判定にも使う。 */
export const FAN = {
  center: [0.12, 0.95, 0.185],
  outline: [[-0.8, -1.05], [0.54, -1.16], [1.26, 0.64], [0.04, 1.18], [-1.24, 0.86]],
  halfDepth: 0.26,
} as const

export const createFan: ModelFactory = (detail = 1) => {
  const [x, y, z] = FAN.center
  const cards = createCards(detail)
  // 裏向きに積もっても、何のカードか分かるようにする。
  cards[0]!.add(createCardMark(CARD_WHITE, -0.05, detail))
  cards.forEach((card, i) => {
    card.rotation.z = CARD_TILTS[i]!
    card.position.set(-x, -y, -z)
  })
  return new THREE.Group().add(...cards)
}

const plates = [
  { x: 1.12, radius: 0.92, width: 0.26, ringed: true },
  { x: 1.42, radius: 0.68, width: 0.2, ringed: true },
  { x: 1.72, radius: 0.16, width: 0.4, ringed: false },
] as const
const pulse = [[-1.1, 0], [-0.5, 0], [-0.3, 0.06], [-0.14, 0.5], [0, 0.1], [0.14, -0.5], [0.3, -0.06], [0.5, 0], [1.1, 0]] as const

export const createDumbbell: ModelFactory = (detail = 1) => {
  const iron = material('#1b1e22', 0.42)
  const ring = material('#5b6169', 0.4)
  const group = new THREE.Group()
  for (const side of [-1, 1]) {
    for (const { x, radius, width, ringed } of plates) {
      const plate = mesh(new THREE.CylinderGeometry(radius, radius, width, steps(72, detail)), iron, x * side)
      plate.rotation.z = Math.PI / 2
      group.add(plate)
      if (!ringed) continue
      const line = mesh(new THREE.TorusGeometry(radius * 0.72, 0.025, 6, steps(72, detail)), ring, (x + width / 2) * side)
      line.rotation.y = Math.PI / 2
      group.add(line)
    }
  }
  const path = new THREE.CatmullRomCurve3(pulse.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal')
  return group.add(mesh(new THREE.TubeGeometry(path, steps(120, detail), 0.085, steps(16, detail)), material('#ff4d1c', 0.38)))
}
