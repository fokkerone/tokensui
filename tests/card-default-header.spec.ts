import { test, expect } from '@playwright/test'

test('default card example spreads title and action across the full header', async ({ page }) => {
  await page.goto('/themeroller')
  await page.evaluate(() => {
    localStorage.clear()
    sessionStorage.clear()
  })
  await page.reload()

  const card = page.getByRole('region', { name: 'card preview' })
  const header = card.locator('[data-slot="card-header"]').first()
  const title = header.locator('[data-slot="card-title"]')
  const action = header.getByRole('button')
  await expect(action).toBeVisible()

  const h = (await header.boundingBox())!
  const t = (await title.boundingBox())!
  const a = (await action.boundingBox())!
  const padRight = await header.evaluate((el) => parseFloat(getComputedStyle(el).paddingRight))

  // title sits at the left, the action button at the right edge of the header content box
  expect(t.x - h.x).toBeLessThan(padRight + 2)
  expect(Math.abs(h.x + h.width - padRight - (a.x + a.width))).toBeLessThan(2)
})
