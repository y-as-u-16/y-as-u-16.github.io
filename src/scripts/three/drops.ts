export type DropKind = 'ball' | 'book' | 'coin' | 'dumbbell'

export interface Drop {
  at: number
  kind: DropKind
  scale: number
  x: number
  y: number
  z: number
  speed: number
}

export interface PileArea {
  halfWidth: number
  height: number
  isWide: boolean
  amount: number
}

const mix: readonly { kind: DropKind; share: number; min: number; max: number }[] = [
  { kind: 'ball', share: 0.17, min: 0.34, max: 0.5 },
  { kind: 'book', share: 0.27, min: 0.38, max: 0.5 },
  { kind: 'coin', share: 0.32, min: 0.55, max: 0.78 },
  { kind: 'dumbbell', share: 0.24, min: 0.4, max: 0.52 },
]
// 種類ごとの上限（pile.ts の CAPACITY）を、極端に横長の画面でも超えないようにする。
const MAX_DROPS = 150
const GOLDEN = 0.618
const FIRST_AT = 0.12
const REST_AT = 0.55
const REST_DURATION = 1.9

interface PileWidth {
  width: number
  halfWidth: number
}

const REFILL_CHANGE = 0.2

/**
 * 前に山を作ったときと比べて、作り直すほど広さが変わったか。
 * アプリ内ブラウザでは、バーの出入りで高さだけが少し変わる。その程度では作り直さない。
 */
export const needsRefill = (filled: PileWidth, current: PileWidth): boolean =>
  current.width !== filled.width || Math.abs(current.halfWidth / filled.halfWidth - 1) >= REFILL_CHANGE

// 毎回同じ山になるよう、番号から決まる乱数を使う。
const noise = (n: number): number => {
  const value = Math.sin(n * 127.1 + 3.7) * 43758.5453
  return value - Math.floor(value)
}

const pickKind = (index: number): (typeof mix)[number] => {
  let rest = (index * GOLDEN) % 1
  for (const entry of mix) {
    if (rest <= entry.share) return entry
    rest -= entry.share
  }
  return mix[mix.length - 1]!
}

export function planDrops({ halfWidth, height, isWide, amount }: PileArea): Drop[] {
  const zoom = isWide ? 1 : 0.72
  const total = Math.min(MAX_DROPS, Math.round((isWide ? halfWidth * 11 : 34) * amount))
  const first: Drop = { at: FIRST_AT, kind: 'ball', scale: isWide ? 0.94 : 0.74, x: isWide ? halfWidth * 0.3 : 0, y: height * 1.15, z: 0, speed: 16 }
  const rest = Array.from({ length: total }, (_, i): Drop => {
    const { kind, min, max } = pickKind(i)
    return {
      at: REST_AT + (i * REST_DURATION) / total,
      kind,
      scale: (min + (max - min) * noise(i)) * zoom,
      x: (noise(i + 50) * 2 - 1) * (halfWidth - 1.05 * zoom),
      y: height * 1.2 + noise(i + 7) * 1.5,
      z: (noise(i + 90) - 0.5) * 1.1,
      speed: 9,
    }
  })
  return [first, ...rest]
}
