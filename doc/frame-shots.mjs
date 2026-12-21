// Frame raw captures on the project's brand colour, in the spirit of Pimfolio's case-study mockups.
// Since 2026-12-21 the full case studies draw their desktop shots in CSS (src/components/Cover.astro) and phones in
// src/components/Phones.astro, so only cover.jpg is still used, as the page's social share image.
// Usage: node doc/frame-shots.mjs <slug>
// Reads doc/output/captures/<slug>/{desktop,inner,mobile}.jpg, the project's logo card and its `brand` colour
// from src/data/projects.json. Writes cover.jpg, inner.jpg, mobile.jpg and logo.jpg to public/images/projects/<slug>/.
import sharp from 'sharp'
import fs from 'node:fs/promises'

const slug = process.argv[2]
const projects = JSON.parse(await fs.readFile('src/data/projects.json', 'utf8'))
const p = projects.find((x) => x.slug === slug)
if (!p?.brand) throw new Error(`No brand colour for ${slug}`)
const src = `doc/output/captures/${slug}`
const out = `public/images/projects/${slug}`
await fs.mkdir(out, { recursive: true })
const W = 2000, H = 1360

const backdrop = (color) =>
  sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><radialGradient id="g" cx="25%" cy="15%" r="95%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="${color}"/><rect width="100%" height="100%" fill="url(#g)"/></svg>`)).png().toBuffer()

const rounded = async (input, w, h, r) =>
  sharp(input).resize(w, h).composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`), blend: 'dest-in' }]).png().toBuffer()

const shadow = (w, h, r, blur = 40, opacity = 0.35) =>
  sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w + blur * 4}" height="${h + blur * 4}"><rect x="${blur * 2}" y="${blur * 2}" width="${w}" height="${h}" rx="${r}" fill="#000" fill-opacity="${opacity}"/></svg>`)).blur(blur).png().toBuffer()

async function browser(file, name) {
  const w = 1640, bar = 52, shot = Math.round((w / 1440) * 900), h = bar + shot, r = 24
  const left = (W - w) / 2, top = Math.round((H - h) / 2) + 10
  const chrome = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="${w}" height="${h}" fill="#f4f2f0"/>
    ${[28, 54, 80].map((x, i) => `<circle cx="${x}" cy="26" r="7.5" fill="${['#ff6159', '#ffbd2e', '#28c941'][i]}"/>`).join('')}
    <rect x="${w / 2 - 260}" y="13" width="520" height="26" rx="13" fill="#e6e2de"/></svg>`)
  const frame = await sharp(chrome).composite([{ input: await sharp(file).resize(w, shot).toBuffer(), left: 0, top: bar }]).png().toBuffer()
  await sharp(await backdrop(p.brand))
    .composite([
      { input: await shadow(w, h, r), left: left - 80, top: top - 80 + 24 },
      { input: await rounded(frame, w, h, r), left, top },
    ])
    .jpeg({ quality: 84 }).toFile(`${out}/${name}.jpg`)
}

async function phone(file) {
  const sh = 1120, sw = Math.round((sh / 1688) * 780), bezel = 18, w = sw + bezel * 2, h = sh + bezel * 2
  const left = Math.round((W - w) / 2), top = Math.round((H - h) / 2)
  const body = await sharp({ create: { width: w, height: h, channels: 4, background: '#17151f' } })
    .composite([{ input: await rounded(file, sw, sh, 46), left: bezel, top: bezel }]).png().toBuffer()
  await sharp(await backdrop(p.brand))
    .composite([
      { input: await shadow(w, h, 64), left: left - 80, top: top - 80 + 24 },
      { input: await rounded(body, w, h, 64), left, top },
    ])
    .jpeg({ quality: 84 }).toFile(`${out}/mobile.jpg`)
}

await browser(`${src}/desktop.jpg`, 'cover')
await browser(`${src}/inner.jpg`, 'inner')
await phone(`${src}/mobile.jpg`)
// Logo card: fit it to the height and stretch its edge pixels sideways so the mark keeps its margins.
const card = sharp(await fs.readFile((await fs.readdir('public/images/projects')).map((f) => `public/images/projects/${f}`).find((f) => f.startsWith(`public/images/projects/${slug}.`))))
const fitted = await card.resize({ height: H }).toBuffer({ resolveWithObject: true })
const side = Math.max(0, (W - fitted.info.width) / 2)
await sharp(fitted.data)
  .extend({ left: Math.floor(side), right: Math.ceil(side), extendWith: 'copy' })
  .jpeg({ quality: 86 }).toFile(`${out}/logo.jpg`)
console.log('framed', slug)
