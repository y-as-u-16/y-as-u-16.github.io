import type { PrivacyPolicy } from './types'

export const liftra: PrivacyPolicy = {
  appId: 'liftra',
  slug: 'liftra',
  lead: 'iPhone・Apple Watch アプリ「Liftra」での、情報の扱いを説明します。バージョン 1.0.0 以降が対象です。',
  effectiveDate: '2026年12月29日',
  sections: [
    {
      heading: 'アプリに入力した記録',
      paragraphs: [
        '入力した記録は、お使いの iPhone の中に保存します。アプリが記録を開発者や広告の会社に送ることはありません。アカウントの登録もありません。',
      ],
      items: [
        'トレーニング: 名前、日時、種目、重さ、回数、休憩、メモなど',
        'メニュー: 分割法、種目、セット数、目標の重さと回数、休憩の長さ',
        '種目: 自分で作った種目、鍛える部位、メモ',
        '設定: 週の目標、休憩タイマー、外観など',
      ],
      note: 'iCloud などで端末をバックアップしていると、記録がバックアップに含まれることがあります。これは Apple の機能で、開発者は中身を見られません。',
    },
    {
      heading: '広告',
      paragraphs: [
        '無料で提供するため、Google の広告サービス AdMob の広告を表示します。「Liftra 広告オフ」に登録している間は、表示しません。広告の表示、効果の測定、不正の防止、サービスの改善のために、Google が次の情報を集めて使うことがあります。',
      ],
      items: [
        'IP アドレスと、そこから推定したおおまかな位置',
        '端末やアプリを見分けるための識別子（トラッキングを許可した場合は、端末の広告識別子（IDFA）を含みます）',
        '表示した広告や、タップなどの操作',
        'アプリの起動などの操作',
        '動作の速さや不具合の記録',
      ],
      note: 'アプリに入力した記録と、ヘルスケアから読み込んだ情報は、広告のために渡しません。許可や同意の内容によっては、興味に合わせた広告が表示されることがあります。上の情報は、Google の広告の仕組みを通じて、広告を配信する会社に共有されることがあります。',
      links: [
        { label: 'Google が情報を使う方法', href: 'https://policies.google.com/technologies/partner-sites?hl=ja' },
        { label: 'Google のプライバシーポリシー', href: 'https://policies.google.com/privacy?hl=ja' },
      ],
    },
    {
      heading: '広告が始まる時期と、選べること',
      paragraphs: [
        '最初のトレーニングを終えるまで、広告は表示せず、同意やトラッキングの確認もしません。そのあと、必要な地域では同意を、続けてトラッキングの許可を確認してから、広告を始めます。同意しなかった場合、トラッキングの許可は確認しません。',
        'どちらを断っても、アプリのすべての機能を使えます。その場合も、広告が表示されることや、IP アドレスなど一部の情報が使われることがあります。',
        '「Liftra 広告オフ」に登録している間は、広告を表示せず、同意やトラッキングの確認もしません。アプリを開いたときに登録中なら、広告のサービスも始めません。広告が始まったあとに登録した場合、広告はすぐに消えますが、広告のサービスは、アプリを終了するまで動いていることがあります。登録が終わると、広告は元に戻ります。',
      ],
      items: [
        'トラッキングの許可: 確認に答えたあとは、iPhone の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられます。',
        'ヨーロッパなどでの同意: アプリの「設定」→「広告のプライバシー設定」で、あとから変えられます。この項目は、同意の確認が必要な地域でだけ、最初のトレーニングを終えたあとに表示されます。「Liftra 広告オフ」に登録している間は、表示されないことがあります。',
      ],
    },
    {
      heading: '広告オフの購入',
      paragraphs: [
        'アプリ内の広告を消す、月額のサブスクリプション「Liftra 広告オフ」を用意しています。登録しなくても、アプリのすべての機能を使えます。',
      ],
      items: [
        '支払い: Apple が処理します。カード番号などの支払いの情報は、アプリにも開発者にも届きません。',
        'アプリが確かめること: 登録中かどうかを、Apple の仕組みを使って確かめます。確かめた結果を、アプリが開発者や広告の会社に送ることはありません。',
        '端末に保存するもの: 登録中かどうかだけです。次にアプリを開いたとき、すぐに広告を消しておくために使います。',
        '開発者に届くもの: 登録や売上についての Apple からの報告です。国や地域、Apple が付けた購読者の番号などが含まれますが、名前や連絡先は含まれません。',
      ],
      note: '購入の情報を Apple がどう扱うかは、Apple の説明をご覧ください。',
      links: [{ label: 'App Store とプライバシー（Apple）', href: 'https://www.apple.com/legal/privacy/data/ja/app-store/' }],
    },
    {
      heading: 'ヘルスケアとの連携',
      paragraphs: [
        '許可した場合だけ、iPhone の「ヘルスケア」と次の情報をやり取りします。ヘルスケアから読み込んだ情報を、開発者や他の会社に送ることはありません。広告や販売にも使いません。',
      ],
      items: [
        '読み込み: 最新の体重と体脂肪率、測った日を「分析」の画面に表示します。アプリの中には保存しません。',
        '保存: アプリの「設定」→「トレーニングをヘルスケアに保存」をオンにすると、終えたトレーニングを「筋力トレーニング」（屋内）として保存します。開始と終了の時刻、途中で空いた時間、端末の情報（機種など）、二重の保存を防ぐための番号が入ります。種目、重さ、回数は入りません。',
      ],
      note: '保存をオンにしたまま、終えたトレーニングの続きを記録して終えると、先にヘルスケアへ保存した分を、新しい内容に置き換えます。許可は、「ヘルスケア」アプリのプロフィールを開き、「プライバシー」の「アプリ」→「Liftra」で変えられます。',
    },
    {
      heading: 'Siri と Apple Watch',
      items: [
        'Siri: 声の認識は Apple が行い、アプリは種目、重さ、回数などの値だけを受け取ります。種目を見分けたり返事を読み上げたりするために、種目の名前（自分で作った種目も含みます）と、トレーニングの進み具合や前回の記録などの返事を、アプリから Siri に渡します。Siri での情報の扱いは、Apple の決まりに従います。',
        'Apple Watch: いまのトレーニングの種目、重さ、回数、休憩、前回の記録などを、Apple の仕組みを使って iPhone とやり取りします。iPhone に届いていない操作は、届くまで Apple Watch の中に残ります。',
      ],
      links: [{ label: 'Siri、音声入力とプライバシー（Apple）', href: 'https://www.apple.com/legal/privacy/data/ja/ask-siri-dictation/' }],
    },
    {
      heading: '通知、写真などの許可',
      items: [
        '通知: 休憩の終わりを知らせるために使います。休憩タイマーをオンにした場合だけ、許可を確認します。',
        '写真: 共有の画面で「画像を保存」を選んだときだけ、画像を追加する許可を確認します。保存済みの写真は読み取りません。',
      ],
      note: '休憩の通知と、ロック画面、Dynamic Island、Apple Watch に出る休憩の表示には、トレーニングの名前、次の種目、重さ、回数などが出ます。端末の位置情報の機能（GPS など）、カメラ、マイク、連絡先は使いません。',
    },
    {
      heading: '共有とコピー',
      paragraphs: ['共有とコピーは、自分で操作したときだけ行われます。送り先や貼り付ける先も自分で選びます。'],
      items: [
        'トレーニングの画像: 日付、トレーニングの名前、種目、重さ、回数、かかった時間などが入ります。',
        'メニューのコピー: メニューや分割法の内容を、文章にしてコピーします。',
      ],
    },
    {
      heading: '記録の消し方',
      items: [
        'トレーニングは、履歴から1件ずつ消せます。ヘルスケアに保存した分は、ヘルスケアに残ります。',
        '自分で作った種目を消すと一覧から消えますが、名前、メモ、その種目を使った過去の記録は、アプリの中に残ります。',
      ],
      note: 'すべての記録をまとめて消す機能はありません。アプリを端末から削除すると、端末の中の記録と設定がすべて消え、広告のための情報の収集も止まります。消した記録は、開発者にも元に戻せません。',
    },
    {
      heading: 'アプリを消しても残る情報',
      items: [
        'ヘルスケアに保存したトレーニング。「ヘルスケア」アプリで消せます。',
        '写真に保存した画像と、共有やコピーで渡した内容',
        '端末のバックアップに含まれた記録は、バックアップを消すまで残ることがあります。',
        'Google が集めた情報。保存期間と消し方は、Google のプライバシーポリシーをご覧ください。',
        '「Liftra 広告オフ」の登録と、Apple にある購入の記録。アプリを消しても解約にはなりません。解約は、iPhone の「設定」→自分の名前→「サブスクリプション」からできます。',
      ],
    },
    {
      heading: 'お子さまの利用',
      paragraphs: ['このアプリは、13歳未満のお子さまを対象にしていません。'],
    },
  ],
  english: {
    appName: 'Liftra',
    lead: 'This policy explains how information is handled in Liftra, an app for iPhone and Apple Watch. It covers version 1.0.0 and later.',
    effectiveDate: 'December 29, 2026',
    sections: [
      {
        heading: 'Records you enter in the app',
        paragraphs: [
          'The records you enter are stored on your iPhone. The app never sends them to the developer or to advertising companies. There is no account to create.',
        ],
        items: [
          'Workouts: names, dates and times, exercises, weights, reps, rest, notes, and similar details',
          'Menus: splits, exercises, number of sets, target weights and reps, and rest lengths',
          'Exercises: exercises you create, muscles worked, and notes',
          'Settings: weekly goal, rest timer, appearance, and similar settings',
        ],
        note: 'If you back up your device with iCloud or another method, your records may be included in the backup. This is an Apple feature, and the developer cannot see the contents.',
      },
      {
        heading: 'Ads',
        paragraphs: [
          'To keep the app free, it shows ads from AdMob, an advertising service by Google. It does not show them while you are subscribed to Liftra Ad-Free. Google may collect and use the following information to show ads, measure their performance, prevent fraud, and improve its services.',
        ],
        items: [
          'Your IP address and the approximate location estimated from it',
          'Identifiers for your device or the app (including the advertising identifier (IDFA) if you allow tracking)',
          'Ads you were shown and how you interacted with them, such as taps',
          'Interactions with the app, such as launching it',
          'Performance and diagnostic information',
        ],
        note: 'The records you enter in the app and the information read from Apple Health are never passed on for advertising. Depending on your permission and consent choices, you may see ads based on your interests. The information above may be shared, through Google advertising systems, with companies that deliver ads.',
        links: [
          { label: 'How Google uses information', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
        ],
      },
      {
        heading: 'When ads start and your choices',
        paragraphs: [
          'Until you finish your first workout, the app shows no ads and does not ask for consent or permission to track. After that, it asks for your consent where it is required, followed by permission to track, before ads start. If you do not consent, it does not ask for permission to track.',
          'You can use every feature of the app even if you decline one or both. Ads may still be shown in that case, and some information, such as your IP address, may be used.',
          'While you are subscribed to Liftra Ad-Free, the app shows no ads and does not ask for consent or permission to track. If you are already subscribed when you open the app, it does not start the ad service either. If you subscribe after ads have started, they disappear right away, but the ad service may keep running until you quit the app. Ads return when your subscription ends.',
        ],
        items: [
          'Permission to track: Once you have answered the request, you can change this on your iPhone in Settings > Privacy & Security > Tracking.',
          'Consent in Europe and some other regions: You can change this later in the app under Settings > Ad Privacy Settings. This item appears only in regions where consent is required, after you finish your first workout. It may not appear while you are subscribed to Liftra Ad-Free.',
        ],
      },
      {
        heading: 'Ad-free subscription',
        paragraphs: [
          'Liftra Ad-Free is a monthly subscription that removes the ads in the app. You can use every feature of the app without subscribing.',
        ],
        items: [
          'Payment: Apple processes your payment. Payment details such as your card number never reach the app or the developer.',
          'What the app checks: The app uses Apple technology to check whether you are subscribed. It never sends the result to the developer or to advertising companies.',
          'What is stored on your device: only whether you are subscribed. This keeps ads off right away the next time you open the app.',
          'What the developer receives: reports from Apple about subscriptions and sales. They include details such as the country or region and a subscriber number assigned by Apple, but not your name or contact details.',
        ],
        note: 'To learn how Apple handles purchase information, see the explanation from Apple.',
        links: [{ label: 'App Store & Privacy (Apple)', href: 'https://www.apple.com/legal/privacy/data/en/app-store/' }],
      },
      {
        heading: 'Apple Health',
        paragraphs: [
          'Only if you allow it, the app exchanges the following information with Apple Health on your iPhone. Information read from Apple Health is never sent to the developer or to any other company. It is never used for advertising or sold.',
        ],
        items: [
          'Reading: The app shows your latest body weight and body fat percentage, and the dates they were measured, on the Analytics screen. It does not store them in the app.',
          'Saving: If you turn on Settings > Save Workouts to Apple Health in the app, each finished workout is saved as Strength Training (indoor). The entry includes the start and end times, any gap in between, device information such as the model, and an ID that prevents saving it twice. It does not include exercises, weights, or reps.',
        ],
        note: 'If you continue a finished workout and finish it again while saving is on, the entry saved earlier to Apple Health is replaced with the updated one. To change access, open your profile in the Health app, tap Apps under Privacy, then select Liftra.',
      },
      {
        heading: 'Siri and Apple Watch',
        items: [
          'Siri: Apple handles speech recognition, and the app receives only values such as the exercise, weight, and reps. So that Siri can recognize exercises and read out replies, the app gives Siri exercise names (including exercises you create) and replies such as your workout progress and previous records. How Siri handles information depends on the policies of Apple.',
          'Apple Watch: Details of your current workout, such as exercises, weights, reps, rest, and previous records, are exchanged with your iPhone using Apple technology. Actions that have not reached your iPhone stay on your Apple Watch until they do.',
        ],
        links: [{ label: 'Siri, Dictation & Privacy (Apple)', href: 'https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/' }],
      },
      {
        heading: 'Notifications, photos, and other permissions',
        items: [
          'Notifications: Used to tell you when your rest is over. The app asks for permission only if you turn on the rest timer.',
          'Photos: The app asks for permission to add an image only when you choose Save Image in the share sheet. It does not read your saved photos.',
        ],
        note: 'Rest notifications and the rest timer shown on the Lock Screen, in the Dynamic Island, and on Apple Watch include details such as the workout name and your next exercise, weight, and reps. The app does not use location services such as GPS, the camera, the microphone, or contacts.',
      },
      {
        heading: 'Sharing and copying',
        paragraphs: ['Sharing and copying happen only when you choose to do so. You also choose where to send or paste the content.'],
        items: [
          'Workout image: Includes the date, workout name, exercises, weights, reps, duration, and similar details.',
          'Copying menus: Copies the contents of a menu or split as text.',
        ],
      },
      {
        heading: 'Deleting your records',
        items: [
          'You can delete workouts one at a time from your history. Entries saved to Apple Health remain there.',
          'Deleting an exercise you created removes it from the list, but its name, its notes, and past records that use it remain in the app.',
        ],
        note: 'There is no feature to delete all records at once. Deleting the app from your device erases all records and settings on the device and stops the collection of information for ads. Not even the developer can restore deleted records.',
      },
      {
        heading: 'Information that remains after you delete the app',
        items: [
          'Workouts saved to Apple Health. You can delete them in the Health app.',
          'Images saved to Photos, and anything you shared or copied',
          'Records included in a device backup may remain until you delete the backup.',
          'Information collected by Google. To learn how long Google keeps it and how to delete it, see the Google Privacy Policy.',
          'Your Liftra Ad-Free subscription and the purchase records held by Apple. Deleting the app does not cancel your subscription. To cancel, open the Settings app on your iPhone, tap your name, then Subscriptions.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: ['This app is not directed to children under 13.'],
      },
    ],
  },
}
