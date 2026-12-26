import { apps } from './apps'
import { glyphsOf } from './glyphs'
import { privacyPolicies } from './policies'
import { commonSections } from './policies/common'
import type { Language } from './policies/types'
import { site } from './site'
import { support } from './support'

export const documentLabels = {
  home: 'トップへ',
  support: 'サポート',
  privacy: 'プライバシーポリシー',
  contactX: 'X で問い合わせる',
  effective: '施行日',
} as const

export const englishLabels = {
  home: 'Home (in Japanese)',
  support: 'Support (in Japanese)',
  privacy: 'Privacy Policy',
  effective: 'Effective date',
} as const

/** 相手の言語のページへのリンクに使う、その言語での呼び名。 */
export const languageNames: Readonly<Record<Language, string>> = { ja: '日本語', en: 'English' }

/** サポートとプライバシーポリシーの Web フォントに含める文字。 */
export const documentGlyphs = (): string =>
  glyphsOf([site, apps.map(({ name }) => name), documentLabels, englishLabels, languageNames, support, commonSections, privacyPolicies])
