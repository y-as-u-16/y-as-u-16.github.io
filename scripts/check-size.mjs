import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const KIB = 1024
// 上限の根拠: https://infrequently.org の 2026 年版。JS の多いサイトを 3 秒で開くための目安。
const MAX_TOTAL = 1.2 * KIB * KIB
const MAX_SCRIPT = 0.62 * KIB * KIB
const OUTPUT = 'dist'
// 検索や SNS のためのファイルで、ページを開いた人の端末には届かない。
const NOT_LOADED = new Set(['og.png', 'app-ads.txt'])
// サポートとポリシーの URL は App Store に登録するので、消えると審査や利用者の問い合わせに響く。
const JAPANESE_PAGES = ['index.html', 'support/index.html', 'privacy/subslife/index.html', 'privacy/basematch/index.html', 'privacy/cookory/index.html', 'privacy/liftra/index.html', 'privacy/asobento/index.html', 'apps/basematch/index.html', 'apps/liftra/index.html', 'apps/cookory/index.html', 'apps/subslife/index.html', 'apps/asobento/index.html']
const ENGLISH_PAGES = ['privacy/subslife/en/index.html', 'privacy/basematch/en/index.html', 'privacy/cookory/en/index.html', 'privacy/liftra/en/index.html', 'privacy/asobento/en/index.html']
const REQUIRED_PAGES = [...JAPANESE_PAGES, ...ENGLISH_PAGES]
const COMPRESSIBLE = /\.(html|css|js|svg)$/

if (!existsSync(OUTPUT)) {
  console.error('dist がありません。先に npm run build を実行してください')
  process.exit(1)
}

const files = readdirSync(OUTPUT, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && !NOT_LOADED.has(entry.name))
  .map(({ name, parentPath }) => {
    const content = readFileSync(join(parentPath, name))
    return { name, size: COMPRESSIBLE.test(name) ? gzipSync(content).length : content.length }
  })
const missingPages = REQUIRED_PAGES.filter((page) => !existsSync(join(OUTPUT, page)))
// Google Fonts に届かなくても astro build は成功し、書体の無いサイトができてしまう。
const missingTypes = ['.js', '.woff2'].filter((extension) => !files.some(({ name }) => name.endsWith(extension)))
const missing = [...missingPages, ...missingTypes]
if (missing.length > 0) {
  console.error(`必要なファイルが dist にありません: ${missing.join(', ')}`)
  process.exit(1)
}

const hasLanguage = (language) => (page) => readFileSync(join(OUTPUT, page), 'utf8').includes(`<html lang="${language}"`)
const wrongLanguage = [...JAPANESE_PAGES.filter((page) => !hasLanguage('ja')(page)), ...ENGLISH_PAGES.filter((page) => !hasLanguage('en')(page))]
if (wrongLanguage.length > 0) {
  console.error(`html の lang が違います: ${wrongLanguage.join(', ')}`)
  process.exit(1)
}

const sum = (list) => list.reduce((total, { size }) => total + size, 0)
const results = [
  { label: '全体', size: sum(files), max: MAX_TOTAL },
  { label: 'JS', size: sum(files.filter(({ name }) => name.endsWith('.js'))), max: MAX_SCRIPT },
]

for (const { label, size, max } of results) {
  console.log(`${size <= max ? 'OK' : 'NG'} ${label}: ${Math.round(size / KIB)} KiB / 上限 ${Math.round(max / KIB)} KiB`)
}
if (results.some(({ size, max }) => size > max)) process.exit(1)
