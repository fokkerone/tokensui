import { test, expect } from '@playwright/test'

test('token list includes Tailwind theme tokens beyond colours', async ({ page }) => {
  await page.goto('/tokens')
  const table = page.getByRole('table', { name: 'Design tokens' })
  const filter = page.getByLabel('Filter by name or value')

  for (const [name, type] of [
    ['text-xs', 'Dimension (primitive)'],
    ['shadow-2xl', 'Shadow (composite)'],
    ['ease-in-out', 'Cubic Bézier (primitive)'],
    ['breakpoint-md', 'Dimension (primitive)'],
  ] as const) {
    await filter.fill(name)
    const row = table.getByRole('row').filter({ has: page.getByRole('button', { name: `Edit ${name}`, exact: true }) })
    await expect(row).toBeVisible()
    await expect(row).toContainText('tailwind')
    await expect(row.getByRole('img', { name: type })).toBeVisible()
  }

  // the spacing base unit is there and editable like any other token
  await page.getByRole('radio', { name: /^Base/ }).click()
  await filter.fill('spacing')
  await page.getByRole('button', { name: 'Edit spacing', exact: true }).click()
  await expect(page.getByRole('complementary', { name: 'Token spacing' })).toBeVisible()
})
