export interface QualityLevel {
  pixelRatio: number
  shadows: boolean
}

// iPhone の低電力モードは 30fps（約33ms）に抑えられる。画質を下げても速くならないので、遅いとみなさない。
const SLOW_FRAME_MS = 36
const WINDOW_MS = 900
const SLOW_WINDOWS = 2
const PAUSE_MS = 1000

export const qualityLevels = (isNarrow: boolean): readonly QualityLevel[] => [
  { pixelRatio: isNarrow ? 1.75 : 2, shadows: true },
  { pixelRatio: 1.25, shadows: true },
  { pixelRatio: 1, shadows: false },
  { pixelRatio: 0.6, shadows: false },
]

export const isSoftwareRenderer = (name: string): boolean => /swiftshader|llvmpipe|software|basic render/i.test(name)

const median = (values: readonly number[]): number => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0

/** 遅いコマが続いたら true を返す。呼び出し側はそのとき画質を1段下げる。 */
export function createSlownessMeter(): (frameMs: number) => boolean {
  let frames: number[] = []
  let elapsed = 0
  let slowWindows = 0
  return (frameMs) => {
    // タブを離れて戻ったときの長い空白は、遅さとして数えない。
    if (frameMs >= PAUSE_MS) return false
    frames = [...frames, frameMs]
    elapsed += frameMs
    if (elapsed < WINDOW_MS) return false
    // 平均だと、読み込み中の一瞬の引っかかりに引きずられる。
    slowWindows = median(frames) > SLOW_FRAME_MS ? slowWindows + 1 : 0
    frames = []
    elapsed = 0
    if (slowWindows < SLOW_WINDOWS) return false
    slowWindows = 0
    return true
  }
}
