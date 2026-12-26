import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const FULL_TURN = Math.PI * 2

export interface Model {
  root: THREE.Object3D
  tick: (time: number) => void
}

export const material = (color: string, roughness = 0.55, metalness = 0): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness })

export function mesh(geometry: THREE.BufferGeometry, surface: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const result = new THREE.Mesh(geometry, surface)
  result.position.set(x, y, z)
  return result
}

export function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts)
  if (!merged) throw new Error('形をまとめられません')
  return merged
}

class FunctionCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private readonly at: (t: number) => [number, number, number]) {
    super()
  }

  override getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    return target.set(...this.at(t))
  }
}

/** detail は丸みの細かさ。たくさん並べる物は 1 より小さくして軽くする。 */
export type ModelFactory = (detail?: number) => THREE.Group

const steps = (count: number, detail: number): number => Math.max(6, Math.round(count * detail))
const roundedBox = (w: number, h: number, d: number, radius: number, detail: number): RoundedBoxGeometry =>
  new RoundedBoxGeometry(w, h, d, detail < 1 ? 2 : 5, radius)

// 色は並べるときに1つずつ付けるので、ここでは白にしておく。
const paint = (): THREE.MeshStandardMaterial => material('#ffffff', 0.5)

export const createCube: ModelFactory = (detail = 1) => new THREE.Group().add(mesh(roundedBox(2, 2, 2, 0.18, detail), paint()))

export const createOrb: ModelFactory = (detail = 1) =>
  new THREE.Group().add(mesh(new THREE.SphereGeometry(1, steps(64, detail), steps(48, detail)), paint()))

export const PRISM = { radius: 1.4, depth: 1.5 } as const

export const createPrism: ModelFactory = (detail = 1) => {
  const corner = 0.1
  const bevel = 0.08
  const reach = PRISM.radius - 2 * (corner + bevel)
  const triangle = [-5, -1, 3].reduce((shape, sixth) => {
    const angle = (sixth * Math.PI) / 6
    return shape.absarc(Math.cos(angle) * reach, Math.sin(angle) * reach, corner, angle - Math.PI / 3, angle + Math.PI / 3)
  }, new THREE.Shape())
  const depth = PRISM.depth - bevel * 2
  const geometry = new THREE.ExtrudeGeometry(triangle, {
    depth,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: steps(6, detail) / 2,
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

const HALF_TURN = Math.PI

function roundedRect(width: number, height: number, radius: number): THREE.Shape {
  const x = width / 2 - radius
  const y = height / 2 - radius
  return new THREE.Shape()
    .absarc(x, -y, radius, -HALF_TURN / 2, 0)
    .absarc(x, y, radius, 0, HALF_TURN / 2)
    .absarc(-x, y, radius, HALF_TURN / 2, HALF_TURN)
    .absarc(-x, -y, radius, HALF_TURN, HALF_TURN * 1.5)
}

export function createPhone(screenUrl: string, onLoad: (texture: THREE.Texture) => void): THREE.Group {
  const width = 2.2
  const height = 4.78
  const bevel = { bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 16 }
  const body = mesh(new THREE.ExtrudeGeometry(roundedRect(width + 0.1, height + 0.1, 0.36), { depth: 0.16, ...bevel }), material('#15171a', 0.3, 0.4), 0, 0, -0.2)
  const glass = new THREE.ShapeGeometry(roundedRect(width, height, 0.3), 16)
  const position = glass.getAttribute('position')
  const uv = glass.getAttribute('uv')
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / width + 0.5, 0.5 - position.getY(i) / height)
  const texture = new THREE.Texture()
  // ImageBitmap は上下を反転できないので、uv の側で反転しておく。
  texture.flipY = false
  // 画像の展開を裏側で済ませ、スクロールを止めないようにする。
  new THREE.ImageBitmapLoader().load(
    screenUrl,
    (image) => {
      texture.image = image
      texture.needsUpdate = true
      onLoad(texture)
    },
    undefined,
    (error) => console.warn('画面の画像を表示できません', error),
  )
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return new THREE.Group().add(body, mesh(glass, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }), 0, 0, 0.012))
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
