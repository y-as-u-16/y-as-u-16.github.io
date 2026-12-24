import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { material, mesh } from './models'
import type { Model } from './scenes'

const ROW_COUNT = 3
const CARDS_PER_ROW = 9
const RADIUS = 1.95
const PICTURE_SIZE = 256

const palettes = [
  { sky: '#8fd3ff', sun: '#fff3b0', far: '#2f8f6b', near: '#1c5e52' },
  { sky: '#ff9a6b', sun: '#fff0c2', far: '#8a3b6e', near: '#4b2354' },
  { sky: '#ffd45e', sun: '#ff6b3d', far: '#2b7a78', near: '#17494d' },
  { sky: '#23305e', sun: '#ffffff', far: '#46589b', near: '#141c3d' },
  { sky: '#bfe9d6', sun: '#ff8f8f', far: '#5a9e5d', near: '#33683f' },
  { sky: '#ffc4d6', sun: '#ffffff', far: '#5c7fd6', near: '#2f4aa0' },
]

function paintPicture({ sky, sun, far, near }: (typeof palettes)[number], seed: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = PICTURE_SIZE
  const context = canvas.getContext('2d')
  if (!context) throw new Error('写真の絵を描けません')
  context.fillStyle = sky
  context.fillRect(0, 0, PICTURE_SIZE, PICTURE_SIZE)
  context.fillStyle = sun
  context.beginPath()
  context.arc(60 + seed * 27, 78 + (seed % 3) * 14, 30, 0, Math.PI * 2)
  context.fill()
  const drawHill = (color: string, base: number, wave: number, phase: number): void => {
    context.fillStyle = color
    context.beginPath()
    context.moveTo(0, PICTURE_SIZE)
    for (let x = 0; x <= PICTURE_SIZE; x += 4) context.lineTo(x, base + Math.sin(x / 42 + phase) * wave)
    context.lineTo(PICTURE_SIZE, PICTURE_SIZE)
    context.fill()
  }
  drawHill(far, 150, 34, seed)
  drawHill(near, 192, 22, seed * 2 + 1)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function createHearts(): THREE.Mesh[] {
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.5)
  shape.bezierCurveTo(-0.9, 0.1, -0.5, 0.75, 0, 0.32)
  shape.bezierCurveTo(0.5, 0.75, 0.9, 0.1, 0, -0.5)
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 5, curveSegments: 20 })
  const red = material('#ff2f4e', 0.28)
  return Array.from({ length: 4 }, () => mesh(geometry, red))
}

export function createGallery(): Model {
  const paperShape = new RoundedBoxGeometry(1.12, 1.34, 0.05, 2, 0.02)
  const paper = material('#fffdf8', 0.7)
  const pictureShape = new THREE.PlaneGeometry(0.98, 0.98)
  const pictures = palettes.map((palette, i) => new THREE.MeshStandardMaterial({ map: paintPicture(palette, i), roughness: 0.6 }))

  const rows = Array.from({ length: ROW_COUNT }, (_, rowIndex) => {
    const row = new THREE.Group()
    row.position.y = (rowIndex - 1) * 1.55
    const papers = new THREE.InstancedMesh(paperShape, paper, CARDS_PER_ROW)
    papers.frustumCulled = false
    row.add(papers)
    for (let i = 0; i < CARDS_PER_ROW; i++) {
      const angle = (i / CARDS_PER_ROW) * Math.PI * 2
      const card = new THREE.Group()
      card.position.set(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS)
      card.rotation.set(0, angle, (((i * 7 + rowIndex * 3) % 5) - 2) * 0.05)
      card.updateMatrix()
      papers.setMatrixAt(i, card.matrix)
      card.add(mesh(pictureShape, pictures[(i * 5 + rowIndex * 2) % pictures.length]!, 0, 0.11, 0.027))
      row.add(card)
    }
    return row
  })
  const hearts = createHearts()

  return {
    root: new THREE.Group().add(...rows, ...hearts),
    tick(time) {
      rows.forEach((row, i) => {
        row.rotation.y = time * (i % 2 ? -0.22 : 0.22) + i
      })
      hearts.forEach((heart, i) => {
        const progress = (time * 0.16 + i / hearts.length) % 1
        heart.position.set(Math.sin(i * 2.4 + progress * 2) * 1.5, -2.6 + progress * 5.2, 2.3)
        heart.scale.setScalar(Math.sin(progress * Math.PI) * (0.55 + (i % 2) * 0.25))
        heart.rotation.set(0, Math.sin(time + i) * 0.4, Math.sin(time * 0.8 + i) * 0.2)
      })
    },
  }
}
