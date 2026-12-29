import { describe, expect, test } from 'vitest'
import { needsRefill, planDrops, type PileArea } from '../src/scripts/three/drops'

const desktop: PileArea = { halfWidth: 5, height: 6.3, isWide: true, amount: 1 }
const phone: PileArea = { halfWidth: 1.46, height: 6.3, isWide: false, amount: 1 }

const LEAD_REACH = 1.3

describe('planDrops', () => {
  test.each([desktop, phone])('最初に大きな四角・三角・丸を落とす', (area) => {
    const drops = planDrops(area)
    const leads = drops.slice(0, 3)
    const rest = drops.slice(3)

    expect(leads.map(({ kind }) => kind)).toEqual(['cube', 'prism', 'orb'])
    expect(leads.every(({ isLead }) => isLead)).toBe(true)
    for (const lead of leads) {
      const small = rest.filter(({ kind }) => kind === lead.kind)
      expect(small.length).toBeGreaterThan(0)
      expect(small.every(({ at, scale, isLead }) => !isLead && at > lead.at && scale < lead.scale)).toBe(true)
    }
  })

  test.each([desktop, phone])('野球ボールは、ほかのアプリの小物より少ない', (area) => {
    const kinds = planDrops(area).map(({ kind }) => kind)
    const countOf = (wanted: string) => kinds.filter((kind) => kind === wanted).length

    expect(countOf('ball')).toBeGreaterThan(0)
    expect(['book', 'coin', 'dumbbell', 'cards'].every((kind) => countOf(kind) > countOf('ball'))).toBe(true)
  })

  test('8種類すべてを、落ちる時刻の順に並べる', () => {
    const drops = planDrops(desktop)

    expect(new Set(drops.map(({ kind }) => kind))).toEqual(new Set(['cube', 'prism', 'orb', 'ball', 'book', 'coin', 'dumbbell', 'cards']))
    expect(drops.map(({ at }) => at)).toEqual(drops.map(({ at }) => at).toSorted((a, b) => a - b))
  })

  test.each([3.2, 4.2, 5, 8])('横長の画面では、大きな積み木を壁に当てずに右寄りへ落とす: 幅 %d', (halfWidth) => {
    const leads = planDrops({ ...desktop, halfWidth }).slice(0, 3)

    expect(leads.every(({ x, scale }) => Math.abs(x) + LEAD_REACH * scale < halfWidth)).toBe(true)
    expect(leads.reduce((sum, { x }) => sum + x, 0)).toBeGreaterThan(halfWidth * 0.5)
  })

  test.each([desktop, phone])('左右の壁の内側に落とす', (area) => {
    expect(planDrops(area).every(({ x }) => Math.abs(x) < area.halfWidth)).toBe(true)
  })

  test.each([
    { area: desktop, total: 58 },
    { area: phone, total: 32 },
  ])('種類を足しても、全体の数は $total 個のまま', ({ area, total }) => {
    expect(planDrops(area)).toHaveLength(total)
  })

  test('同じ広さなら毎回同じ並びになる', () => {
    expect(planDrops(desktop)).toEqual(planDrops(desktop))
  })

  test('極端に横長でも、種類ごとに64個までに収まる', () => {
    const kinds = planDrops({ ...desktop, halfWidth: 40 }).map(({ kind }) => kind)
    const counts = [...new Set(kinds)].map((kind) => kinds.filter((other) => other === kind).length)

    expect(Math.max(...counts)).toBeLessThanOrEqual(64)
  })

  test('量を減らすと数が減る', () => {
    expect(planDrops({ ...desktop, amount: 0.5 }).length).toBeLessThan(planDrops(desktop).length)
  })
})

describe('needsRefill', () => {
  const filled = { width: 1280, halfWidth: 4 }

  test('幅が変わったら作り直す', () => {
    expect(needsRefill(filled, { width: 1281, halfWidth: 4 })).toBe(true)
  })

  test('高さが少し変わっただけなら作り直さない', () => {
    expect(needsRefill(filled, { width: 1280, halfWidth: 4.4 })).toBe(false)
  })

  test.each([3, 5])('高さが大きく変わったら作り直す（広さ 4 → %d）', (halfWidth) => {
    expect(needsRefill(filled, { width: 1280, halfWidth })).toBe(true)
  })
})
