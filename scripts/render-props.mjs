// 「ほかのアプリ」のカードから飛び出す小物を、3D から透明な画像に書き出す。
import { writeFileSync } from 'node:fs'
import { dev } from 'astro'
import { chromium } from 'playwright-core'

const SIZE = 640
const PORT = 4331

const server = await dev({ logLevel: 'error', server: { port: PORT } })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.route('**/blank', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html>' }))
  await page.goto(`http://localhost:${server.address.port}/blank`)
  const images = await page.evaluate(async (size) => {
    const { renderPropImages } = await import('/src/scripts/three/prop-images.ts')
    return renderPropImages(size)
  }, SIZE)
  for (const [id, dataUrl] of Object.entries(images)) {
    writeFileSync(`src/assets/apps/${id}-prop.png`, Buffer.from(dataUrl.split(',')[1], 'base64'))
    console.log(`${id}-prop.png`)
  }
} finally {
  await browser.close()
  await server.stop()
}
