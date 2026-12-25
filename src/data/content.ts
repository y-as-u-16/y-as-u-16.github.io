import { glyphsOf } from './glyphs'

export type SceneId = 'basematch' | 'cookory' | 'subslife' | 'liftra' | 'map' | 'photo'

export interface AppEntry {
  id: Extract<SceneId, 'basematch' | 'cookory' | 'subslife' | 'liftra'>
  name: string
  headline: readonly string[]
  description: string
  storeUrl?: string
  onDark?: boolean
}

export interface WorkEntry {
  id: Extract<SceneId, 'map' | 'photo'>
  headline: readonly string[]
  description: string
  tech: string
  onDark?: boolean
}

export const site = {
  title: 'y_as_u_16 | 残すと、楽しい。',
  description: '野球、料理、お金、筋トレ。毎日を残す iPhone アプリを、一人で作っています。',
  handle: 'y_as_u_16',
  xUrl: 'https://x.com/egys_16',
} as const

export const nav = [
  { href: '#apps', label: 'アプリ' },
  { href: '#work', label: 'チーム' },
  { href: '#contact', label: '問い合わせ' },
] as const

export const hero = {
  headline: ['残すと、', '楽しい。'],
  lead: ['野球、料理、お金、筋トレ。', '毎日を残す iPhone アプリを、一人で作っています。'],
} as const

export const apps: readonly AppEntry[] = [
  {
    id: 'basematch',
    name: '草野球マッチ',
    headline: ['今日の一打が、', '打率になる。'],
    description: '打席の結果をタップで選ぶだけ。打率も出塁率も自動で計算。',
    storeUrl: 'https://apps.apple.com/jp/app/id6761328626',
    onDark: true,
  },
  {
    id: 'cookory',
    name: 'Cookory',
    headline: ['撮る。食べる。', '図鑑になる。'],
    description: '写真1枚で記録。料理名は後からで大丈夫。作った回数も残ります。',
    storeUrl: 'https://apps.apple.com/jp/app/id6806545124',
  },
  {
    id: 'subslife',
    name: 'サブスライフ',
    headline: ['それ、', 'まだ払ってる？'],
    description: 'サブスクは毎月いくらか、次の支払いはいつか。毎日の支出も一緒に。',
    storeUrl: 'https://apps.apple.com/jp/app/id6747109306',
  },
  {
    id: 'liftra',
    name: 'Liftra',
    headline: ['前回より、', 'あと1回。'],
    description: '前回の重さと回数を見ながら記録。休憩の残り時間はロック画面に。',
  },
]

export const labels = { store: 'App Store で見る', soon: '近日公開', form: 'フォームで問い合わせる', x: 'X で話しかける', support: 'サポート・プライバシー', skip: '本文へ移動' } as const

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

/** Web フォントに含める文字。トップページに出る文章はすべてこのファイルに置く。 */
export const usedGlyphs = (): string => glyphsOf([site, nav, hero, apps, labels, team, works, range, contact])
