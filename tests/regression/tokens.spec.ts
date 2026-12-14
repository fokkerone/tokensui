import { test, type Page } from '@playwright/test'
import { mkdirSync, readdirSync, writeFileSync, existsSync } from 'fs'

/**
 * Token regression harness.
 *
 *   PHASE=before pnpm regression:capture   → .regression/data/before/*.json
 *   PHASE=after  pnpm regression:capture   → .regression/data/after/*.json
 *   node scripts/regression-diff.mjs before after
 *
 * Captures the computed style of every [data-slot] element on every component
 * docs page in light, dark and the orange theme, plus forced :hover,
 * :focus-visible and :active on the first instance of each slot.
 */

const phase = process.env.PHASE ?? 'current'
const only = process.env.PAGES?.split(',')
const DOCS = 'content/docs/(components)'

const pages = readdirSync(DOCS)
  .filter((d) => existsSync(`${DOCS}/${d}/index.mdx`))
  .filter((d) => !only || only.includes(d))
  .sort()

const PROPS = [
  'display', 'width', 'height', 'min-width', 'min-height', 'max-width',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'gap', 'row-gap', 'column-gap',
  'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
  'border-top-left-radius', 'border-top-right-radius', 'border-bottom-left-radius', 'border-bottom-right-radius',
  'background-color', 'background-image', 'color', 'opacity',
  'font-size', 'font-weight', 'line-height', 'letter-spacing', 'font-family', 'text-transform',
  'box-shadow', 'outline-color', 'outline-width', 'outline-style', 'outline-offset',
  'transform-origin',
]
const STATE_PROPS = ['background-color', 'color', 'border-top-color', 'box-shadow', 'outline-color', 'outline-width', 'opacity', 'text-decoration-line']

const CAPTURES = [
  { key: 'light', dark: false, theme: null },
  { key: 'dark', dark: true, theme: null },
  { key: 'orange', dark: false, theme: 'orange' },
] as const

async function settle(page: Page) {
  await page.addStyleTag({
    content:
      '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}.crisp-client,#crisp-chatbox,nextjs-portal{display:none!important}',
  })
}

async function snapshot(page: Page, props: string[]) {
  return page.evaluate((props) => {
    const out: Record<string, Record<string, string>> = {}
    const seen: Record<string, number> = {}
    document.querySelectorAll<HTMLElement>('main [data-slot]').forEach((el) => {
      const slot = el.dataset.slot!
      const i = (seen[slot] = (seen[slot] ?? -1) + 1)
      const cs = getComputedStyle(el)
      out[`${slot}#${i}`] = Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]))
    })
    return out
  }, props)
}

for (const slug of pages) {
  test(slug, async ({ page }) => {
    test.setTimeout(120_000)
    await page.goto(`/docs/${slug}`, { waitUntil: 'networkidle' })
    await settle(page)
    await page.waitForTimeout(1500)

    const result: Record<string, unknown> = {}
    for (const c of CAPTURES) {
      await page.evaluate(({ dark, theme }) => {
        const html = document.documentElement
        html.classList.toggle('dark', dark)
        html.style.colorScheme = dark ? 'dark' : 'light'
        if (theme) html.setAttribute('data-theme', theme)
        else html.removeAttribute('data-theme')
      }, c)
      await page.waitForTimeout(250)
      result[c.key] = await snapshot(page, PROPS)
    }

    // Values that change on their own (timers, live demos) are volatile.
    await page.waitForTimeout(700)
    const again = await snapshot(page, PROPS)
    const last = result.orange as Record<string, Record<string, string>>
    result.volatile = Object.entries(again).flatMap(([el, v]) =>
      Object.entries(v).filter(([p, x]) => last[el]?.[p] !== x).map(([p]) => `${el}|${p}`),
    )

    // Forced pseudo states, light/default only, first instance per slot.
    await page.evaluate(() => {
      document.documentElement.classList.remove('dark')
      document.documentElement.removeAttribute('data-theme')
    })
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('DOM.enable')
    await cdp.send('CSS.enable')
    const { root } = await cdp.send('DOM.getDocument', { depth: 0 })
    const slots: string[] = await page.evaluate(() => [
      ...new Set([...document.querySelectorAll<HTMLElement>('main [data-slot]')].map((e) => e.dataset.slot!)),
    ])
    const states: Record<string, Record<string, Record<string, string>>> = {}
    for (const slot of slots) {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `main [data-slot="${slot}"]` })
      if (!nodeId) continue
      for (const st of ['hover', 'focus-visible', 'active'] as const) {
        await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: st === 'focus-visible' ? ['focus', 'focus-visible'] : [st] })
        const v = await page.evaluate(
          ({ slot, props }) => {
            const el = document.querySelector(`main [data-slot="${slot}"]`)!
            const cs = getComputedStyle(el)
            return Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]))
          },
          { slot, props: STATE_PROPS },
        )
        ;(states[`${slot}#0`] ??= {})[st] = v
      }
      await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] })
    }
    result.states = states

    mkdirSync(`.regression/data/${phase}`, { recursive: true })
    writeFileSync(`.regression/data/${phase}/${slug}.json`, JSON.stringify(result))
    mkdirSync(`.regression/shots/${phase}`, { recursive: true })
    await page
      .locator('main')
      .first()
      .screenshot({ path: `.regression/shots/${phase}/${slug}.png`, animations: 'disabled', timeout: 15_000 })
      .catch(() => console.warn(`screenshot skipped: ${slug}`))
  })
}
