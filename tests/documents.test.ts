import { describe, expect, test } from 'vitest'
import { apps, site } from '../src/data/content'
import * as documents from '../src/data/documents'

const { appNameOf, documentGlyphs, privacyPath, privacyPolicies, sectionsOf, ...texts } = documents

describe('documents', () => {
  test('問い合わせ先の URL が変わっていない', () => {
    expect(texts.contactFormUrl).toBe('https://tally.so/r/5X2OvN')
    expect(site.xUrl).toBe('https://x.com/egys_16')
  })

  test('App Store に登録したポリシーの URL が変わっていない', () => {
    expect(privacyPolicies.map(privacyPath)).toContain('/privacy/subslife/')
  })

  test('ポリシーの URL はアプリごとに違い、半角の小文字だけでできている', () => {
    const slugs = privacyPolicies.map(({ slug }) => slug)

    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs.every((slug) => /^[a-z]+$/.test(slug))).toBe(true)
  })

  test.each(privacyPolicies)('$slug のポリシーに、アプリ名・施行日・問い合わせ先がある', (policy) => {
    const links = sectionsOf(policy).flatMap(({ links = [] }) => links.map(({ href }) => href))

    expect(apps.map(({ name }) => name)).toContain(appNameOf(policy))
    expect(policy.effectiveDate).toMatch(/^\d{4}年\d{1,2}月\d{1,2}日$/)
    expect(links).toContain('/support/')
  })

  test('文章の文字がフォントにすべて含まれる', () => {
    const glyphs = new Set(documentGlyphs())
    const shown = JSON.stringify([site, texts, privacyPolicies.map((policy) => [appNameOf(policy), policy, sectionsOf(policy)])])

    expect([...shown].filter((letter) => !glyphs.has(letter))).toEqual([])
  })
})
