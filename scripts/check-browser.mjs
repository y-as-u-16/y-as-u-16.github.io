import { preview } from 'astro'
import { chromium } from 'playwright-core'

const LIMITS = { drawCalls: 100, largestPaintMs: 2500, layoutShift: 0.1 }
const SECTIONS = ['.hero', '#basematch', '#cookory', '#subslife', '#liftra', '#map', '#photo', 'footer']
const PORT = 4329
// 中くらいの性能のスマホと、遅めの回線を再現する。
const NETWORK = { offline: false, latency: 100, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 }
const CPU_SLOWDOWN = 4

const server = await preview({ server: { port: PORT }, logLevel: 'error' })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
let hasFailed = false

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })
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
  await page.goto(`http://localhost:${server.port}/`)
  await page.waitForSelector('#stage[data-calls]', { timeout: 20000 })
  await page.waitForTimeout(4000)
  const measured = await page.evaluate(() => window.measured)

  const calls = []
  for (const section of SECTIONS) {
    await page.locator(section).evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
    await page.waitForTimeout(1200)
    calls.push(Number(await page.locator('#stage').getAttribute('data-calls')))
  }
  const results = { drawCalls: Math.max(...calls), ...measured }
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
