import { existsSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { apps, hero, usedGlyphs, works } from '../src/data/content'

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

  test('画面に出す文字がフォントにすべて含まれる', () => {
    const glyphs = new Set(usedGlyphs())
    const shown = [...hero.headline, ...hero.lead, ...works.map(({ description }) => description)].join('')

    expect([...shown].every((letter) => glyphs.has(letter))).toBe(true)
  })
})
