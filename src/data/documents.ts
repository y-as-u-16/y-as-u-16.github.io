import { apps, labels, site, type AppEntry } from './content'
import { glyphsOf } from './glyphs'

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

export interface PrivacyPolicy {
  appId: AppEntry['id']
  /** 公開後は変えない。App Store に登録した URL が開けなくなる。 */
  slug: string
  lead: string
  effectiveDate: string
  sections: readonly DocumentSection[]
}

export const documentLabels = {
  home: 'トップへ',
  support: 'サポート',
  privacy: 'プライバシーポリシー',
  contactForm: labels.form,
  contactX: 'X で問い合わせる',
  effective: '施行日',
} as const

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

const commonSections: readonly DocumentSection[] = [
  {
    heading: 'お問い合わせで受け取る情報',
    paragraphs: [
      'フォームでは、お問い合わせの種類、アプリ名、内容、返信先のメールアドレスを受け取ります。X では、内容とアカウント名を受け取ります。どちらも、返信と、不具合の調査やご相談への対応のためだけに使います。',
      'フォームには、ベルギーの Tally 社のサービスを使っています。回答は EU 内のサーバーに保存され、メールでも開発者に届きます。削除を希望するときは、お問い合わせください。',
    ],
    links: [{ label: 'Tally のプライバシーポリシー（英語）', href: 'https://tally.so/help/privacy-policy' }],
  },
  {
    heading: 'このポリシーの変更',
    paragraphs: ['アプリの動きが変わったときなどに、内容を見直します。変更したら、このページに載せて施行日を改めます。'],
  },
  {
    heading: '運営者とお問い合わせ先',
    paragraphs: [`${site.handle}（個人の開発者）。ご質問は、サポートのページからお送りください。`],
    links: [{ label: 'サポート', href: '/support/' }],
  },
]

export const privacyPolicies: readonly PrivacyPolicy[] = [
  {
    appId: 'subslife',
    slug: 'subslife',
    lead: 'iPhone・iPad アプリ「サブスライフ（SubsLife）」での、情報の扱いを説明します。バージョン 1.0.8 以降が対象です。1.0.7 以前については、別に項目を設けています。',
    effectiveDate: '2026年12月24日',
    sections: [
      {
        heading: 'アプリに入力した記録',
        paragraphs: [
          '入力した記録は、お使いの端末の中だけに保存します。アプリが記録を開発者や他の会社に送ることはありません。アカウントの登録もありません。',
        ],
        items: [
          'サブスク: 名前、金額、支払いの周期と日付、カテゴリ、メモなど',
          '支出: 内容、金額、日付、カテゴリ',
          '予算: 毎月の予算と、警告を出す割合',
        ],
        note: 'iCloud などで端末をバックアップしていると、記録がバックアップに含まれることがあります。これは Apple の機能で、開発者は中身を見られません。',
      },
      {
        heading: '広告',
        paragraphs: [
          '無料で提供するため、Google の広告サービス AdMob の広告を表示します。広告の表示、効果の測定、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
        ],
        items: [
          'IP アドレスと、そこから推定したおおまかな位置',
          '端末やアプリを見分けるための識別子',
          '表示した広告や、タップなどの操作',
          '動作の速さや不具合の記録',
        ],
        note: 'アプリに入力した記録は、広告のために渡しません。トラッキングの許可も求めないため、iOS 14.5 以降では、端末の広告識別子（IDFA）は使われません。興味に合わせた広告が表示されることはあります。',
        links: [
          { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
          { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
        ],
      },
      {
        heading: '記録の消し方',
        paragraphs: [
          'サブスクと支出は、アプリの中で1件ずつ削除できます。アプリを端末から削除すると、端末の中の記録と設定がすべて消え、広告のための情報の収集も止まります。消した記録は、開発者にも元に戻せません。',
          'Google が集めた情報の保存期間と消し方は、Google のプライバシーポリシーをご覧ください。',
        ],
      },
      {
        heading: '1.0.7 以前をお使いの方へ',
        paragraphs: [
          '1.0.7 以前には、記録をクラウドに保存する機能のために、Google の Firebase という部品を組み込んだ版があります。1.0.8 で、この機能と部品を取り除きました。',
          '2026年12月24日に確認した時点で、Firebase に利用者の記録は残っていません。',
        ],
      },
    ],
  },
]

export const appNameOf = ({ appId }: PrivacyPolicy): string => {
  const app = apps.find(({ id }) => id === appId)
  if (!app) throw new Error(`アプリが見つかりません: ${appId}`)
  return app.name
}

export const privacyPath = ({ slug }: PrivacyPolicy): string => `/privacy/${slug}/`

export const sectionsOf = ({ sections }: PrivacyPolicy): readonly DocumentSection[] => [...sections, ...commonSections]

/** サポートとプライバシーポリシーの Web フォントに含める文字。 */
export const documentGlyphs = (): string =>
  glyphsOf([site, apps.map(({ name }) => name), documentLabels, support, commonSections, privacyPolicies])
