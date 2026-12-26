import type { AppEntry } from '../content'

export type Language = 'ja' | 'en'

export interface DocumentLink {
  label: string
  href: string
}

export interface DocumentSection {
  heading: string
  paragraphs?: readonly string[]
  items?: readonly string[]
  note?: string
  links?: readonly DocumentLink[]
}

export interface PolicyText {
  lead: string
  effectiveDate: string
  sections: readonly DocumentSection[]
}

export interface LocalizedPolicy extends PolicyText {
  appName: string
}

export interface PrivacyPolicy extends PolicyText {
  appId: AppEntry['id']
  /** 公開後は変えない。App Store に登録した URL が開けなくなる。 */
  slug: string
  english?: LocalizedPolicy
}
