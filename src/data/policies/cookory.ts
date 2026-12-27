import type { PrivacyPolicy } from './types'

export const cookory: PrivacyPolicy = {
  appId: 'cookory',
  slug: 'cookory',
  lead: 'iPhone アプリ「Cookory」での、情報の扱いを説明します。バージョン 1.0.2 以降が対象です。1.0.3 と 1.1.0 で変わるところには、版の番号を書いています。',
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
        '広告はありません。利用状況の解析、不具合の自動報告、トラッキングもしていません。アプリが外部と通信することもありません。',
        '参考リンクを押すと、ブラウザなど別のアプリで開きます。開いた先での情報の扱いは、そのサイトやアプリの決まりに従います。',
      ],
    },
    {
      heading: 'カメラと写真',
      paragraphs: [
        'カメラは、料理を撮るときだけ使います。はじめて使うときに、許可を確認します。',
        '保存済みの写真は、iPhone の写真選択画面で選んだものだけを受け取ります。元の写真は変わりません。',
        '撮った写真も選んだ写真も、大きさを抑えてアプリの中に保存します。撮った写真を、iPhone の写真ライブラリに自動で追加することはありません。',
        '1.1.0 からは、選んだ写真に残っている撮影日時を読み、記録の日付に使います。写真の位置情報は読みません。アプリの中に保存する写真に、位置情報は引き継ぎません。',
        '1.1.0 からは、同じ写真を二重に取り込まないために、選んだ写真を見分ける識別子（iPhone の写真ライブラリのもの）を、記録と一緒に端末の中に保存します。外には送らず、書き出しの ZIP ファイルにも入りません。記録を消すと、識別子も消えます。',
        '位置情報、通知、マイク、連絡先は使いません。',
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
      note: 'すべての記録をまとめて消す機能はありません。アプリを端末から削除すると、端末の中の写真、記録、設定がすべて消えます。消した記録は、開発者にも元に戻せません。必要な記録は、先に書き出してください。書き出したファイルを、アプリに読み込んで戻すことはできません。',
    },
    {
      heading: 'アプリを消しても残る情報',
      items: [
        '共有した画像と、書き出して保存や送信をしたファイル',
        '端末のバックアップに含まれた写真と記録',
      ],
    },
  ],
  english: {
    appName: 'Cookory',
    lead: 'This policy explains how information is handled in Cookory, an iPhone app. It covers version 1.0.2 and later. Where something changes in version 1.0.3 or 1.1.0, the version number is noted.',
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
          'There are no ads. The app does not analyze your usage, automatically report problems, or track you. It does not communicate with any outside service.',
          'Tapping a reference link opens it in another app, such as your browser. How information is handled there depends on the policies of that site or app.',
        ],
      },
      {
        heading: 'Camera and photos',
        paragraphs: [
          'The camera is used only when you take a photo of a dish. The app asks for your permission the first time.',
          'From your saved photos, the app receives only the ones you choose in the iPhone photo picker. Your original photos are not changed.',
          'Photos you take and photos you choose are both saved inside the app at a limited size. Photos you take are not automatically added to your iPhone photo library.',
          "From version 1.1.0, the app reads the date and time a chosen photo was taken and uses it as the date of the record. It does not read the photo's location, and location data is not carried over to the copy saved in the app.",
          'From version 1.1.0, to avoid importing the same photo twice, the app stores the iPhone photo library identifier of each chosen photo on your device, together with the record. It is never sent anywhere and is not included in the exported ZIP file. Deleting the record also deletes the identifier.',
          'The app does not use your location, notifications, the microphone, or contacts.',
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
        note: 'There is no feature to delete all records at once. Deleting the app from your device erases all photos, records, and settings on the device. Not even the developer can restore deleted records. Please export any records you need first. Exported files cannot be imported back into the app.',
      },
      {
        heading: 'Information that remains after you delete the app',
        items: [
          'Images you shared, and exported files you saved or sent',
          'Photos and records included in a device backup',
        ],
      },
    ],
  },
}
