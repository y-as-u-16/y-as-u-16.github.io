import type { PrivacyPolicy } from './types'

export const basematch: PrivacyPolicy = {
  appId: 'basematch',
  slug: 'basematch',
  lead: 'iPhone アプリ「草野球マッチ（BaseMatch）」での、情報の扱いを説明します。バージョン 2.2.0 以降が対象です。広告は 2.3.0 から入ります。2.2.0 と 2.2.1 には広告がなく、アプリが外部と通信することもありません。',
  effectiveDate: '2026年12月26日',
  sections: [
    {
      heading: 'アプリに入力した記録',
      paragraphs: [
        '入力した記録は、お使いの端末の中だけに保存します。アプリが記録を開発者や他の会社に送ることはありません。アカウントの登録もありません。',
      ],
      items: [
        'チーム: チーム名、選手の名前',
        '試合: 日付、場所、相手チーム名、イニング数、先攻・後攻、得点',
        '打席と投球: 選手の名前、結果',
        '設定: 言語、テーマ',
      ],
      note: 'チームメイトなど、ほかの人の名前を入力したときも、扱いは同じです。iCloud などで端末をバックアップしていると、記録がバックアップに含まれることがあります。これは Apple の機能で、開発者は中身を見られません。',
    },
    {
      heading: '広告（2.3.0 以降）',
      paragraphs: [
        '無料で提供するため、Google の広告サービス AdMob の広告を表示します。広告の表示、効果の測定、不正の防止、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
      ],
      items: [
        'IP アドレスと、そこから推定したおおまかな位置',
        '端末やアプリを見分けるための識別子（トラッキングを許可した場合は、端末の広告識別子（IDFA）を含みます）',
        '表示した広告や、タップなどの操作',
        'アプリの起動などの操作',
        '動作の速さや不具合の記録',
      ],
      note: 'アプリに入力した記録は、広告のために渡しません。許可や同意の内容によっては、興味に合わせた広告が表示されることがあります。上の情報は、Google の広告の仕組みを通じて、広告を配信する会社に共有されることがあります。',
      links: [
        { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
        { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
      ],
    },
    {
      heading: '広告が始まる時期と、選べること（2.3.0 以降）',
      paragraphs: [
        '最初の試合を記録してホーム画面に戻るまで、広告は表示しません。そのあと、必要な地域では同意を、続けてトラッキングの許可を確認してから、広告を始めます。同意しなかった場合、トラッキングの許可は確認しません。なお、広告を始める前でも、アプリの「設定」を開くと、同意の確認が必要な地域かどうかを調べるために Google と通信します。',
        'どちらを断っても、アプリのすべての機能を使えます。その場合も、広告が表示され、IP アドレスなど一部の情報が使われることがあります。',
      ],
      items: [
        'トラッキングの許可: 確認に答えたあとは、iPhone の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられます。',
        'ヨーロッパなどでの同意: アプリの「設定」→「広告のプライバシー設定」で、あとから変えられます。この項目は、同意の確認が必要な地域でだけ表示されます。',
      ],
    },
    {
      heading: '端末の機能を使う許可',
      paragraphs: [
        'アプリが端末の許可を求めるのは、2.3.0 からのトラッキングだけです。端末の位置情報の機能（GPS など）、カメラ、写真、マイク、連絡先、通知は使いません。試合の場所は、手で入力した文字です。',
      ],
    },
    {
      heading: '記録の消し方',
      items: [
        '試合を消すと、その試合の打席、投球、得点も消えます。打席と投球は、1件ずつでも消せます。',
        'チームを消すと、所属する選手と、そのチームの試合の記録も消えます。最後の1チームは消せません。',
        '選手を消しても、過去の打席と投球に入った名前は残ります。名前も消すには、その打席や投球、または試合を消してください。',
      ],
      note: 'アプリを端末から削除すると、端末の中の記録と設定がすべて消え、広告のための情報の収集も止まります。消した記録は、開発者にも元に戻せません。',
    },
    {
      heading: 'アプリを消しても残る情報',
      items: [
        '端末のバックアップに含まれた記録は、バックアップを消すまで残ることがあります。',
        'Google が集めた情報。保存期間と消し方は、Google のプライバシーポリシーをご覧ください。',
      ],
    },
    {
      heading: 'お子さまの利用',
      paragraphs: ['このアプリは、13歳未満のお子さまを対象にしていません。'],
    },
  ],
  english: {
    appName: 'BaseMatch',
    lead: 'This policy explains how information is handled in BaseMatch, an iPhone app. It covers version 2.2.0 and later. Ads start with version 2.3.0. Versions 2.2.0 and 2.2.1 have no ads and do not communicate with any outside service.',
    effectiveDate: 'December 26, 2026',
    sections: [
      {
        heading: 'Records you enter in the app',
        paragraphs: [
          'The records you enter are stored only on your device. The app never sends them to the developer or to any other company. There is no account to create.',
        ],
        items: [
          'Teams: team names and player names',
          'Games: date, place, opponent name, number of innings, batting first or second, and scores',
          'Plate appearances and pitching: player names and results',
          'Settings: language and theme',
        ],
        note: 'Names of other people you enter, such as teammates, are handled in the same way. If you back up your device with iCloud or another method, your records may be included in the backup. This is an Apple feature, and the developer cannot see the contents.',
      },
      {
        heading: 'Ads (version 2.3.0 and later)',
        paragraphs: [
          'To keep the app free, it shows ads from AdMob, an advertising service by Google. Google may collect and use the following information to show ads, measure their performance, prevent fraud, and improve its services.',
        ],
        items: [
          'Your IP address and the approximate location estimated from it',
          'Identifiers for your device or the app (including the advertising identifier (IDFA) if you allow tracking)',
          'Ads you were shown and how you interacted with them, such as taps',
          'Interactions with the app, such as launching it',
          'Performance and diagnostic information',
        ],
        note: 'The records you enter in the app are never passed on for advertising. Depending on your permission and consent choices, you may see ads based on your interests. The information above may be shared, through Google advertising systems, with companies that deliver ads.',
        links: [
          { label: 'How Google uses information', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
        ],
      },
      {
        heading: 'When ads start and your choices (version 2.3.0 and later)',
        paragraphs: [
          'No ads are shown until you record your first game and return to the Home screen. The app then asks for your consent where it is required, followed by permission to track, before ads start. If you do not consent, it does not ask for permission to track. Even before ads start, opening Settings in the app makes it contact Google to check whether you are in a region where consent is required.',
          'You can use every feature of the app even if you decline one or both. Ads may still be shown in that case, and some information, such as your IP address, may be used.',
        ],
        items: [
          'Permission to track: Once you have answered the request, you can change this on your iPhone in Settings > Privacy & Security > Tracking.',
          'Consent in Europe and some other regions: You can change this later in the app under Settings > Ad Privacy Settings. This item appears only in regions where consent is required.',
        ],
      },
      {
        heading: 'Device permissions',
        paragraphs: [
          'The only device permission the app asks for is permission to track (version 2.3.0 and later). It does not use location services such as GPS, the camera, photos, the microphone, contacts, or notifications. The place of a game is text that you type in.',
        ],
      },
      {
        heading: 'Deleting your records',
        items: [
          'Deleting a game also deletes its plate appearances, pitching records, and scores. You can also delete plate appearances and pitching records one at a time.',
          'Deleting a team also deletes its players and its game records. The last remaining team cannot be deleted.',
          'Deleting a player does not remove their name from past plate appearances and pitching records. To remove the name as well, delete those records or the game.',
        ],
        note: 'Deleting the app from your device erases all records and settings on the device and stops the collection of information for ads. Not even the developer can restore deleted records.',
      },
      {
        heading: 'Information that remains after you delete the app',
        items: [
          'Records included in a device backup may remain until you delete the backup.',
          'Information collected by Google. To learn how long Google keeps it and how to delete it, see the Google Privacy Policy.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: ['This app is not directed to children under 13.'],
      },
    ],
  },
}
