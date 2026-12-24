import { describe, expect, test } from 'vitest'
import { planDrops, type PileArea } from '../src/scripts/three/drops'

const desktop: PileArea = { halfWidth: 5, height: 6.3, isWide: true, amount: 1 }
const phone: PileArea = { halfWidth: 1.46, height: 6.3, isWide: false, amount: 1 }

describe('planDrops', () => {
  test('最初に大きなボールを落とす', () => {
    const [first, ...rest] = planDrops(desktop)

    expect(first?.kind).toBe('ball')
    expect(rest.every(({ at, scale }) => at > first!.at && scale < first!.scale)).toBe(true)
  })

  test('4種類すべてを、落ちる時刻の順に並べる', () => {
    const drops = planDrops(desktop)

    expect(new Set(drops.map(({ kind }) => kind))).toEqual(new Set(['ball', 'book', 'coin', 'dumbbell']))
    expect(drops.map(({ at }) => at)).toEqual(drops.map(({ at }) => at).toSorted((a, b) => a - b))
  })

  test.each([desktop, phone])('左右の壁の内側に落とす', (area) => {
    expect(planDrops(area).every(({ x }) => Math.abs(x) < area.halfWidth)).toBe(true)
  })

  test('同じ広さなら毎回同じ並びになる', () => {
    expect(planDrops(desktop)).toEqual(planDrops(desktop))
  })

  test('量を減らすと数が減る', () => {
    expect(planDrops({ ...desktop, amount: 0.5 }).length).toBeLessThan(planDrops(desktop).length)
  })
})
