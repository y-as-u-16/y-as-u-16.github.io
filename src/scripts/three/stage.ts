import * as THREE from 'three'
import type { SceneId } from '../../data/content'
import { needsRefill } from './drops'
import type { Model } from './models'
import { createPile } from './pile'
import { trackPointer } from './pointer'
import { createSlownessMeter, qualityLevels } from './quality'
import { isSceneId, poseOf, sceneFactories } from './scenes'
import { CAMERA_DISTANCE, createView, usesSoftwareRenderer, VIEW_HEIGHT } from './view'

const NARROW_WIDTH = 700
const FULL_PILE = 1
const CONTACT_PILE = 0.62
const MEASURE_AFTER = 1500
const REFILL_DELAY = 200
// 120Hz の画面でも約60コマに抑え、電池の消費を減らす。90Hz は間引くと45コマに落ちるので、そのまま描く。
const MIN_FRAME_MS = 10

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

/** 画面全体の 3D を始める。始めたあとで描けなくなったときは onFail を1回呼ぶ。 */
export function createStage(onFail: (error: unknown) => void): void {
  const canvas = requireElement<HTMLCanvasElement>('#stage')
  const hero = requireElement<HTMLElement>('.hero')
  const contact = requireElement<HTMLElement>('footer')
  const covers = [...document.querySelectorAll<HTMLElement>('[data-cover]')]
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const isNarrow = innerWidth < NARROW_WIDTH
  const isSoftware = usesSoftwareRenderer()
  const { renderer, scene, camera, sun } = createView(canvas, isNarrow, !isSoftware)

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
  let overscan = 0
  let halfWidth = 0
  let isWide = true
  let clock = 0
  let shake = 0
  let pileHost = hero
  let previousView = ''
  let previousTime = 0
  let frame = 0
  let refillTimer = 0
  let filled = { width: 0, halfWidth: 0 }
  let hasStopped = false

  const pile = createPile((x) => {
    if (reducedMotion.matches) return
    shake = 0.1
    bounceHeadline(x / (halfWidth * 2))
  })
  scene.add(pile.group)

  const pointer = trackPointer({
    isDisabled: () => reducedMotion.matches,
    getSize: () => ({ width, height }),
    onMouseMove: pile.wake,
    onPress() {
      if (pile.group.visible) pile.burst(pointInPile())
    },
  })
  const pointInPile = () => ({ x: pointer.x * halfWidth, y: (-pointer.y * VIEW_HEIGHT) / 2 - pile.group.position.y })

  function buildModel(star: Star): Model {
    const model = sceneFactories[star.id]({
      screenUrl: star.section.dataset.screen ?? '',
      onLoad(texture) {
        renderer.initTexture(texture)
        redraw()
      },
    })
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
    clearTimeout(refillTimer)
    filled = { width, halfWidth }
    const area = { halfWidth, height: VIEW_HEIGHT, isWide, amount: pileHost === contact ? CONTACT_PILE : FULL_PILE }
    if (reducedMotion.matches) pile.settle(area)
    else pile.reset(area)
  }

  const isOnScreen = ({ top, bottom }: DOMRect): boolean => bottom > height * 0.01 && top < height * 0.99

  function placePile(seconds: number): void {
    const wanted = contact.getBoundingClientRect().top < height ? contact : hero
    const box = wanted.getBoundingClientRect()
    if (wanted !== pileHost && isOnScreen(box)) {
      pileHost = wanted
      refillPile()
    }
    pile.group.visible = wanted === pileHost && isOnScreen(box)
    pile.group.position.y = -(box.bottom / height - 0.5) * VIEW_HEIGHT
    if (pile.group.visible && !reducedMotion.matches) pile.update(seconds, pointer.isMouseInside ? pointInPile() : null)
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
    star.holder.rotation.set(rotation[0] + pointer.y * 0.08 + turn * 0.25, rotation[1] + pointer.x * 0.22 + pointer.turn + turn, rotation[2])
    model.tick(reducedMotion.matches ? 0 : clock)
  }

  function draw(seconds: number): void {
    clock += seconds
    shake *= 0.88
    const follow = reducedMotion.matches ? 0 : 1
    camera.position.set(pointer.x * 0.22 * follow, -pointer.y * 0.12 * follow + Math.sin(clock * 70) * shake, CAMERA_DISTANCE)
    camera.lookAt(0, 0, 0)
    placePile(seconds)
    stars.forEach(placeStar)

    const view = [scrollY, pointer.x, pointer.y, width, height, level].join()
    const isStill = view === previousView && shake < 0.001 && !stars.some(({ holder }) => holder.visible) && (!pile.group.visible || pile.isResting())
    if (seconds > 0 && isStill) return
    previousView = view
    canvas.style.transform = `translateY(${scrollY}px)`
    renderer.render(scene, camera)
    // npm run budget:browser が読む。
    canvas.dataset.calls = String(renderer.info.render.calls)
    canvas.dataset.level = String(level)
  }

  function redraw(): void {
    if (reducedMotion.matches && !hasStopped) draw(0)
  }

  function resize(): void {
    width = canvas.clientWidth
    // offsetTop は整数に丸められ、画面の高さが 1px ずれる。
    overscan = -parseFloat(getComputedStyle(canvas).top)
    height = Math.round(canvas.getBoundingClientRect().height - overscan * 2)
    renderer.setPixelRatio(Math.min(devicePixelRatio, levels[level]!.pixelRatio))
    sun.castShadow = levels[level]!.shadows
    renderer.setSize(width, height + overscan * 2, false)
    camera.aspect = width / height
    camera.setViewOffset(width, height, 0, -overscan, width, height + overscan * 2)
    halfWidth = (VIEW_HEIGHT / 2) * camera.aspect
    isWide = camera.aspect > 1
  }

  function handleResize(): void {
    if (hasStopped) return
    resize()
    draw(0)
    // 窓の端を引いている間に何度も作り直すと重いので、止まってから1回だけ行う。
    clearTimeout(refillTimer)
    if (!needsRefill(filled, { width, halfWidth })) return
    refillTimer = window.setTimeout(() => {
      if (hasStopped) return
      refillPile()
      draw(0)
    }, REFILL_DELAY)
  }

  function stop(error: unknown): void {
    if (hasStopped) return
    hasStopped = true
    cancelAnimationFrame(frame)
    onFail(error)
  }

  function advance(now: number): void {
    const elapsed = now - previousTime
    previousTime = now
    if (now > MEASURE_AFTER && isSlow(elapsed) && level < levels.length - 1) {
      level += 1
      resize()
    }
    pointer.coast()
    const isCovered = covers.some((cover) => {
      const { top, bottom } = cover.getBoundingClientRect()
      return top <= -overscan && bottom >= height + overscan
    })
    if (!isCovered) draw(Math.min(0.05, elapsed / 1000))
  }

  function loop(now: number): void {
    frame = requestAnimationFrame(loop)
    if (now - previousTime < MIN_FRAME_MS) return
    try {
      advance(now)
    } catch (error: unknown) {
      stop(error)
    }
  }

  function applyMotionPreference(): void {
    if (hasStopped) return
    cancelAnimationFrame(frame)
    refillPile()
    draw(0)
    if (!reducedMotion.matches) frame = requestAnimationFrame(loop)
  }

  resize()
  refillPile()
  draw(0)
  if (!reducedMotion.matches) frame = requestAnimationFrame(loop)

  canvas.addEventListener('webglcontextlost', () => stop(new Error('WebGL が止まりました')))
  addEventListener('scroll', redraw, { passive: true })
  addEventListener('resize', handleResize)
  reducedMotion.addEventListener('change', applyMotionPreference)

  const whenIdle = window.requestIdleCallback ?? ((callback: () => void) => setTimeout(callback, 16))
  const buildNext = (): void => {
    const next = stars.find(({ model }) => !model)
    if (!next || hasStopped) return
    // 色の情報は最初の tick で付く。先に付けないと、準備したシェーダーが使われず作り直しになる。
    buildModel(next).tick(0)
    renderer.compile(next.holder, camera, scene)
    whenIdle(buildNext)
  }
  // 起動直後の空き時間に済ませる。あとに回すと、スクロール中に引っかかる。
  whenIdle(buildNext)
}
