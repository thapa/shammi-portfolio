// Run against a local Astro preview with Chrome installed.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { PNG } from 'pngjs'
import fs from 'node:fs/promises'

const baseURL = process.argv[2] ?? 'http://127.0.0.1:4327'
const out = new URL('./output/', import.meta.url)
await fs.mkdir(out, { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const errors = []
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1440, height: 900 },
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400 && r.request().resourceType() !== 'document')
      errors.push(r.url())
  })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2400)
  const capture = async (name) => {
    const data = await page.screenshot()
    await fs.writeFile(new URL(name + '.png', out), data)
    return PNG.sync.read(data)
  }
  const desktop = await capture('desktop')
  assert.match(await page.locator('.bubble .sr-only').textContent(), /I’m Pim/)
  assert.doesNotMatch(await page.locator('body').innerText(), /\b(Curl|Noa|Lisbon|Kind words)\b/)
  assert.deepEqual(
    await page.locator('main > section').evaluateAll((s) => s.map((el) => el.id)),
    ['intro', 'work', 'services', 'process', 'about', 'proof', 'faq', 'contact'],
  )
  assert.equal(await page.locator('#process ol li').count(), 5)
  assert.equal(await page.locator('#process ul li').count(), 3)
  assert.equal(await page.locator('#proof figure').count(), 4)
  assert.equal(await page.locator('#faq details').count(), 7)
  assert.equal(await page.locator('#services details').count(), 6)
  assert.equal(await page.locator('a[href^="https://wa.me/"]').count(), 1)
  assert.equal(await page.locator('script[type="application/ld+json"]').count(), 1)
  assert.equal(await page.locator('[data-scene] canvas').count(), 1)
  assert.ok(await page.locator('[data-scene] canvas').evaluate(el => !!el.getContext('webgl')))
  const count = (image, x1, y1, x2, y2, test) => {
    let pixels = 0
    for (let y = y1; y < y2; y++)
      for (let x = x1; x < x2; x++) {
        const i = (image.width * y + x) * 4
        if (test(image.data[i], image.data[i + 1], image.data[i + 2])) pixels++
      }
    return pixels
  }
  const glow = (r, g, b) => r - g > 65 && r > 185
  const shirt = (r, g, b) => b < 165 && r < 145 && b - r > 10
  const lid = (r, g, b) => b > 200 && r > 180 && r - g > 12 && b - g > 28
  const lavender = (r, g, b) => b - r > 23 && b > 184 && g > 135
  assert.ok(count(desktop, 830, 280, 1130, 530, glow) > 3500, 'Missing Pim’s face')
  assert.ok(count(desktop, 900, 560, 1160, 800, shirt) > 6000, 'Missing Pim’s T-shirt')
  assert.ok(count(desktop, 760, 640, 1080, 800, lid) > 4000, 'Missing Pim’s laptop')
  assert.ok(count(desktop, 920, 770, 1130, 890, lavender) > 1500, 'Missing Pim’s legs')
  const faceX = image => {
    let sum = 0, count = 0
    for (let x = 790; x < 1190; x++) {
      for (let y = 295; y < 510; y++) {
        const i = (image.width * y + x) * 4
        if (glow(image.data[i], image.data[i + 1])) {
          sum += x
          count++
        }
      }
    }
    return sum / count
  }
  await page.mouse.move(20, 280)
  await page.waitForTimeout(950)
  const left = await capture('pointer')
  await page.mouse.move(1430, 280)
  await page.waitForTimeout(1050)
  const right = await capture('pointer-right')
  assert.ok(faceX(right) > faceX(left) + 8, 'Pim did not follow the pointer')
  const work = page.getByRole('link', { name: 'See the work' })
  await work.click()
  await page.waitForFunction(
    () =>
      Math.abs(document.querySelector('#work').getBoundingClientRect().top) < 1,
  )
  await page.waitForFunction(() =>
    document.querySelector('.bubble .sr-only').textContent.includes('Unplugged'),
  )
  await page.evaluate(() => scrollTo({ top: 1280, behavior: 'instant' }))
  await page.waitForTimeout(1400)
  assert.equal((await page.locator('a.project').first().boundingBox()).y, 112)
  const workScene = await capture('work')
  assert.ok(count(workScene, 255, 260, 650, 600, glow) > 3000, 'Pim did not move to the left')
  await page.locator('a.project').first().click()
  await page.waitForURL(
    (url) => url.pathname.replace(/\/$/, '') === '/work/unplugged',
  )
  assert.equal(await page.locator('h1').innerText(), 'Unplugged')
  await page.getByRole('link', { name: 'All projects' }).click()
  await page.waitForURL((url) => url.pathname.replace(/\/$/, '') === '/work')
  assert.equal(await page.locator('a.project').count(), 10)
  await capture('projects')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.waitForTimeout(1700)
  const mobile = await capture('mobile')
  assert.ok(
    count(mobile, 60, 440, 320, 720, glow) > 1500,
    'Pim did not render on mobile',
  )
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.click()
  await page.locator('#menu').waitFor()
  await page.keyboard.press('Escape')
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  await menu.click()
  await page.locator('#menu a').last().click()
  await page.waitForFunction(
    () =>
      Math.abs(document.querySelector('#contact').getBoundingClientRect().top) <
      1,
  )
  assert.equal(
    await page.locator('#contact a').first().getAttribute('href'),
    'mailto:thapa.shammi@gmail.com',
  )
  for (const width of [320, 375, 809, 810, 1199, 1200, 1920]) {
    await page.setViewportSize({ width, height: 850 })
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    )
    assert.equal(await menu.isVisible(), width < 810)
  }
  const missing = await page.goto('/missing-page/')
  assert.equal(missing.status(), 404)
  assert.equal(await page.locator('h1').innerText(), 'This page wandered off')
  assert.deepEqual(errors, [])
  console.log(
    'Passed WebGL, CTA width, anchor scrolling, sticky cards, case study, mobile menu, breakpoints and 404 checks.',
  )
} finally {
  await browser.close()
}
