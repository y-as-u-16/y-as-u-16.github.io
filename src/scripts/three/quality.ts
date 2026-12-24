export interface QualityLevel {
  pixelRatio: number
  shadows: boolean
}

const SLOW_FRAME_MS = 26
const SAMPLE_MS = 900
const PAUSE_MS = 1000

export const qualityLevels = (isNarrow: boolean): readonly QualityLevel[] => [
  { pixelRatio: isNarrow ? 1.75 : 2, shadows: true },
  { pixelRatio: 1.25, shadows: true },
  { pixelRatio: 1, shadows: false },
  { pixelRatio: 0.6, shadows: false },
]

export const isSoftwareRenderer = (name: string): boolean => /swiftshader|llvmpipe|software|basic render/i.test(name)

/** 直近のコマが平均して遅かったら true を返す。呼び出し側はそのとき画質を1段下げる。 */
export function createSlownessMeter(): (frameMs: number) => boolean {
  let frames = 0
  let elapsed = 0
  return (frameMs) => {
    // タブを離れて戻ったときの長い空白は、遅さとして数えない。
    if (frameMs >= PAUSE_MS) return false
    frames += 1
    elapsed += frameMs
    if (elapsed < SAMPLE_MS) return false
    const isSlow = elapsed / frames > SLOW_FRAME_MS
    frames = 0
    elapsed = 0
    return isSlow
  }
}
