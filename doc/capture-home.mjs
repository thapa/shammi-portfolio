// Section screenshots of the home page. Usage: node doc/capture-home.mjs [baseURL]
import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import { fileURLToPath } from "node:url"

const baseURL = process.argv[2] ?? 'http://127.0.0.1:4345'
const out = new URL('./output/home/', import.meta.url)
await fs.mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
const ids = ['intro', 'work', 'services', 'process', 'about', 'proof', 'faq', 'contact']
try {
  for (const [w, h] of [[1440, 900], [960, 900], [390, 844]]) {
    const page = await browser.newPage({ baseURL, viewport: { width: w, height: h } })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(2000)
    for (const id of ids) {
      await page.evaluate((id) => scrollTo(0, document.getElementById(id).offsetTop), id)
      await page.waitForTimeout(2200)
      await page.screenshot({ path: fileURLToPath(new URL(`${w}-${id}.png`, out)) })
    }
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(1500)
    await page.screenshot({ path: fileURLToPath(new URL(`${w}-footer.png`, out)) })
    await page.close()
  }
} finally {
  await browser.close()
}
console.log('saved to', out.pathname)
