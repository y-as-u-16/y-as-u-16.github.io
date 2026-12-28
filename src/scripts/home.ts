const root = document.documentElement
const header = document.querySelector<HTMLElement>('#header')
const blocks = [...document.querySelectorAll<HTMLElement>('main section, footer')]

const HEADER_CENTER = 38
const HIDE_AFTER = 120
const SCROLL_NOISE = 6
let previousY = scrollY

function updateHeader(): void {
  const current = blocks.find((block) => {
    const { top, bottom } = block.getBoundingClientRect()
    return top <= HEADER_CENTER && bottom > HEADER_CENTER
  })
  header?.classList.toggle('on-dark', current?.hasAttribute('data-dark') ?? false)
  if (header) header.style.backgroundColor = current && scrollY > HIDE_AFTER ? getComputedStyle(current).backgroundColor : ''
  if (Math.abs(scrollY - previousY) <= SCROLL_NOISE) return
  header?.classList.toggle('away', scrollY > previousY && scrollY > HIDE_AFTER)
  previousY = scrollY
}

addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

// Tab で移ったカードが少しでも見えていると、ブラウザは横に送らず、端が切れたままになる。
const cards = document.querySelector<HTMLElement>('.cards')
cards?.addEventListener('focusin', ({ target }) => {
  if (!(target instanceof HTMLElement) || !target.matches(':focus-visible')) return
  cards.scrollLeft += target.getBoundingClientRect().left - parseFloat(getComputedStyle(cards).paddingLeft)
})

// 3D が動かない端末では、画像だけの表示に切り替える。
function showWithoutStage(error: unknown): void {
  root.classList.add('no-3d')
  console.warn('3D を表示できません', error)
}

async function startStage(): Promise<void> {
  try {
    const { createStage } = await import('./three/stage')
    createStage(showWithoutStage)
  } catch (error: unknown) {
    showWithoutStage(error)
  }
}

// 文字を先に描かせてから、重い three.js を読み込む。
if (!root.classList.contains('no-3d')) requestAnimationFrame(() => setTimeout(startStage))
