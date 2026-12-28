import { apps } from '../apps'
import { asobento } from './asobento'
import { basematch } from './basematch'
import { commonSections } from './common'
import { cookory } from './cookory'
import { liftra } from './liftra'
import { subslife } from './subslife'
import type { Language, LocalizedPolicy, PrivacyPolicy } from './types'

export const privacyPolicies: readonly PrivacyPolicy[] = [basematch, liftra, cookory, subslife, asobento]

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
