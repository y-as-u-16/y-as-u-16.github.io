import { apps, labels, site } from './content'
import { glyphsOf } from './glyphs'
import { basematch } from './policies/basematch'
import { commonSections } from './policies/common'
import { cookory } from './policies/cookory'
import { subslife } from './policies/subslife'
import type { DocumentSection, Language, LocalizedPolicy, PrivacyPolicy } from './policies/types'

export const documentLabels = {
  home: 'トップへ',
  support: 'サポート',
  privacy: 'プライバシーポリシー',
  contactForm: labels.form,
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

export const contactFormUrl = 'https://tally.so/r/5X2OvN'

export const support = {
  description: 'アプリの使い方の質問、不具合の報告、ご要望、お仕事の相談の受付。',
  lead: 'アプリの使い方の質問、不具合の報告、ご要望は、フォームか X で受け付けています。お仕事の相談もどうぞ。',
  sections: [
    {
      heading: 'アプリについて書いてほしいこと',
      items: ['アプリの名前', '困っていること、起きたこと', 'iPhone の機種と iOS のバージョン'],
      note: 'X の投稿は誰でも見られます。金額や個人情報が写った画面は載せないでください。',
    },
  ] satisfies readonly DocumentSection[],
} as const

export const privacyPolicies: readonly PrivacyPolicy[] = [basematch, cookory, subslife]

export const appNameOf = ({ appId }: PrivacyPolicy): string => {
  const app = apps.find(({ id }) => id === appId)
  if (!app) throw new Error(`アプリが見つかりません: ${appId}`)
  return app.name
}

export const privacyPath = ({ slug }: PrivacyPolicy, language: Language = 'ja'): string =>
  language === 'en' ? `/privacy/${slug}/en/` : `/privacy/${slug}/`

export const languagesOf = ({ english }: PrivacyPolicy): readonly Language[] => (english ? ['ja', 'en'] : ['ja'])

/** 共通の項目も足した、その言語のページに出す文章。 */
export const localizedPolicy = (policy: PrivacyPolicy, language: Language): LocalizedPolicy => {
  const text = language === 'en' ? policy.english : { ...policy, appName: appNameOf(policy) }
  if (!text) throw new Error(`英語の文章がありません: ${policy.slug}`)
  const { appName, lead, effectiveDate, sections } = text
  return { appName, lead, effectiveDate, sections: [...sections, ...commonSections[language]] }
}

/** サポートとプライバシーポリシーの Web フォントに含める文字。 */
export const documentGlyphs = (): string =>
  glyphsOf([site, apps.map(({ name }) => name), documentLabels, englishLabels, languageNames, support, commonSections, privacyPolicies])
