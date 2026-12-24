import { existsSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import * as content from '../src/data/content'

const { apps, usedGlyphs, ...texts } = content
const collectStrings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  return value && typeof value === 'object' ? Object.values(value).flatMap(collectStrings) : []
}

describe('content', () => {
  test.each(apps)('$name の画像がそろっている', ({ id }) => {
    expect(existsSync(`src/assets/apps/${id}.jpg`)).toBe(true)
    expect(existsSync(`src/assets/apps/${id}-screen.png`)).toBe(true)
  })

  test('ストアのリンクは App Store を指す', () => {
    const links = apps.flatMap(({ storeUrl }) => storeUrl ?? [])

    expect(links.length).toBeGreaterThan(0)
    expect(links.every((link) => /^https:\/\/apps\.apple\.com\/jp\/app\/id\d+$/.test(link))).toBe(true)
  })

  test('このファイルの文字がフォントにすべて含まれる', () => {
    const glyphs = new Set(usedGlyphs())
    const shown = collectStrings([apps, texts]).join('')

    expect([...shown].filter((letter) => !glyphs.has(letter))).toEqual([])
  })
})
