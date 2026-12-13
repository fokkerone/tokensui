import { test, expect } from '@playwright/test'

test.describe('token list sidebar editing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tokens')
    await page.evaluate(() => {
      localStorage.clear()
      sessionStorage.clear()
    })
    await page.reload()
    await page.getByLabel('Filter by name or value').fill('card-radius')
  })

  test('clicking a token opens the sidebar and edits go to the active theme', async ({ page }) => {
    await page.getByRole('button', { name: 'Edit card-radius' }).click()
    const sidebar = page.getByRole('complementary', { name: 'Token card-radius' })
    await expect(sidebar.getByRole('heading', { name: 'card-radius' })).toBeVisible()
    await expect(sidebar.getByRole('img', { name: 'Dimension (primitive)' }).first()).toBeVisible()
    await expect(sidebar.getByText('--card-radius', { exact: true })).toBeVisible()

    await sidebar.getByRole('textbox', { name: 'Light' }).fill('4px')
    // same store as the table cell and the themeroller: forks "My theme"
    await expect(page.getByRole('table', { name: 'Design tokens' }).getByRole('textbox', { name: 'card-radius (light)', exact: true })).toHaveValue('4px')
    await expect(page.getByRole('button', { name: 'Switch theme' })).toContainText('My theme')
  })

  test('references navigate to the referenced token', async ({ page }) => {
    await page.getByRole('button', { name: 'Edit card-radius' }).click()
    const sidebar = page.getByRole('complementary', { name: 'Token card-radius' })
    await sidebar.getByRole('button', { name: 'radius-xl' }).click()
    await expect(page.getByRole('complementary', { name: 'Token radius-xl' }).getByRole('heading', { name: 'radius-xl' })).toBeVisible()
    await expect(page.getByRole('complementary', { name: 'Token radius-xl' }).getByRole('button', { name: 'card-radius' })).toBeVisible()
  })

  test('the sidebar closes with the close button and with Escape', async ({ page }) => {
    await page.getByRole('button', { name: 'Edit card-radius' }).click()
    await page.getByRole('button', { name: 'Close token details' }).click()
    await expect(page.getByRole('complementary')).toHaveCount(0)

    await page.getByRole('button', { name: 'Edit card-radius' }).click()
    await page.getByRole('complementary').getByRole('heading', { name: 'card-radius' }).click()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('complementary')).toHaveCount(0)
  })
})
