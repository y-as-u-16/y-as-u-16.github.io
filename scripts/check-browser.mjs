import { preview } from 'astro'
import { chromium } from 'playwright-core'

const LIMITS = { drawCalls: 100, largestPaintMs: 2500, layoutShift: 0.1, scrollSlipPx: 1 }
const SCROLL_STEP = 60
const PORT = 4329
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
// 中くらいの性能のスマホと、遅めの回線を再現する。
const NETWORK = { offline: false, latency: 100, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 }
const CPU_SLOWDOWN = 4

async function measureLoading(browser, url) {
  const page = await browser.newPage(PHONE)
  const devtools = await page.context().newCDPSession(page)
  await devtools.send('Network.enable')
  await devtools.send('Network.emulateNetworkConditions', NETWORK)
  await devtools.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN })
  await page.addInitScript(() => {
    window.measured = { largestPaintMs: 0, layoutShift: 0 }
    const observe = (type, onEntry) => new PerformanceObserver((list) => list.getEntries().forEach(onEntry)).observe({ type, buffered: true })
    observe('largest-contentful-paint', (entry) => (window.measured.largestPaintMs = Math.round(entry.startTime)))
    observe('layout-shift', (entry) => (window.measured.layoutShift += entry.value))
  })
  await page.goto(url)
  await page.waitForSelector('#stage[data-calls]', { timeout: 20000 })
  await page.waitForTimeout(4000)
  const measured = await page.evaluate(() => window.measured)
  await page.close()
  if (measured.largestPaintMs === 0) throw new Error('表示の速さを測れませんでした')
  return measured
}

// 画質が下がると影が消えて描画回数も減るので、CPU を遅くしない別のページで、最高画質のまま測る。
async function countDrawCalls(browser, url) {
  const page = await browser.newPage(PHONE)
  await page.goto(url)
  await page.waitForSelector('#stage[data-calls]', { timeout: 20000 })
  const scenes = await page.locator('[data-scene]').evaluateAll((sections) => sections.map(({ id }) => `#${id}`))
  if (scenes.length === 0) throw new Error('3D の場面が見つかりません')
  const counts = []
  for (const section of ['.hero', ...scenes, 'footer']) {
    await page.locator('#stage').evaluate((canvas) => delete canvas.dataset.calls)
    await page.locator(section).evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
    await page.waitForTimeout(1200)
    const { calls, level } = await page.locator('#stage').evaluate((canvas) => ({ ...canvas.dataset }))
    if (!(Number(calls) > 0)) throw new Error(`${section} が描かれていません`)
    if (level !== '0') throw new Error(`${section} で画質が下がりました（段階 ${level}）。ほかの重い処理を止めて、やり直してください`)
    counts.push(Number(calls))
  }
  await page.close()
  return Math.max(...counts)
}

// 描き直す前でも 3D がページと同じだけ動くこと。画面に固定すると、遅れて震えて見える。
async function measureScrollSlip(browser, url) {
  const page = await browser.newPage(PHONE)
  await page.goto(url)
  await page.waitForSelector('#stage[data-calls]', { timeout: 20000 })
  const { slip, home } = await page.evaluate((step) => {
    const topOf = (selector) => document.querySelector(selector).getBoundingClientRect().top
    const before = { stage: topOf('#stage'), hero: topOf('.hero') }
    scrollBy({ top: step, behavior: 'instant' })
    if (topOf('.hero') === before.hero) throw new Error('スクロールできませんでした')
    return { slip: Math.abs(topOf('#stage') - before.stage - (topOf('.hero') - before.hero)), home: before.stage }
  }, SCROLL_STEP)
  // 描き直したあとは画面へ戻ること。戻らないと、3D がページと一緒に流れて消える。
  await page.waitForFunction((top) => Math.abs(document.querySelector('#stage').getBoundingClientRect().top - top) < 1, home, { timeout: 5000 })
  await page.close()
  return slip
}

const server = await preview({ server: { port: PORT }, logLevel: 'error' })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
let hasFailed = false

try {
  const url = `http://localhost:${server.port}/`
  const results = { ...(await measureLoading(browser, url)), drawCalls: await countDrawCalls(browser, url), scrollSlipPx: await measureScrollSlip(browser, url) }
  for (const [name, limit] of Object.entries(LIMITS)) {
    const isOk = results[name] <= limit
    hasFailed ||= !isOk
    console.log(`${isOk ? 'OK' : 'NG'} ${name}: ${results[name]} / 上限 ${limit}`)
  }
} finally {
  await browser.close()
  await server.stop()
}
process.exit(hasFailed ? 1 : 0)
