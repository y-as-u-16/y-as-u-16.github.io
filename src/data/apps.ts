export type AppId = 'basematch' | 'cookory' | 'subslife' | 'liftra' | 'asobento'

export interface AppEntry {
  id: AppId
  name: string
  headline: readonly string[]
  description: string
  /** 説明の下に小さく並べる、入っている物の名前。 */
  contents?: readonly string[]
  storeUrl?: string
  /** true なら、トップページで 3D の大きな場面にする。無ければ「ほかのアプリ」のカードに並ぶ。 */
  isFeatured?: boolean
  colors: { background: string; text: string }
  onDark?: boolean
}

export const apps: readonly AppEntry[] = [
  {
    id: 'basematch',
    name: '草野球マッチ',
    headline: ['今日の一打が、', '打率になる。'],
    description: '打席の結果をタップで選ぶだけ。打率も出塁率も自動で計算。',
    storeUrl: 'https://apps.apple.com/jp/app/id6761328626',
    isFeatured: true,
    colors: { background: '#057538', text: '#fff' },
    onDark: true,
  },
  {
    id: 'liftra',
    name: 'Liftra',
    headline: ['前回より、', 'あと1回。'],
    description: '前回の重さと回数を見ながら記録。休憩の残り時間はロック画面に。',
    isFeatured: true,
    colors: { background: '#dfe5ea', text: '#17191c' },
  },
  {
    id: 'cookory',
    name: 'Cookory',
    headline: ['同じ料理が、', '前よりうまくなる。'],
    description: '写真1枚で記録。料理名は後からで大丈夫。作った回数も残ります。',
    storeUrl: 'https://apps.apple.com/jp/app/id6806545124',
    colors: { background: '#f0673a', text: '#1c0c05' },
  },
  {
    id: 'subslife',
    name: 'サブスライフ',
    headline: ['それ、', 'まだ払ってる？'],
    description: 'サブスクは毎月いくらか、次の支払いはいつか。毎日の支出も一緒に。',
    storeUrl: 'https://apps.apple.com/jp/app/id6747109306',
    colors: { background: '#8ce4b4', text: '#0c2f22' },
  },
  {
    id: 'asobento',
    name: 'アソベント',
    headline: ['めくって選ぶ、', 'ミニゲーム集。'],
    description: 'ブロック落としもナンプレも、これ1本に。カードをめくって、今の気分で選べます。',
    contents: ['ブロック落とし', 'カラーチェイン', 'とりジャンプ', 'ブロック崩し', 'ナンプレ', 'スネーク', 'マインスイーパー', 'メモリーカード', '2048', '15パズル'],
    storeUrl: 'https://apps.apple.com/jp/app/id6742830554',
    colors: { background: '#d8f26b', text: '#16201d' },
  },
]

export const featuredApps = apps.filter(({ isFeatured }) => isFeatured)
export const otherApps = apps.filter(({ isFeatured }) => !isFeatured)

export const appPath = ({ id }: AppEntry): string => `/apps/${id}/`
export const appStyle = ({ colors }: AppEntry): string => `background-color: ${colors.background}; color: ${colors.text}`
