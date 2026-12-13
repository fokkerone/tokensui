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

  // measure until the token styles have settled (they load after hydration)
  const gaps = async () => {
    const h = (await header.boundingBox())!
    const t = (await title.boundingBox())!
    const a = (await action.boundingBox())!
    const padRight = await header.evaluate((el) => parseFloat(getComputedStyle(el).paddingRight))
    return { titleInset: t.x - h.x - padRight, actionGap: Math.round(Math.abs(h.x + h.width - padRight - (a.x + a.width))) }
  }

  // title sits at the left, the action button at the right edge of the header content box
  await expect.poll(async () => (await gaps()).actionGap).toBeLessThan(2)
  expect((await gaps()).titleInset).toBeLessThan(2)
})
