import type { DocumentSection } from './policies/types'

export const support = {
  description: 'アプリの使い方の質問、不具合の報告、ご要望、お仕事の相談の受付。',
  lead: 'アプリの使い方の質問、不具合の報告、ご要望は、フォームか X で受け付けています。お仕事の相談もどうぞ。',
  sections: [
    {
      heading: 'アプリについて書いてほしいこと',
      items: ['アプリの名前', '困っていること、起きたこと', 'iPhone の機種と iOS のバージョン'],
      note: 'X の投稿は誰でも見られます。金額、体重、個人情報などが写った画面は載せないでください。',
    },
  ] satisfies readonly DocumentSection[],
} as const
