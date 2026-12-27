import type { PrivacyPolicy } from './types'

export const cookory: PrivacyPolicy = {
  appId: 'cookory',
  slug: 'cookory',
  lead: 'iPhone アプリ「Cookory」での、情報の扱いを説明します。バージョン 1.0.2 以降が対象です。広告は 1.1.0 から入ります。1.0.2 と 1.0.3 には広告がなく、アプリが外部と通信することもありません。ほかにも、1.0.3 と 1.1.0 で変わるところには、版の番号を書いています。',
  effectiveDate: '2026年12月27日',
  sections: [
    {
      heading: 'アプリに入力した記録',
      paragraphs: [
        '写真と入力した記録は、お使いの端末の中だけに保存します。アプリが記録を開発者や他の会社に送ることはありません。アカウントの登録もありません。',
      ],
      items: [
        '料理の記録: 写真、料理名、メモ、日時、お気に入り。1.0.3 からは、評価とコツも',
        'レシピ: 材料、手順、参考リンク、画像',
        '設定: 言語、テーマ',
      ],
      note: 'iCloud などで端末をバックアップしていると、写真と記録がバックアップに含まれることがあります。これは Apple の機能で、開発者は中身を見られません。',
    },
    {
      heading: '広告と通信',
      paragraphs: [
        '1.0.3 までは、広告、利用状況の解析、不具合の自動報告、トラッキングのどれもなく、アプリが外部と通信することもありません。',
        '1.1.0 からは、無料で提供するため、Google の広告サービス AdMob の広告を表示し、そのために通信します。広告の表示、効果の測定、不正の防止、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
      ],
      items: [
        'IP アドレスと、そこから推定したおおまかな位置',
        '端末やアプリを見分けるための識別子（トラッキングを許可した場合は、端末の広告識別子（IDFA）を含みます）',
        '表示した広告や、タップなどの操作',
        'アプリの起動などの操作',
        '動作の速さや不具合の記録',
      ],
      note: '写真、料理名、メモなどの記録は、広告のために渡しません。許可や同意の内容によっては、興味に合わせた広告が表示されることがあります。上の情報は、Google の広告の仕組みを通じて、広告を配信する会社に共有されることがあります。広告のほかに、解析や不具合の自動報告のための仕組みは入れていません。',
      links: [
        { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
        { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
      ],
    },
    {
      heading: '広告が始まる時期と、選べること（1.1.0 から）',
      paragraphs: [
        '最初の料理を記録するまで、広告は表示しません。そのあと、必要な地域では同意を、続けてトラッキングの許可を確認してから、広告を始めます。同意しなかった場合、トラッキングの許可は確認しません。なお、広告を始める前でも、アプリの「設定」を開くと、同意の確認が必要な地域かどうかを調べるために Google と通信します。',
        'どちらを断っても、アプリのすべての機能を使えます。その場合も、広告が表示され、IP アドレスなど一部の情報が使われることがあります。',
      ],
      items: [
        'トラッキングの許可: 確認に答えたあとは、iPhone の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられます。',
        'ヨーロッパなどでの同意: アプリの「設定」→「広告のプライバシー設定」で、あとから変えられます。この項目は、同意の確認が必要な地域でだけ表示されます。',
      ],
    },
    {
      heading: '参考リンク',
      paragraphs: [
        '参考リンクを押すと、ブラウザなど別のアプリで開きます。開いた先での情報の扱いは、そのサイトやアプリの決まりに従います。',
      ],
    },
    {
      heading: 'カメラと写真',
      paragraphs: [
        'カメラは、料理を撮るときだけ使います。はじめて使うときに、許可を確認します。',
        '保存済みの写真は、iPhone の写真選択画面で選んだものだけを受け取ります。元の写真は変わりません。',
        '撮った写真も選んだ写真も、大きさを抑えてアプリの中に保存します。写真に付いている位置情報は読まず、アプリの中に保存する写真にも残しません。撮った写真を、iPhone の写真ライブラリに自動で追加することはありません。',
        '1.1.0 からは、選んだ写真に残っている撮影日時を読み、記録の日付に使います。カレンダーで日を選んで記録するときは、選んだ日が記録の日付になります。',
        '1.1.0 からは、同じ写真を二重に取り込まないために、選んだ写真を見分ける識別子（iPhone の写真ライブラリのもの）を、記録と一緒に端末の中に保存します。外には送らず、書き出しの ZIP ファイルにも入りません。記録を消すと、識別子も消えます。',
        '端末の位置情報の機能（GPS など）、通知、マイク、連絡先は使いません。',
      ],
    },
    {
      heading: '共有と書き出し',
      paragraphs: ['共有や書き出しは、自分で操作したときだけ行われます。送り先も自分で選びます。'],
      items: [
        '料理の共有: 料理名、作った回数、写真などを1枚の画像にします。1.0.3 からは、直近の評価とコツも入ります。',
        '月のまとめの共有（1.1.0 から）: ひと月分を1枚の画像にします。入るのは、年月、料理した日数と品数、いちばん多く作った料理の名前と回数、写真（最大9枚）です。',
        'データの書き出し: アプリの「設定」→「データを書き出す」で、料理の記録と写真を ZIP ファイルにします。1.0.3 からは、レシピの材料、手順、参考リンク、画像も入ります。',
      ],
      note: '1.0.3 からは、書き出しで作った ZIP ファイルを、書き出しの画面を閉じて約10分たったときか、次にアプリを起動し直したときに、アプリの中から消します。1.0.2 では、ZIP ファイルなどの写しが、アプリの一時的な保存場所に残ることがあります。',
    },
    {
      heading: '記録の消し方',
      items: [
        '記録を消すと、その記録の写真、メモ、評価、コツも消えます。料理名とレシピは残ります。',
        '記録が1件もない料理は、1.0.3 から、レシピと画像ごと消せます。',
      ],
      note: 'すべての記録をまとめて消す機能はありません。アプリを端末から削除すると、端末の中の写真、記録、設定がすべて消えます。1.1.0 からは、広告のための情報の収集も止まります。消した記録は、開発者にも元に戻せません。必要な記録は、先に書き出してください。書き出したファイルを、アプリに読み込んで戻すことはできません。',
    },
    {
      heading: 'アプリを消しても残る情報',
      items: [
        '共有した画像と、書き出して保存や送信をしたファイル',
        '端末のバックアップに含まれた写真と記録',
        'Google が広告のために集めた情報（1.1.0 から）。保存期間と消し方は、Google のプライバシーポリシーをご覧ください。',
      ],
    },
    {
      heading: 'お子さまの利用',
      paragraphs: ['このアプリは、13歳未満のお子さまを対象にしていません。'],
    },
  ],
  english: {
    appName: 'Cookory',
    lead: 'This policy explains how information is handled in Cookory, an iPhone app. It covers version 1.0.2 and later. Ads start with version 1.1.0. Versions 1.0.2 and 1.0.3 have no ads and do not communicate with any outside service. Where anything else changes in version 1.0.3 or 1.1.0, the version number is noted.',
    effectiveDate: 'December 27, 2026',
    sections: [
      {
        heading: 'Records you enter in the app',
        paragraphs: [
          'Your photos and the records you enter are stored only on your device. The app never sends them to the developer or to any other company. There is no account to create.',
        ],
        items: [
          'Cooking records: photos, dish names, notes, dates and times, and favorites. From version 1.0.3, also ratings and tips',
          'Recipes: ingredients, steps, reference links, and images',
          'Settings: language and theme',
        ],
        note: 'If you back up your device with iCloud or another method, your photos and records may be included in the backup. This is an Apple feature, and the developer cannot see the contents.',
      },
      {
        heading: 'Ads and network connections',
        paragraphs: [
          'Up to version 1.0.3, the app has no ads, does not analyze your usage, automatically report problems, or track you, and does not communicate with any outside service.',
          'From version 1.1.0, to keep the app free, it shows ads from AdMob, an advertising service by Google, and connects to the internet to do so. Google may collect and use the following information to show ads, measure their performance, prevent fraud, and improve its services.',
        ],
        items: [
          'Your IP address and the approximate location estimated from it',
          'Identifiers for your device or the app (including the advertising identifier (IDFA) if you allow tracking)',
          'Ads you were shown and how you interacted with them, such as taps',
          'Interactions with the app, such as launching it',
          'Performance and diagnostic information',
        ],
        note: 'Your records, such as photos, dish names, and notes, are never passed on for advertising. Depending on your permission and consent choices, you may see ads based on your interests. The information above may be shared, through Google advertising systems, with companies that deliver ads. Apart from ads, the app includes nothing that analyzes your usage or automatically reports problems.',
        links: [
          { label: 'How Google uses information', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
        ],
      },
      {
        heading: 'When ads start and your choices (from version 1.1.0)',
        paragraphs: [
          'No ads are shown until you record your first dish. The app then asks for your consent where it is required, followed by permission to track, before ads start. If you do not consent, it does not ask for permission to track. Even before ads start, opening Settings in the app makes it contact Google to check whether you are in a region where consent is required.',
          'You can use every feature of the app even if you decline one or both. Ads may still be shown in that case, and some information, such as your IP address, may be used.',
        ],
        items: [
          'Permission to track: Once you have answered the request, you can change this on your iPhone in Settings > Privacy & Security > Tracking.',
          'Consent in Europe and some other regions: You can change this later in the app under Settings > Ad Privacy Settings. This item appears only in regions where consent is required.',
        ],
      },
      {
        heading: 'Reference links',
        paragraphs: [
          'Tapping a reference link opens it in another app, such as your browser. How information is handled there depends on the policies of that site or app.',
        ],
      },
      {
        heading: 'Camera and photos',
        paragraphs: [
          'The camera is used only when you take a photo of a dish. The app asks for your permission the first time.',
          'From your saved photos, the app receives only the ones you choose in the iPhone photo picker. Your original photos are not changed.',
          'Photos you take and photos you choose are both saved inside the app at a limited size. The app does not read location data attached to a photo, and does not keep it in the copy saved in the app. Photos you take are not automatically added to your iPhone photo library.',
          'From version 1.1.0, the app reads the date and time a chosen photo was taken and uses it as the date of the record. If you pick a day in the calendar to add a record, the day you picked is used as the date.',
          'From version 1.1.0, to avoid importing the same photo twice, the app stores the iPhone photo library identifier of each chosen photo on your device, together with the record. It is never sent anywhere and is not included in the exported ZIP file. Deleting the record also deletes the identifier.',
          'The app does not use location services such as GPS, notifications, the microphone, or contacts.',
        ],
      },
      {
        heading: 'Sharing and exporting',
        paragraphs: ['Sharing and exporting happen only when you choose to do so. You also choose where to send the data.'],
        items: [
          'Sharing a dish: Creates one image with the dish name, the number of times you cooked it, a photo, and other details. From version 1.0.3, it also includes your latest rating and tips.',
          'Sharing a monthly summary (from version 1.1.0): Creates one image for the month with the month and year, the number of days you cooked and dishes you made, the name and count of your most-cooked dish, and up to 9 photos.',
          'Exporting data: In the app, Settings > Export data creates a ZIP file with your cooking records and photos. From version 1.0.3, it also includes recipe ingredients, steps, reference links, and images.',
        ],
        note: 'From version 1.0.3, the ZIP file created for an export is deleted from the app about 10 minutes after you close the export screen, or the next time the app is restarted. In version 1.0.2, copies such as the ZIP file may remain in temporary storage used by the app.',
      },
      {
        heading: 'Deleting your records',
        items: [
          'Deleting a record also deletes its photos, notes, ratings, and tips. The dish name and recipe remain.',
          'From version 1.0.3, you can delete a dish that has no records, together with its recipe and images.',
        ],
        note: 'There is no feature to delete all records at once. Deleting the app from your device erases all photos, records, and settings on the device. From version 1.1.0, it also stops the collection of information for ads. Not even the developer can restore deleted records. Please export any records you need first. Exported files cannot be imported back into the app.',
      },
      {
        heading: 'Information that remains after you delete the app',
        items: [
          'Images you shared, and exported files you saved or sent',
          'Photos and records included in a device backup',
          'Information collected by Google for ads (from version 1.1.0). To learn how long Google keeps it and how to delete it, see the Google Privacy Policy.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: ['This app is not directed to children under 13.'],
      },
    ],
  },
}
