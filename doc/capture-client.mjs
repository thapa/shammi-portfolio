// Capture live screenshots of a client site for its case study.
// Usage: node doc/capture-client.mjs <slug> <url> [innerPath]
// Saves raw desktop home, desktop inner page and mobile home to doc/output/captures/<slug>/ (ignored).
// Then run doc/frame-shots.mjs to build the framed case-study images.
import { chromium } from 'playwright'
import fs from 'node:fs/promises'

const [slug, url, innerPath] = process.argv.slice(2)
const dir = `doc/output/captures/${slug}`
await fs.mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })

// Close the common popups (newsletter, cookie and region prompts) so they don't cover the page.
async function settle(page) {
  await page.waitForTimeout(4000)
  for (const name of [/decline|reject|necessary only/i, /no,? thanks|close|dismiss|×|✕/i]) {
    for (const b of await page.getByRole('button', { name }).all()) {
      if (await b.isVisible().catch(() => false)) await b.click({ timeout: 1000 }).catch(() => {})
    }
  }
  await page.keyboard.press('Escape')
  await page.waitForTimeout(1200)
  // Hide small fixed widgets in the bottom corners (cookie, chat and accessibility buttons).
  await page.addStyleTag({
    content: `#onetrust-consent-sdk,#hs-eu-cookie-confirmation,#ot-sdk-btn-floating,access-widget-ui,#accessibilityWidget,.uwy,#usercentrics-root,.needsclick.kl-teaser,#gorgias-chat-container,#intercom-container,.intercom-lightweight-app,#tidio-chat,#shopify-chat{display:none!important}`,
  })
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('#onetrust-consent-sdk,#hs-eu-cookie-confirmation,#ot-sdk-btn-floating,access-widget-ui,#accessibilityWidget,.uwy,#usercentrics-root,#gorgias-chat-container,#intercom-container,.intercom-lightweight-app,#tidio-chat,#shopify-chat')) el.remove()
    const walk = (root, host) => {
      for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot) walk(el.shadowRoot, host ?? el)
        if (getComputedStyle(el).position !== 'fixed') continue
        const r = el.getBoundingClientRect()
        if (r.width < 220 && r.height < 220 && r.bottom > innerHeight - 260) (host ?? el).style.visibility = 'hidden'
      }
    }
    walk(document.body)
  })
}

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
