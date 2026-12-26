export type DropKind = 'cube' | 'prism' | 'orb' | 'ball' | 'book' | 'coin' | 'dumbbell'

export interface Drop {
  at: number
  kind: DropKind
  scale: number
  x: number
  y: number
  z: number
  speed: number
  isLead?: boolean
}

export interface PileArea {
  halfWidth: number
  height: number
  isWide: boolean
  amount: number
}

const mix: readonly { kind: DropKind; share: number; min: number; max: number }[] = [
  { kind: 'ball', share: 0.09, min: 0.3, max: 0.4 },
  { kind: 'cube', share: 0.1, min: 0.3, max: 0.4 },
  { kind: 'book', share: 0.2, min: 0.38, max: 0.5 },
  { kind: 'prism', share: 0.1, min: 0.34, max: 0.44 },
  { kind: 'coin', share: 0.24, min: 0.55, max: 0.78 },
  { kind: 'orb', share: 0.09, min: 0.3, max: 0.4 },
  { kind: 'dumbbell', share: 0.18, min: 0.4, max: 0.52 },
]
// ファビコンと同じ、四角・三角・丸の並び。間を詰めると、落ちる途中でぶつかって三角が倒れる。
const leads: readonly { kind: DropKind; at: number; scale: number; offset: number }[] = [
  { kind: 'cube', at: 0.12, scale: 0.8, offset: -0.95 },
  { kind: 'prism', at: 0.2, scale: 0.92, offset: 1.15 },
  { kind: 'orb', at: 0.38, scale: 0.74, offset: -0.8 },
]
// 種類ごとの上限（pile.ts の CAPACITY）を、極端に横長の画面でも超えないようにする。
const MAX_DROPS = 150
const GOLDEN = 0.618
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
  const total = Math.min(MAX_DROPS, Math.round((isWide ? halfWidth * 11 : 29) * amount))
  const center = isWide ? halfWidth * 0.38 : 0
  const leadZoom = isWide ? Math.min(1, halfWidth / 4.9) : Math.min(zoom, halfWidth * 0.36)
  const large = leads.map(({ kind, at, scale, offset }): Drop => ({
    at,
    kind,
    scale: scale * leadZoom,
    x: center + offset * leadZoom,
    y: height * 1.15,
    z: 0,
    speed: 16,
    isLead: true,
  }))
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
  return [...large, ...rest]
}
