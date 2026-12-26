import { site } from '../content'
import type { DocumentSection, Language } from './types'

export const commonSections: Readonly<Record<Language, readonly DocumentSection[]>> = {
  ja: [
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
  ],
  en: [
    {
      heading: 'Information we receive when you contact us',
      paragraphs: [
        'The contact form asks for the type of inquiry, the app name, your message, and an email address for our reply. On X, we receive your message and account name. We use this information only to reply to you, look into problems, and respond to your request.',
        'The form is provided by Tally, a company based in Belgium. Your answers are stored on servers in the EU and are also sent to us by email. If you would like them deleted, please contact us.',
      ],
      links: [{ label: 'Tally Privacy Notice', href: 'https://tally.so/help/privacy-policy' }],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: ['We review this policy from time to time, such as when the app changes. When we change it, we will post the new version on this page and update the effective date.'],
    },
    {
      heading: 'Developer and contact',
      paragraphs: [`${site.handle} (an individual developer). Please send any questions through the support page.`],
      links: [{ label: 'Support (in Japanese)', href: '/support/' }],
    },
  ],
}
