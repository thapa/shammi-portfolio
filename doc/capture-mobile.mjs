// Capture phone-sized screens of a client site for the case-study phone gallery.
// Usage: node doc/capture-mobile.mjs <slug> <url> <name>=<path>[@selector] ...
// Example: node doc/capture-mobile.mjs authority-partners https://authoritypartners.com home=/ careers=/careers/ contact=/contact/@form
// Each screen is 390 x 844 CSS pixels at 2x. With @selector, the page scrolls so that element sits near the top.
// Writes public/images/projects/<slug>/phone-<name>.jpg. The page draws the phone frame and background in CSS.
import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import { settle } from './settle.mjs'

const [slug, url, ...screens] = process.argv.slice(2)
const out = `public/images/projects/${slug}`
await fs.mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  for (const screen of screens) {
    const name = screen.slice(0, screen.indexOf('='))
    const rest = screen.slice(name.length + 1)
    const at = rest.indexOf('@')
    const [path, selector] = at < 0 ? [rest] : [rest.slice(0, at), rest.slice(at + 1)]
    await page.goto(new URL(path, url).href, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await settle(page)
    if (selector) {
      await page.locator(selector).first().evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 120))
      await page.waitForTimeout(1500)
    }
    await page.screenshot({ path: `${out}/phone-${name}.jpg`, type: 'jpeg', quality: 82 })
    console.log('saved', `${out}/phone-${name}.jpg`)
  }
} finally {
  await browser.close()
}
