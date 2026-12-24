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
  description: '野球、料理、お金、筋トレ。毎日を残すアプリを、一人で作っています。',
  handle: 'y_as_u_16',
  xUrl: 'https://x.com/egys_16',
} as const

export const nav = [
  { href: '#apps', label: 'アプリ' },
  { href: '#work', label: 'チーム' },
  { href: '#contact', label: 'X' },
] as const

export const hero = {
  headline: ['残すと、', '楽しい。'],
  lead: ['野球、料理、お金、筋トレ。', '毎日を残すアプリを、一人で作っています。'],
} as const

export const apps: readonly AppEntry[] = [
  {
    id: 'basematch',
    name: '草野球マッチ',
    headline: ['今日の一打が、', '打率になる。'],
    description: '打席と登板を入れるだけ。計算はおまかせ。',
    storeUrl: 'https://apps.apple.com/jp/app/id6761328626',
    onDark: true,
  },
  {
    id: 'cookory',
    name: 'Cookory',
    headline: ['撮る。食べる。', '図鑑になる。'],
    description: '写真1枚で、作った料理が図鑑に並びます。',
    storeUrl: 'https://apps.apple.com/jp/app/id6806545124',
  },
  {
    id: 'subslife',
    name: 'サブスライフ',
    headline: ['それ、', 'まだ払ってる？'],
    description: 'サブスクも毎日の支出も、まとめてひと目で。',
    storeUrl: 'https://apps.apple.com/jp/app/id6747109306',
  },
  {
    id: 'liftra',
    name: 'Liftra',
    headline: ['前回より、', 'あと1回。'],
    description: '前回の重さと回数を見ながらつける、筋トレノート。',
  },
]

export const labels = { store: 'App Store', soon: '近日公開', x: 'X をひらく', skip: '本文へ移動' } as const

export const team = {
  headline: ['ひとりでも、', 'チームでも。'],
  lead: '参加しているアプリ開発から、2つ。',
} as const

export const works: readonly WorkEntry[] = [
  {
    id: 'map',
    headline: ['予測を、', '地図にのせる。'],
    description: '業務向けの地図アプリ。データの表示から自動ダウンロード、多言語対応まで。',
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
  lead: ['企画、設計、実装、ストア公開。', 'そのあとの改善も。'],
  skills: [
    { label: 'アプリ', items: ['Swift', 'SwiftUI', 'Flutter', 'React Native'] },
    { label: 'Web', items: ['TypeScript', 'React', 'Ruby on Rails', 'Java'] },
    { label: 'サーバー・インフラ', items: ['Supabase', 'Firebase', 'AWS', 'Google Cloud', 'Python', 'Docker', 'GitHub Actions'] },
  ],
} as const

export const contact = {
  headline: ['話しかけて', 'ください。'],
  lead: 'アプリの感想も、お仕事の相談も。',
} as const

const collectText = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') return Object.values(value).map(collectText).join('')
  return ''
}

/** Web フォントに含める文字。画面に出る文章はすべてこのファイルに置く。 */
export const usedGlyphs = (): string => {
  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
  const text = collectText([site, nav, hero, apps, labels, team, works, range, contact])
  return [...new Set(ascii + text)].sort().join('')
}
