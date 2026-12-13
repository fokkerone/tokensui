import { test, expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const FIXTURE = path.join(__dirname, 'fixtures/stripe-inspired.json')
const fixture = JSON.parse(readFileSync(FIXTURE, 'utf8'))
const THEME_NAME = fixture.$description as string

const cssVar = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name)

test.describe('themeroller theme JSON import', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/themeroller')
    await page.evaluate(() => {
      localStorage.clear()
      sessionStorage.clear()
    })
    await page.reload()
    await expect(page.getByRole('button', { name: 'Import theme JSON' })).toBeVisible()
  })

  test('imports the file as a new active theme and applies its tokens', async ({ page }) => {
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles(FIXTURE)

    // theme picker shows the imported theme
    await expect(page.getByRole('button', { name: 'Switch theme' })).toContainText(THEME_NAME.slice(0, 10))

    // state persisted
    const state = await page.evaluate(() => JSON.parse(localStorage.getItem('toui:themeroller:v1') ?? 'null'))
    const theme = state.themes[state.activeThemeId]
    expect(theme.name).toBe(THEME_NAME)
    expect(theme.vars.primary).toEqual({ light: '#533AFD', dark: '#7A73FF' })
    expect(theme.vars.radius).toEqual({ light: '0.375rem' })
    expect(theme.comps.button['button-radius']).toEqual({ light: '4px' })
    expect(theme.comps.card['card-shadow'].light).toContain('rgba(50, 50, 93, 0.25)')

    // CSS applied (light)
    await expect.poll(() => cssVar(page, '--primary')).toBe('#533AFD')
    expect(await cssVar(page, '--border')).toBe('#E5EDF5')
    expect(await cssVar(page, '--button-radius')).toBe('4px')

    // dark mode values
    await page.evaluate(() => document.documentElement.classList.add('dark'))
    await expect.poll(() => cssVar(page, '--primary')).toBe('#7A73FF')
    expect(await cssVar(page, '--background')).toBe('#0A1628')
  })

  test('components on the canvas pick up the imported theme', async ({ page }) => {
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles(FIXTURE)

    const button = page.getByRole('region', { name: 'button preview' }).getByRole('button').first()
    await expect(button).toBeVisible()
    await expect(button).toHaveCSS('border-top-left-radius', '4px')

    const input = page.getByRole('region', { name: 'input preview' }).getByRole('textbox').first()
    await expect(input).toHaveCSS('border-top-left-radius', '4px')
  })

  test('a theme font-sans override reaches the canvas components', async ({ page }) => {
    const theme = { $description: 'Font test', 'font-sans': { $type: 'fontFamily', $value: 'var(--font-serif)' } }
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles({ name: 'font.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(theme)) })

    const button = page.getByRole('region', { name: 'button preview' }).getByRole('button').first()
    await expect.poll(() => button.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/DM Serif/i)
  })

  test('rejects a broken file with an alert and creates no theme', async ({ page }) => {
    const before = await page.evaluate(() => localStorage.getItem('toui:themeroller:v1'))
    const dialog = page.waitForEvent('dialog')
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles({ name: 'broken.json', mimeType: 'application/json', buffer: Buffer.from('{ not json') })

    const d = await dialog
    expect(d.message()).toBe('Could not read theme JSON.')
    await d.dismiss()

    const after = await page.evaluate(() => localStorage.getItem('toui:themeroller:v1'))
    expect(after).toBe(before)
    await expect(page.getByRole('button', { name: 'Switch theme' })).not.toContainText(THEME_NAME.slice(0, 10))
  })

  test('export round-trips the imported values', async ({ page }) => {
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles(FIXTURE)
    await expect(page.getByRole('button', { name: 'Switch theme' })).toContainText(THEME_NAME.slice(0, 10))

    const download = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Export theme JSON' }).click()
    const file = await (await download).path()
    const exported = JSON.parse(readFileSync(file!, 'utf8'))

    const flat = (node: Record<string, unknown>, p: string[] = [], out: Record<string, unknown> = {}) => {
      for (const [k, v] of Object.entries(node)) {
        if (k.startsWith('$') || !v || typeof v !== 'object') continue
        const o = v as Record<string, unknown>
        if ('$value' in o) out[[...p, k].join('-')] = [o.$value, (o.$extensions as { mode?: { dark?: string } } | undefined)?.mode?.dark]
        else flat(o, [...p, k], out)
      }
      return out
    }
    expect(exported.$description).toBe(THEME_NAME)
    expect(flat(exported)).toEqual(flat(fixture))
  })
})
