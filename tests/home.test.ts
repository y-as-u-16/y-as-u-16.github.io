import { existsSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import * as appList from '../src/data/apps'
import * as home from '../src/data/home'
import * as common from '../src/data/site'

const { apps } = appList
const { homeGlyphs, ...texts } = home
const collectStrings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value]
  return value && typeof value === 'object' ? Object.values(value).flatMap(collectStrings) : []
}

describe('home', () => {
  test.each(apps)('$name の画像がそろっている', ({ id }) => {
    expect(existsSync(`src/assets/apps/${id}.jpg`)).toBe(true)
    expect(existsSync(`src/assets/apps/${id}-screen.png`)).toBe(true)
  })

  test('どのアプリも、大きな場面かカードのどちらか一方に、元の順番で出る', () => {
    const { featuredApps, otherApps } = appList
    const inOrder = (list: readonly appList.AppEntry[]) => apps.filter((app) => list.includes(app))

    expect(featuredApps.length).toBeGreaterThan(0)
    expect(new Set([...featuredApps, ...otherApps])).toEqual(new Set(apps))
    expect(featuredApps.length + otherApps.length).toBe(apps.length)
    expect([featuredApps, otherApps]).toEqual([inOrder(featuredApps), inOrder(otherApps)])
  })

  test('ストアのリンクは App Store を指す', () => {
    const links = apps.flatMap(({ storeUrl }) => storeUrl ?? [])

    expect(links.length).toBeGreaterThan(0)
    expect(links.every((link) => /^https:\/\/apps\.apple\.com\/jp\/app\/id\d+$/.test(link))).toBe(true)
  })

  test('トップページの文字がフォントにすべて含まれる', () => {
    const glyphs = new Set(homeGlyphs())
    const shown = collectStrings([common, appList, texts]).join('')

    expect([...shown].filter((letter) => !glyphs.has(letter))).toEqual([])
  })
})
