// Close the common popups (newsletter, cookie and region prompts) so they don't cover the page.
export async function settle(page) {
  await page.waitForTimeout(4000)
  for (const name of [/decline|reject|rejeitar|necessary only/i, /no,? thanks|close|dismiss|×|✕/i]) {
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

