import { test, expect } from '@playwright/test'

test('token list shows DTCG type, group and subgroup icons', async ({ page }) => {
  await page.goto('/tokens')
  const table = page.getByRole('table', { name: 'Design tokens' })

  await page.getByLabel('Filter by name or value').fill('card-shadow')
  const row = table.getByRole('row').filter({ hasText: 'card-shadow' }).first()
  await expect(row.getByRole('img', { name: 'Shadow (composite)' })).toBeVisible()
  await expect(row.getByRole('img', { name: 'Group' })).toBeVisible()

  await page.getByLabel('Filter by name or value').fill('font-sans')
  await expect(table.getByRole('img', { name: 'Font family (primitive)' }).first()).toBeVisible()

  await page.getByLabel('Filter by name or value').fill('card-header')
  await expect(table.getByRole('img', { name: 'Subgroup' }).first()).toBeVisible()
})
