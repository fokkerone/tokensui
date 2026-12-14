import { test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'fs'

const phase = process.env.PHASE ?? 'current'
const pages = [
  'button', 'badge', 'input', 'card', 'alert', 'avatar', 'accordion',
  'tabs', 'select', 'checkbox', 'switch', 'table', 'dialog', 'progress',
]
const props = [
  'height', 'padding-left', 'padding-top', 'border-top-left-radius',
  'border-top-width', 'border-top-color', 'background-color', 'color',
  'font-size', 'font-weight', 'font-family', 'box-shadow', 'gap',
]

for (const slug of pages) {
  for (const mode of ['light', 'dark'] as const) {
    test(`${slug} ${mode}`, async ({ page }) => {
      await page.goto(`/docs/${slug}`)
      await page.waitForLoadState('networkidle')
      await page.addStyleTag({
        content: '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}',
      })
      await page.evaluate((m) => {
        document.documentElement.classList.toggle('dark', m === 'dark')
        document.documentElement.removeAttribute('data-theme')
        document.querySelectorAll('.crisp-client,#crisp-chatbox').forEach((e) => ((e as HTMLElement).style.display = 'none'))
      }, mode)
      await page.waitForTimeout(800)

      const data = await page.evaluate(({ props }) => {
        const names = new Set<string>()
        for (const sheet of Array.from(document.styleSheets)) {
          let rules: CSSRule[] = []
          try { rules = Array.from(sheet.cssRules) } catch { continue }
          const walk = (rs: CSSRule[]) => rs.forEach((r: any) => {
            if (r.cssRules) walk(Array.from(r.cssRules))
            if (r.style && /^(:root|\.dark|html)/.test(r.selectorText ?? ''))
              for (const n of Array.from(r.style) as string[]) if (n.startsWith('--')) names.add(n)
          })
          walk(rules)
        }
        const cs = getComputedStyle(document.documentElement)
        const vars: Record<string, string> = {}
        names.forEach((n) => (vars[n] = cs.getPropertyValue(n).trim()))
        const slots: Record<string, Record<string, string>> = {}
        document.querySelectorAll('[data-slot]').forEach((el) => {
          const s = (el as HTMLElement).dataset.slot!
          if (slots[s]) return
          const c = getComputedStyle(el)
          slots[s] = Object.fromEntries(props.map((p) => [p, c.getPropertyValue(p)]))
        })
        return { vars, slots }
      }, { props })

      mkdirSync(`.regression/data/${phase}`, { recursive: true })
      writeFileSync(`.regression/data/${phase}/${slug}-${mode}.json`, JSON.stringify(data, null, 1))

      mkdirSync(`.regression/shots/${phase}`, { recursive: true })
      await page.locator('main').first().screenshot({ path: `.regression/shots/${phase}/${slug}-${mode}.png`, animations: 'disabled' })
    })
  }
}
