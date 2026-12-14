import { test, expect } from '@playwright/test'
import path from 'node:path'

const FIXTURE = path.join(__dirname, 'fixtures/stripe-inspired.json')

test.describe('themeroller theme dropdown delete', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/themeroller')
    await page.evaluate(() => {
      localStorage.clear()
      sessionStorage.clear()
    })
    await page.reload()
    const chooser = page.waitForEvent('filechooser')
    await page.getByRole('button', { name: 'Import theme JSON' }).click()
    await (await chooser).setFiles(FIXTURE)
    await expect(page.getByRole('button', { name: 'Switch theme' })).toContainText('Stripe')
  })

  test('deletes a theme from the dropdown after confirming', async ({ page }) => {
    await page.getByRole('button', { name: 'Switch theme' }).click()
    const listbox = page.getByRole('listbox')
    await expect(listbox.getByRole('option', { name: /Stripe/ })).toBeVisible()

    page.once('dialog', (d) => d.accept())
    await listbox.getByRole('button', { name: /Delete theme "Stripe/ }).click()

    // dropdown stays open, theme is gone, active falls back to the default theme
    await expect(listbox.getByRole('option', { name: /Stripe/ })).toHaveCount(0)
    await expect(listbox.getByRole('option', { name: /Default \(shadcn\)/ })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Switch theme' })).toContainText('Default (shadcn)')
  })

  test('keeps the theme when the confirm dialog is cancelled', async ({ page }) => {
    await page.getByRole('button', { name: 'Switch theme' }).click()
    const listbox = page.getByRole('listbox')
    page.once('dialog', (d) => d.dismiss())
    await listbox.getByRole('button', { name: /Delete theme "Stripe/ }).click()
    await expect(listbox.getByRole('option', { name: /Stripe/ })).toBeVisible()
  })

  test('the default theme cannot be deleted', async ({ page }) => {
    await page.getByRole('button', { name: 'Switch theme' }).click()
    await expect(page.getByRole('listbox').getByRole('button', { name: /Delete theme "Default/ })).toHaveCount(0)
  })
})
