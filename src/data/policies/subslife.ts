import type { PrivacyPolicy } from './types'

export const subslife: PrivacyPolicy = {
  appId: 'subslife',
  slug: 'subslife',
  lead: 'iPhone・iPad アプリ「サブスライフ（SubsLife）」での、情報の扱いを説明します。バージョン 1.0.8 以降が対象です。1.1.0 からは、広告を始める前に、必要な地域での同意と、トラッキングの許可を確認します。1.2.0 からは、ドルと円の換算のために、為替レートを取りに行きます。版によって変わるところには、版の番号を書いています。1.0.7 以前については、別に項目を設けています。',
  effectiveDate: '2026年12月29日',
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
        '無料で提供するため、Google の広告サービス AdMob の広告を表示します。広告の表示、効果の測定、不正の防止、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
      ],
      items: [
        'IP アドレスと、そこから推定したおおまかな位置',
        '端末やアプリを見分けるための識別子（1.1.0 からは、トラッキングを許可した場合だけ、端末の広告識別子（IDFA）を含みます）',
        '表示した広告や、タップなどの操作',
        'アプリの起動などの操作',
        '動作の速さや不具合の記録',
      ],
      note: 'アプリに入力した記録は、広告のために渡しません。興味に合わせた広告が表示されることがあります。上の情報は、Google の広告の仕組みを通じて、広告を配信する会社に共有されることがあります。',
      links: [
        { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
        { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
      ],
    },
    {
      heading: '広告が始まる時期と、選べること（1.1.0 から）',
      paragraphs: [
        'サブスクか支出を1件記録するまで、確認の画面も広告も出ません。記録したあとにホーム画面を開くと、必要な地域では同意を、続けてトラッキングの許可を確認してから、広告を始めます。同意しなかった場合、トラッキングの許可は確認しません。',
        '同意の確認が必要な地域かどうかを調べるために、Google と通信します。この通信は、広告を始める前でも、アプリの「設定」を開くと行われます。このとき Google が、おおまかな位置、アプリの操作、動作の速さなどの情報を集めることがあります。',
        'どちらを断っても、アプリのすべての機能を使えます。その場合も、広告が表示され、IP アドレスなど一部の情報が使われることがあります。',
      ],
      items: [
        'トラッキングの許可: 確認に答えたあとは、端末の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられます。',
        'ヨーロッパなどでの同意: アプリの「設定」→「広告のプライバシー設定」で、あとから変えられます。この項目は、同意の確認が必要な地域でだけ表示されます。',
      ],
    },
    {
      heading: '1.1.0 より前の版の広告',
      paragraphs: [
        '1.1.0 より前の版では、同意もトラッキングの許可も確認せずに、広告を表示します。トラッキングの許可を求めないため、iOS 14.5 以降では、端末の広告識別子（IDFA）は使われません。',
      ],
    },
    {
      heading: '為替レートの取得（1.2.0 から）',
      paragraphs: [
        'ドルと円の換算額と合計を出すために、為替レートの配信サービス Frankfurter と通信します。Frankfurter は、このアプリの開発者とは別の運営者による、無料のサービスです。',
        '通信するのは、合計とは違う通貨のサブスクがあるときだけです。レートを取れたら、その日はもう通信しません。取れなかったときは、時間をあけてやり直します。',
      ],
      items: [
        '送るもの: 通貨の名前（USD と JPY）だけです。通信のしくみ上、IP アドレスと、通信に使う部品の名前と版も相手に伝わります。',
        '送らないもの: サブスクの名前や金額、支出、予算など、アプリに入力した記録',
        '端末の中だけに保存するもの: 取ったレート、レートの日付、取った日時',
      ],
      note: 'Frankfurter の説明によると、リクエストの記録や IP アドレスは保存しません。ただし、不正なリクエストのエラーの記録に、IP アドレスが短い間残ることがあります。また、通信は Cloudflare を経由し、そこで IP アドレスが処理されます。処理は EU の外で行われることもあります。',
      links: [{ label: 'Frankfurter の説明（英語）', href: 'https://frankfurter.dev/' }],
    },
    {
      heading: '記録の消し方',
      paragraphs: [
        'サブスクと支出は、アプリの中で1件ずつ削除できます。アプリを端末から削除すると、端末の中の記録と設定、保存した為替レートがすべて消え、広告のための情報の収集と、為替レートの取得も止まります。消した記録は、開発者にも元に戻せません。',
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
  english: {
    appName: 'SubsLife',
    lead: 'This policy explains how information is handled in SubsLife, an iPhone and iPad app. It covers version 1.0.8 and later. From version 1.1.0, before ads start, the app asks for your consent where it is required and for permission to track. From version 1.2.0, the app also retrieves exchange rates to convert between US dollars and Japanese yen. Where something differs by version, the version number is noted. Version 1.0.7 and earlier are covered in a separate section.',
    effectiveDate: 'December 29, 2026',
    sections: [
      {
        heading: 'Records you enter in the app',
        paragraphs: [
          'The records you enter are stored only on your device. The app never sends them to the developer or to any other company. There is no account to create.',
        ],
        items: [
          'Subscriptions: name, price, billing cycle and dates, category, notes, and other details',
          'Expenses: description, amount, date, and category',
          'Budget: your monthly budget and the percentage at which you are warned',
        ],
        note: 'If you back up your device with iCloud or another method, your records may be included in the backup. This is an Apple feature, and the developer cannot see the contents.',
      },
      {
        heading: 'Ads',
        paragraphs: [
          'To keep the app free, it shows ads from AdMob, an advertising service by Google. Google may collect and use the following information to show ads, measure their performance, prevent fraud, and improve its services.',
        ],
        items: [
          'Your IP address and the approximate location estimated from it',
          'Identifiers for your device or the app (from version 1.1.0, this includes the advertising identifier (IDFA) only if you allow tracking)',
          'Ads you were shown and how you interacted with them, such as taps',
          'Interactions with the app, such as launching it',
          'Performance and diagnostic information',
        ],
        note: 'The records you enter in the app are never passed on for advertising. You may see ads based on your interests. The information above may be shared, through Google advertising systems, with companies that deliver ads.',
        links: [
          { label: 'How Google uses information', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
        ],
      },
      {
        heading: 'When ads start and your choices (from version 1.1.0)',
        paragraphs: [
          'Until you record your first subscription or expense, the app shows no ads and does not ask for consent or permission to track. When you open the Home screen after that, the app asks for your consent where it is required, followed by permission to track, before ads start. If you do not consent, it does not ask for permission to track.',
          'The app contacts Google to check whether you are in a region where consent is required. This also happens when you open Settings in the app, even before ads start. When the app does this, Google may collect information such as your approximate location, your interactions with the app, and performance data.',
          'You can use every feature of the app even if you decline one or both. Ads may still be shown in that case, and some information, such as your IP address, may be used.',
        ],
        items: [
          'Permission to track: Once you have answered the request, you can change this on your device in Settings > Privacy & Security > Tracking.',
          'Consent in Europe and some other regions: You can change this later in the app under Settings > Ad privacy settings. This item appears only in regions where consent is required.',
        ],
      },
      {
        heading: 'Ads in versions before 1.1.0',
        paragraphs: [
          'Versions before 1.1.0 show ads without asking for your consent or for permission to track. Because they do not ask for permission to track, the advertising identifier (IDFA) is not used on iOS 14.5 or later.',
        ],
      },
      {
        heading: 'Exchange rates (from version 1.2.0)',
        paragraphs: [
          'To show converted amounts and totals in US dollars and Japanese yen, the app contacts Frankfurter, an exchange rate service. Frankfurter is a free service run by a different operator, not by the developer of this app.',
          'The app contacts Frankfurter only when you have a subscription in a currency other than the one used for your total. Once it has retrieved the rates, it does not contact the service again that day. If it cannot retrieve them, it waits and tries again.',
        ],
        items: [
          'What is sent: only the currency codes (USD and JPY). As with any connection of this kind, your IP address and the name and version of the software component used to connect are also visible to the service.',
          'What is not sent: the records you enter in the app, such as subscription names and prices, expenses, and your budget',
          'What is stored only on your device: the rates, the date of the rates, and the time they were retrieved',
        ],
        note: 'According to Frankfurter, it does not store request logs or IP addresses. However, IP addresses may remain for a short time in error logs of invalid requests. Connections also pass through Cloudflare, which processes IP addresses, possibly outside the EU.',
        links: [{ label: 'About Frankfurter', href: 'https://frankfurter.dev/' }],
      },
      {
        heading: 'Deleting your records',
        paragraphs: [
          'You can delete subscriptions and expenses one at a time in the app. Deleting the app from your device erases all records, settings, and saved exchange rates on the device, and stops both the collection of information for ads and the retrieval of exchange rates. Not even the developer can restore deleted records.',
          'To learn how long Google keeps the information it collects and how to delete it, see the Google Privacy Policy.',
        ],
      },
      {
        heading: 'If you use version 1.0.7 or earlier',
        paragraphs: [
          'Some versions up to 1.0.7 include Firebase, a Google component, for a feature that stored records in the cloud. Version 1.0.8 removed both the feature and the component.',
          'When we checked on December 24, 2026, no user records remained in Firebase.',
        ],
      },
    ],
  },
}
