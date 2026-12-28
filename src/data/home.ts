import { apps } from './apps'
import { glyphsOf } from './glyphs'
import { site } from './site'

export type WorkId = 'map' | 'photo'

export interface WorkEntry {
  id: WorkId
  headline: readonly string[]
  description: string
  tech: string
  onDark?: boolean
}

export const nav = [
  { href: '#apps', label: 'アプリ' },
  { href: '#work', label: 'チーム' },
  { href: '#contact', label: '問い合わせ' },
] as const

export const hero = {
  headline: ['残すと、', '楽しい。'],
  lead: ['遊びも、暮らしも。', '毎日がちょっと楽しくなるアプリを、一人で作っています。'],
} as const

export const labels = {
  store: 'App Store で見る',
  soon: '近日公開',
  others: 'ほかのアプリ',
  allApps: 'アプリ一覧',
  policy: 'プライバシーポリシー',
  x: 'X で話しかける',
  support: 'サポート・プライバシー',
  skip: '本文へ移動',
} as const

export const team = {
  headline: ['ひとりでも、', 'チームでも。'],
  lead: 'チームで開発しているアプリを、2つ紹介します。',
} as const

export const works: readonly WorkEntry[] = [
  {
    id: 'map',
    headline: ['予測を、', '地図にのせる。'],
    description: '業務向けの地図アプリ。データの表示、自動ダウンロード、多言語対応を担当。',
    tech: 'React Native / TypeScript / Python / Google Cloud',
    onDark: true,
  },
  {
    id: 'photo',
    headline: ['いい写真は、', '見せたくなる。'],
    description: '開発中の写真共有アプリ。画面からデータベースまで担当。',
    tech: 'Flutter / Supabase',
  },
]

export const range = {
  headline: ['最初から、', '最後まで。'],
  lead: ['アプリの企画からストア公開まで。', 'そのあとの改善も、任せてください。'],
  skills: [
    { label: 'アプリ', items: ['Swift', 'SwiftUI', 'Flutter', 'React Native'] },
    { label: 'Web', items: ['TypeScript', 'React', 'Ruby on Rails', 'Java'] },
    { label: 'サーバー・インフラ', items: ['Supabase', 'Firebase', 'AWS', 'Google Cloud', 'Python', 'Docker', 'GitHub Actions'] },
  ],
} as const

export const contact = {
  headline: ['話しかけて', 'ください。'],
  lead: 'アプリの感想も、不具合の報告も、お仕事の相談も。',
} as const

/** トップページの Web フォントに含める文字。文章を増やしたら、ここにも足す。 */
export const homeGlyphs = (): string => glyphsOf([site, nav, hero, apps, labels, team, works, range, contact])
