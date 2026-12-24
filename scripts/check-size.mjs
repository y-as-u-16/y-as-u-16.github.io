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
const required = [/^index\.html$/, /\.js$/, /\.woff2$/]
const missing = required.filter((pattern) => !files.some(({ name }) => pattern.test(name)))
// Google Fonts に届かなくても astro build は成功し、書体の無いサイトができてしまう。
if (missing.length > 0) {
  console.error(`必要なファイルが dist にありません: ${missing.join(', ')}`)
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
