# y-as-u-16.github.io

個人開発のアプリを紹介するサイト。https://y-as-u-16.github.io で公開する。

Astro・TypeScript・three.js・cannon-es で作っている。

## 動かす

Node.js 24 以上が要る。

```bash
npm install
npm run dev
```

## 構成

| 場所 | 中身 |
|---|---|
| `src/pages/` | ページ。ファイルの場所がそのまま URL になる |
| `src/layouts/` | サポートとプライバシーポリシーの共通の枠 |
| `src/components/` | ページの部品 |
| `src/data/` | 画面に出す文章。`site.ts` は全ページ共通、`apps.ts` はアプリ、`home.ts` はトップページ、`support.ts` はサポート、`documents.ts` はサポートとポリシーの見出しやリンクの文言、`policies/` はポリシー |
| `src/styles/` | `home.css` はトップページ、`document.css` はサポートとポリシー、`tokens.css` は共通の色と余白 |
| `src/scripts/` | トップページの動き。3D は `three/`（全体の進行は `stage.ts`、アプリごとの場面は `scenes.ts`、最初の画面の山は `pile.ts`） |
| `src/assets/apps/` | アプリのアイコンと画面の画像 |
| `public/` | そのまま配るファイル |

画面に出す文章は、必ず `src/data/` に書く。Web フォントは、`homeGlyphs`（`home.ts`）と `documentGlyphs`（`documents.ts`）に渡した文字だけを読み込む。

## アプリを足す

1. `src/data/apps.ts` の `AppId` と `apps` に加える。`storeUrl` を書かないと「近日公開」になる。`contents` を書くと、説明の下に名前が並ぶ
2. `src/assets/apps/` に、アイコン `<id>.jpg` と画面の画像 `<id>-screen.png` を置く。画面の画像は、いまある物と同じ縦横比にする（3D のスマホの画面の比が決まっているため）
3. `src/scripts/three/scenes.ts` の `sceneFactories` に、3D の場面を加える
4. `src/styles/home.css` に、`#<id>` の背景色を加える。背景が暗いときは、同じ行に `color: var(--paper)`、`apps.ts` に `onDark: true` も書く
5. `scripts/check-browser.mjs` の `SECTIONS` に `#<id>` を加える

## プライバシーポリシーを足す

1. `src/data/policies/` にアプリのファイルを作り、`index.ts` の `privacyPolicies` に加える。`english` を書くと、英語のページ `/privacy/<slug>/en/` もできる
2. `scripts/check-size.mjs` の必要なページと、`tests/documents.test.ts` の URL の一覧に加える

- `slug` は App Store に登録する URL になるので、公開後は変えない
- 日本語を直したら、英語と施行日も直す。全アプリ共通の項目（`common.ts`）を直したら、全アプリの施行日を直す

## 検査

| コマンド | 内容 |
|---|---|
| `npm run check` | 型の検査 |
| `npm test` | ユニットテスト |
| `npm run budget` | 通信量の上限（全体 1.2 MiB、JS 0.62 MiB）と、必要なページがあるか。先に `npm run build` を実行する |
| `npm run budget:browser` | 描画回数・表示の速さ・ずれの上限。先に `npm run build` を実行する。Google Chrome が要る |

`main` に入ると、GitHub Actions が検査してから GitHub Pages に公開する。
