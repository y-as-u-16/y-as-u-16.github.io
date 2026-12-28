import { describe, expect, test } from 'vitest'
import { apps } from '../src/data/apps'
import * as documents from '../src/data/documents'
import * as policies from '../src/data/policies'
import * as common from '../src/data/site'
import * as supportPage from '../src/data/support'

const { site } = common
const { appNameOf, languagesOf, localizedPolicy, privacyPath, privacyPolicies } = policies
const { documentGlyphs, ...labels } = documents
const pages = privacyPolicies.flatMap((policy) => languagesOf(policy).map((language) => ({ policy, language, path: privacyPath(policy, language) })))
const translated = privacyPolicies.filter(({ english }) => english)
const JAPANESE = /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/

describe('documents', () => {
  test('問い合わせ先の URL が変わっていない', () => {
    expect(site.contactForm.url).toBe('https://tally.so/r/5X2OvN')
    expect(site.xUrl).toBe('https://x.com/egys_16')
  })

  test.each([
    '/privacy/subslife/',
    '/privacy/subslife/en/',
    '/privacy/basematch/',
    '/privacy/basematch/en/',
    '/privacy/cookory/',
    '/privacy/cookory/en/',
    '/privacy/liftra/',
    '/privacy/liftra/en/',
    '/privacy/asobento/',
    '/privacy/asobento/en/',
  ])('App Store に登録するポリシーの URL %s がある', (path) => {
    expect(pages.map((page) => page.path)).toContain(path)
  })

  test('ポリシーの URL はアプリごとに違い、半角の小文字だけでできている', () => {
    const slugs = privacyPolicies.map(({ slug }) => slug)

    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs.every((slug) => /^[a-z]+$/.test(slug))).toBe(true)
  })

  test.each(pages)('$path に、アプリ名・施行日・問い合わせ先がある', ({ policy, language }) => {
    const { appName, effectiveDate, sections } = localizedPolicy(policy, language)
    const links = sections.flatMap(({ links = [] }) => links.map(({ href }) => href))

    expect(apps.map(({ name }) => name)).toContain(appNameOf(policy))
    expect(appName).not.toBe('')
    expect(effectiveDate).toMatch(language === 'en' ? /^[A-Z][a-z]+ \d{1,2}, \d{4}$/ : /^\d{4}年\d{1,2}月\d{1,2}日$/)
    expect(links).toContain('/support/')
  })

  test.each(translated)('$slug の日本語と英語は、施行日・項目の数・版の番号がそろっている', (policy) => {
    const [ja, en] = [localizedPolicy(policy, 'ja'), localizedPolicy(policy, 'en')]
    const versionsIn = (value: unknown) => (JSON.stringify(value).match(/\d+\.\d+\.\d+/g) ?? []).sort()
    const shapeOf = ({ lead, sections }: typeof ja) => [
      versionsIn(lead),
      ...sections.map((section) => {
        const { paragraphs = [], items = [], note, links = [] } = section
        return [paragraphs.length, items.length, Boolean(note), links.length, versionsIn(section)]
      }),
    ]
    const [year, month, day] = ja.effectiveDate.match(/\d+/g)!.map(Number)

    expect(shapeOf(en)).toEqual(shapeOf(ja))
    expect(new Date(en.effectiveDate)).toEqual(new Date(year, month - 1, day))
  })

  test.each(translated)('$slug の英語のページに、日本語が混ざっていない', (policy) => {
    expect(JSON.stringify(localizedPolicy(policy, 'en'))).not.toMatch(JAPANESE)
  })

  test('英語の文章が無いアプリの英語のページは作れない', () => {
    const policy = { ...privacyPolicies[0], english: undefined }

    expect(() => localizedPolicy(policy, 'en')).toThrow('英語の文章がありません')
  })

  test('文章の文字がフォントにすべて含まれる', () => {
    const glyphs = new Set(documentGlyphs())
    const shown = JSON.stringify([common, labels, supportPage, policies, pages.map(({ policy, language }) => localizedPolicy(policy, language))])

    expect([...shown].filter((letter) => !glyphs.has(letter))).toEqual([])
  })
})
