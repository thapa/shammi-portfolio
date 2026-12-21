// Capture live screenshots of a client site for its case study.
// Usage: node doc/capture-client.mjs <slug> <url> [innerPath]
// Saves raw desktop home, desktop inner page and mobile home to doc/output/captures/<slug>/ (ignored).
// Then run doc/frame-shots.mjs to build the framed case-study images.
import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import { settle } from './settle.mjs'

const [slug, url, innerPath] = process.argv.slice(2)
const dir = `doc/output/captures/${slug}`
await fs.mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })

try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await desktop.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await settle(desktop)
  await desktop.screenshot({ path: `${dir}/desktop.jpg`, type: 'jpeg', quality: 84 })
  const inner = innerPath ?? (await desktop.locator('a[href*="/products/"]').first().getAttribute('href').catch(() => null))
  if (inner) {
    await desktop.goto(new URL(inner, url).href, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await settle(desktop)
    await desktop.screenshot({ path: `${dir}/inner.jpg`, type: 'jpeg', quality: 84 })
  }
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await mobile.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await settle(mobile)
  await mobile.screenshot({ path: `${dir}/mobile.jpg`, type: 'jpeg', quality: 84 })
  console.log('inner page:', inner ?? 'none')
} finally {
  await browser.close()
}
