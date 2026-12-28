import type { PrivacyPolicy } from './types'

export const asobento: PrivacyPolicy = {
  appId: 'asobento',
  slug: 'asobento',
  lead: 'iPhone・iPad アプリ「アソベント」での、情報の扱いを説明します。バージョン 2.0.0 以降が対象です。',
  effectiveDate: '2026年12月29日',
  sections: [
    {
      heading: 'アプリの中に保存する情報',
      paragraphs: [
        '次の情報を、お使いの端末の中だけに保存します。アプリがこれらを開発者や他の会社に送ることはありません。アカウントの登録もありません。',
      ],
      items: [
        '遊んだ記録: ゲームごとの回数、時間、最高得点、クリアした回数、遊んだ日時など',
        '実績: 達成した実績',
        '設定: 言語、初めての起動が済んだかどうか',
      ],
      note: 'iCloud などで端末をバックアップしていると、これらの情報がバックアップに含まれることがあります。これは Apple の機能で、開発者は中身を見られません。',
    },
    {
      heading: '広告',
      paragraphs: [
        '無料で提供するため、Google の広告サービス AdMob の広告を、画面の一部や全体に表示します。広告の表示、効果の測定、不正の防止、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
      ],
      items: [
        'IP アドレスと、そこから推定したおおまかな位置',
        '端末やアプリを見分けるための識別子（トラッキングを許可した場合は、端末の広告識別子（IDFA）を含みます）',
        '表示した広告や、タップなどの操作',
        'アプリの起動などの操作',
        '動作の速さや不具合の記録',
      ],
      note: '遊んだ記録と実績は、広告のために渡しません。許可や同意の内容によっては、興味に合わせた広告が表示されることがあります。上の情報は、Google の広告の仕組みを通じて、広告を配信する会社に共有されることがあります。',
      links: [
        { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
        { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
      ],
    },
    {
      heading: '広告が始まる時期と、選べること',
      paragraphs: [
        'アプリを開くと、必要な地域では広告についての同意を、続けてトラッキングの許可を確認してから、広告を始めます。同意しなかった場合、トラッキングの許可は確認しません。',
        '同意の確認が必要な地域かどうかを調べるために、Google と通信します。このとき Google が、おおまかな位置、アプリの操作、動作の速さなどの情報を集めることがあります。',
        'どちらを断っても、すべてのゲームで遊べます。その場合も、広告が表示され、IP アドレスなど一部の情報が使われることがあります。',
      ],
      items: [
        'トラッキングの許可: 確認に答えたあとは、端末の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられます。',
        'ヨーロッパなどでの同意: アプリの「設定」→「広告のプライバシー設定」で、あとから変えられます。この項目は、同意の確認が必要な地域でだけ表示されます。',
      ],
    },
    {
      heading: '使わない機能',
      paragraphs: ['端末の位置情報の機能（GPS など）、カメラ、写真、マイク、連絡先は使いません。'],
    },
    {
      heading: '記録の消し方',
      paragraphs: [
        'アプリの中に、記録を消す機能はありません。アプリを端末から削除すると、端末の中の記録と設定がすべて消え、広告のための情報の収集も止まります。消した記録は、開発者にも元に戻せません。',
      ],
      note: '端末のバックアップに含まれた記録は、バックアップを消すまで残ることがあります。Google が集めた情報の保存期間と消し方は、Google のプライバシーポリシーをご覧ください。',
    },
  ],
  english: {
    appName: 'Asobento',
    lead: 'This policy explains how information is handled in Asobento, an app for iPhone and iPad. It covers version 2.0.0 and later.',
    effectiveDate: 'December 29, 2026',
    sections: [
      {
        heading: 'Information stored in the app',
        paragraphs: [
          'The following information is stored only on your device. The app never sends it to the developer or to any other company. There is no account to create.',
        ],
        items: [
          'Play records: number of plays, play time, high scores, games completed, dates and times played, and similar details for each game',
          'Achievements: the achievements you have unlocked',
          'Settings: your language, and whether the app has been opened before',
        ],
        note: 'If you back up your device with iCloud or another method, this information may be included in the backup. This is an Apple feature, and the developer cannot see the contents.',
      },
      {
        heading: 'Ads',
        paragraphs: [
          'To keep the app free, it shows banner and full-screen ads from AdMob, an advertising service by Google. Google may collect and use the following information to show ads, measure their performance, prevent fraud, and improve its services.',
        ],
        items: [
          'Your IP address and the approximate location estimated from it',
          'Identifiers for your device or the app (including the advertising identifier (IDFA) if you allow tracking)',
          'Ads you were shown and how you interacted with them, such as taps',
          'Interactions with the app, such as launching it',
          'Performance and diagnostic information',
        ],
        note: 'Your play records and achievements are never passed on for advertising. Depending on your permission and consent choices, you may see ads based on your interests. The information above may be shared, through Google advertising systems, with companies that deliver ads.',
        links: [
          { label: 'How Google uses information', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
        ],
      },
      {
        heading: 'When ads start and your choices',
        paragraphs: [
          'When you open the app, it asks for your consent to ads where it is required, followed by permission to track, before ads start. If you do not consent, it does not ask for permission to track.',
          'The app contacts Google to check whether you are in a region where consent is required. When it does this, Google may collect information such as your approximate location, your interactions with the app, and performance data.',
          'You can play every game even if you decline one or both. Ads may still be shown in that case, and some information, such as your IP address, may be used.',
        ],
        items: [
          'Permission to track: Once you have answered the request, you can change this on your device in Settings > Privacy & Security > Tracking.',
          'Consent in Europe and some other regions: You can change this later in the app under Settings > Ad privacy settings. This item appears only in regions where consent is required.',
        ],
      },
      {
        heading: 'Features the app does not use',
        paragraphs: ['The app does not use location services such as GPS, the camera, photos, the microphone, or contacts.'],
      },
      {
        heading: 'Deleting your records',
        paragraphs: [
          'There is no feature in the app to delete your records. Deleting the app from your device erases all records and settings on the device and stops the collection of information for ads. Not even the developer can restore deleted records.',
        ],
        note: 'Records included in a device backup may remain until you delete the backup. To learn how long Google keeps the information it collects and how to delete it, see the Google Privacy Policy.',
      },
    ],
  },
}
