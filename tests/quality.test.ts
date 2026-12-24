import { describe, expect, test } from 'vitest'
import { createSlownessMeter, isSoftwareRenderer, qualityLevels } from '../src/scripts/three/quality'

const feed = (frameMs: number, count: number): boolean => {
  const isSlow = createSlownessMeter()
  return Array.from({ length: count }, () => isSlow(frameMs)).some(Boolean)
}

describe('createSlownessMeter', () => {
  test('なめらかなら遅いと判定しない', () => {
    expect(feed(16.7, 200)).toBe(false)
  })

  test('遅いコマが続いたら知らせる', () => {
    expect(feed(50, 40)).toBe(true)
  })

  test('30fps に抑えられた端末は遅いとみなさない', () => {
    expect(feed(33.4, 300)).toBe(false)
  })

  test('なめらかな中の一瞬の引っかかりでは知らせない', () => {
    const isSlow = createSlownessMeter()
    const frames = Array.from({ length: 300 }, (_, i) => (i % 60 === 0 ? 700 : 16.7))

    expect(frames.some((frameMs) => isSlow(frameMs))).toBe(false)
  })

  test('長くなめらかに動いたあとでも、遅くなれば知らせる', () => {
    const isSlow = createSlownessMeter()
    for (let i = 0; i < 2000; i++) isSlow(16.7)

    expect(Array.from({ length: 60 }, () => isSlow(50)).some(Boolean)).toBe(true)
  })

  test('タブを離れていた時間は数えない', () => {
    expect(feed(60_000, 5)).toBe(false)
  })
})

describe('qualityLevels', () => {
  test.each([true, false])('後ろほど粗く、画素の倍率は2を超えない', (isNarrow) => {
    const ratios = qualityLevels(isNarrow).map(({ pixelRatio }) => pixelRatio)

    expect(ratios).toEqual(ratios.toSorted((a, b) => b - a))
    expect(Math.max(...ratios)).toBeLessThanOrEqual(2)
  })
})

describe('isSoftwareRenderer', () => {
  test('GPU を使わない描画を見分ける', () => {
    expect(isSoftwareRenderer('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device))')).toBe(true)
    expect(isSoftwareRenderer('ANGLE (Apple, ANGLE Metal Renderer: Apple M2)')).toBe(false)
    expect(isSoftwareRenderer('')).toBe(false)
  })
})
