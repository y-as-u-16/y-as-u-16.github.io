const DRAG_TO_TURN = 0.009
const MAIN_BUTTON = 0

interface PointerOptions {
  isDisabled: () => boolean
  getSize: () => { width: number; height: number }
  onMouseMove: () => void
  onPress: () => void
}

export interface PointerState {
  /** 画面の中央を 0、端を ±1 とした位置。 */
  x: number
  y: number
  isMouseInside: boolean
  turn: number
  coast: () => void
}

export function trackPointer({ isDisabled, getSize, onMouseMove, onPress }: PointerOptions): PointerState {
  let dragFrom: number | null = null
  let turnSpeed = 0
  const state: PointerState = {
    x: 0,
    y: 0,
    isMouseInside: false,
    turn: 0,
    coast() {
      if (dragFrom !== null) return
      turnSpeed *= 0.95
      state.turn = (state.turn + turnSpeed) * 0.985
    },
  }
  const locate = ({ clientX, clientY }: PointerEvent): void => {
    const { width, height } = getSize()
    state.x = (clientX / width) * 2 - 1
    state.y = (clientY / height) * 2 - 1
  }
  const endDrag = (): void => {
    dragFrom = null
  }

  addEventListener('pointermove', (event) => {
    if (isDisabled()) return
    locate(event)
    state.isMouseInside = event.pointerType === 'mouse'
    if (state.isMouseInside) onMouseMove()
    // メニューが開くなどして、ボタンを離した合図が届かないことがある。
    if (event.buttons === 0) endDrag()
    if (dragFrom === null) return
    turnSpeed = (event.clientX - dragFrom) * DRAG_TO_TURN
    state.turn += turnSpeed
    dragFrom = event.clientX
  })
  addEventListener('pointerdown', (event) => {
    if (isDisabled() || event.button !== MAIN_BUTTON) return
    if (event.target instanceof Element && event.target.closest('a')) return
    locate(event)
    if (event.pointerType === 'mouse') dragFrom = event.clientX
    onPress()
  })
  addEventListener('pointerup', endDrag)
  addEventListener('pointercancel', endDrag)
  document.documentElement.addEventListener('pointerleave', () => {
    state.isMouseInside = false
  })
  return state
}
