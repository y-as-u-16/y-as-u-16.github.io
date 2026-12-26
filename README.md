# y-as-u-16.github.io

個人開発のアプリを紹介するサイト。https://y-as-u-16.github.io で公開する。

Astro・TypeScript・three.js・cannon-es で作っている。

## 動かす

Node.js 24 以上が要る。

```bash
npm install
npm run dev
```

## 直すところ

- トップページの文章: `src/data/content.ts`
- サポートの文章: `src/data/documents.ts`
- プライバシーポリシーの文章: `src/data/policies/`（アプリごとに1ファイル。全アプリ共通の項目は `common.ts`）
  - アプリを増やすときは、ファイルを足して `documents.ts` の `privacyPolicies`・`scripts/check-size.mjs` の必要なページ・`tests/documents.test.ts` の URL の一覧に加える。`english` を書くと、英語のページ `/privacy/<slug>/en/` もできる
  - `slug` は App Store に登録する URL になるので、公開後は変えない
  - 日本語を直したら、英語と施行日も直す。`common.ts` を直したら、全アプリの施行日を直す
- Web フォントは上の3つにある文字だけを読み込むので、画面に出す文章は必ずどれかに書く
- アプリの画像: `src/assets/apps/`
- 3D: `src/scripts/three/`

## 検査

| コマンド | 内容 |
|---|---|
| `npm run check` | 型の検査 |
| `npm test` | ユニットテスト |
| `npm run budget` | 通信量の上限（全体 1.2 MiB、JS 0.62 MiB）と、必要なページがあるか。先に `npm run build` を実行する |
| `npm run budget:browser` | 描画回数・表示の速さ・ずれの上限。先に `npm run build` を実行する。Google Chrome が要る |

`main` に入ると、GitHub Actions が検査してから GitHub Pages に公開する。
