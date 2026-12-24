import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createPile } from './pile'
import { createSlownessMeter, isSoftwareRenderer, qualityLevels } from './quality'
import { isSceneId, poseOf, sceneFactories, type Model } from './scenes'
import type { SceneId } from '../../data/content'

const CAMERA_DISTANCE = 11
const FIELD_OF_VIEW = 32
const VIEW_HEIGHT = 2 * Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * CAMERA_DISTANCE
const NARROW_WIDTH = 700
const FULL_PILE = 1
const CONTACT_PILE = 0.62
const WARM_UP_DELAY = 2600
const MEASURE_AFTER = 1500

interface Star {
  id: SceneId
  section: HTMLElement
  holder: THREE.Group
  model: Model | null
}

const requireElement = <T extends Element>(selector: string): T => {
  const element = document.querySelector<T>(selector)
  if (!element) throw new Error(`要素がありません: ${selector}`)
  return element
}

function usesSoftwareRenderer(): boolean {
  const context = document.createElement('canvas').getContext('webgl2')
  if (!context) throw new Error('WebGL2 が使えません')
  const info = context.getExtension('WEBGL_debug_renderer_info')
  const name = info ? String(context.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
  context.getExtension('WEBGL_lose_context')?.loseContext()
  return isSoftwareRenderer(name)
}

function bounceHeadline(center: number): void {
  for (const letter of document.querySelectorAll<HTMLElement>('.hero h1 i')) {
    const { left, width } = letter.getBoundingClientRect()
    const distance = Math.abs((left + width / 2) / innerWidth - 0.5 - center)
    letter.animate(
      [
        { transform: 'none' },
        { transform: `translateY(-0.3em) rotate(${distance > 0.3 ? -7 : 6}deg)`, easing: 'cubic-bezier(.4,0,1,1)' },
        { transform: 'translateY(0.04em) scaleY(0.9)' },
        { transform: 'none' },
      ],
      { duration: 620, delay: distance * 420, easing: 'cubic-bezier(0,.7,.3,1)' },
    )
  }
}

export function createStage(): void {
  const canvas = requireElement<HTMLCanvasElement>('#stage')
  const hero = requireElement<HTMLElement>('.hero')
  const contact = requireElement<HTMLElement>('footer')
  const covers = [...document.querySelectorAll<HTMLElement>('[data-cover]')]
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const isNarrow = innerWidth < NARROW_WIDTH
  const isSoftware = usesSoftwareRenderer()

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isSoftware, alpha: true })
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 60)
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

  const stars: Star[] = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map((section) => {
    if (!isSceneId(section.id)) throw new Error(`知らない場面です: ${section.id}`)
    const holder = new THREE.Group()
    scene.add(holder)
    return { id: section.id, section, holder, model: null }
  })

  const levels = qualityLevels(isNarrow)
  const isSlow = createSlownessMeter()
  let level = isSoftware ? levels.length - 1 : 0
  let width = 0
  let height = 0
  let halfWidth = 0
  let isWide = true
  let pointerX = 0
  let pointerY = 0
  let isMouseInside = false
  let dragFrom: number | null = null
  let drag = 0
  let dragSpeed = 0
  let clock = 0
  let shake = 0
  let pileHost = hero
  let previousView = ''
  let previousTime = 0
  let frame = 0

  const pile = createPile((x) => {
    if (reducedMotion.matches) return
    shake = 0.1
    bounceHeadline(x / (halfWidth * 2))
  })
  scene.add(pile.group)

  function buildModel(star: Star): Model {
    const model = sceneFactories[star.id]({ screenUrl: star.section.dataset.screen ?? '', onLoad: redraw })
    model.root.traverse((part) => {
      if (!(part instanceof THREE.Mesh)) return
      part.castShadow = true
      part.receiveShadow = !(part.material instanceof THREE.MeshBasicMaterial)
    })
    star.holder.add(model.root)
    star.model = model
    return model
  }

  function refillPile(): void {
    pile.reset({ halfWidth, height: VIEW_HEIGHT, isWide, amount: pileHost === contact ? CONTACT_PILE : FULL_PILE })
    if (reducedMotion.matches) pile.settle()
  }

  const isOnScreen = ({ top, bottom }: DOMRect): boolean => bottom > height * 0.01 && top < height * 0.99
  const pointInPile = () => ({ x: pointerX * halfWidth, y: (-pointerY * VIEW_HEIGHT) / 2 - pile.group.position.y })

  function placePile(seconds: number): void {
    const wanted = contact.getBoundingClientRect().top < height ? contact : hero
    const box = wanted.getBoundingClientRect()
    if (wanted !== pileHost && isOnScreen(box)) {
      pileHost = wanted
      refillPile()
    }
    pile.group.visible = wanted === pileHost && isOnScreen(box)
    pile.group.position.y = -(box.bottom / height - 0.5) * VIEW_HEIGHT
    if (pile.group.visible && !reducedMotion.matches) pile.update(seconds, isMouseInside ? pointInPile() : null)
  }

  function placeStar(star: Star): void {
    const box = star.section.getBoundingClientRect()
    star.holder.visible = isOnScreen(box)
    if (!star.holder.visible) return
    const model = star.model ?? buildModel(star)
    const offset = (box.top + Math.min(box.height, height) / 2) / height - 0.5
    const turn = reducedMotion.matches ? 0 : offset * 1.1
    const { rotation, wideX, wideScale, narrowScale } = poseOf(star.id)
    star.holder.position.set(isWide ? halfWidth * wideX : 0, -offset * VIEW_HEIGHT + (isWide ? 0 : 1.18), 0)
    star.holder.scale.setScalar(isWide ? Math.min(1, halfWidth / 4.9) * wideScale : Math.min(0.56, halfWidth * 0.38) * narrowScale)
    star.holder.rotation.set(rotation[0] + pointerY * 0.08 + turn * 0.25, rotation[1] + pointerX * 0.22 + drag + turn, rotation[2])
    model.tick(reducedMotion.matches ? 0 : clock)
  }

  function draw(seconds: number): void {
    clock += seconds
    shake *= 0.88
    const follow = reducedMotion.matches ? 0 : 1
    camera.position.set(pointerX * 0.22 * follow, -pointerY * 0.12 * follow + Math.sin(clock * 70) * shake, CAMERA_DISTANCE)
    camera.lookAt(0, 0, 0)
    placePile(seconds)
    stars.forEach(placeStar)

    const view = [scrollY, pointerX, pointerY, width, height, level].join()
    const isStill = view === previousView && shake < 0.001 && !stars.some(({ holder }) => holder.visible) && (!pile.group.visible || pile.isResting())
    if (seconds > 0 && isStill) return
    previousView = view
    renderer.render(scene, camera)
    canvas.dataset.calls = String(renderer.info.render.calls)
  }

  function redraw(): void {
    if (reducedMotion.matches) draw(0)
  }

  function resize(): void {
    const isNewWidth = innerWidth !== width
    width = innerWidth
    height = canvas.clientHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, levels[level]!.pixelRatio))
    sun.castShadow = levels[level]!.shadows
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    halfWidth = (VIEW_HEIGHT / 2) * camera.aspect
    isWide = camera.aspect > 1
    // スマホはアドレスバーの出入りで高さだけ変わる。そのたびに山を作り直さない。
    if (isNewWidth) refillPile()
    draw(0)
  }

  function loop(now: number): void {
    const elapsed = now - previousTime
    previousTime = now
    if (now > MEASURE_AFTER && isSlow(elapsed) && level < levels.length - 1) {
      level += 1
      resize()
    }
    if (dragFrom === null) {
      dragSpeed *= 0.95
      drag = (drag + dragSpeed) * 0.985
    }
    const isCovered = covers.some((cover) => {
      const { top, bottom } = cover.getBoundingClientRect()
      return top <= 0 && bottom >= height
    })
    if (!isCovered) draw(Math.min(0.05, elapsed / 1000))
    frame = requestAnimationFrame(loop)
  }

  function applyMotionPreference(): void {
    cancelAnimationFrame(frame)
    refillPile()
    draw(0)
    if (!reducedMotion.matches) frame = requestAnimationFrame(loop)
  }

  const trackPointer = (event: PointerEvent): void => {
    pointerX = (event.clientX / width) * 2 - 1
    pointerY = (event.clientY / height) * 2 - 1
  }
  addEventListener('pointermove', (event) => {
    if (reducedMotion.matches) return
    trackPointer(event)
    isMouseInside = event.pointerType === 'mouse'
    if (isMouseInside) pile.wake()
    if (dragFrom === null) return
    dragSpeed = (event.clientX - dragFrom) * 0.009
    drag += dragSpeed
    dragFrom = event.clientX
  })
  addEventListener('pointerdown', (event) => {
    if (reducedMotion.matches || (event.target instanceof Element && event.target.closest('a'))) return
    trackPointer(event)
    if (event.pointerType === 'mouse') dragFrom = event.clientX
    if (pile.group.visible) pile.burst(pointInPile())
  })
  const endDrag = (): void => {
    dragFrom = null
  }
  addEventListener('pointerup', endDrag)
  addEventListener('pointercancel', endDrag)
  document.documentElement.addEventListener('pointerleave', () => {
    isMouseInside = false
  })
  addEventListener('scroll', redraw, { passive: true })
  addEventListener('resize', resize)
  reducedMotion.addEventListener('change', applyMotionPreference)

  resize()
  if (!reducedMotion.matches) frame = requestAnimationFrame(loop)

  const whenIdle = window.requestIdleCallback ?? ((callback: () => void) => setTimeout(callback, 60))
  const buildNext = (): void => {
    const next = stars.find(({ model }) => !model)
    if (!next) return
    buildModel(next)
    whenIdle(buildNext)
  }
  setTimeout(() => whenIdle(buildNext), WARM_UP_DELAY)
}
