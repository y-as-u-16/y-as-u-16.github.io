import * as THREE from 'three'
import { material, mesh, roundedRect } from './shapes'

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
