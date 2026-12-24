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

  test('一瞬だけの遅れでは知らせない', () => {
    expect(feed(50, 3)).toBe(false)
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
