import { test, expect, type Locator } from '@playwright/test'

/** distance between the element's centre and a point of its parent, measured once layout settles */
async function offset(l: Locator, at: { h: 'start' | 'center' | 'end'; v: 'top' | 'middle' | 'bottom' }) {
  const b = (await l.boundingBox())!
  const p = (await l.locator('xpath=..').boundingBox())!
  const x = at.h === 'start' ? p.x : at.h === 'end' ? p.x + p.width : p.x + p.width / 2
  const y = at.v === 'top' ? p.y : at.v === 'bottom' ? p.y + p.height : p.y + p.height / 2
  return Math.max(Math.abs(b.x + b.width / 2 - x), Math.abs(b.y + b.height / 2 - y))
}

const marker = (page: import('@playwright/test').Page, placement: string) =>
  page.locator(`main [data-slot="float"][data-placement="${placement}"]`).filter({ hasText: '3' }).first()

test.beforeEach(async ({ page }) => {
  await page.goto('/docs/float')
  await expect(marker(page, 'top-end')).toBeVisible()
})

test('float centres its child on the chosen corner or edge of the parent', async ({ page }) => {
  for (const placement of ['top-start', 'top-end', 'middle-center', 'bottom-start', 'bottom-end']) {
    const [v, h] = placement.split('-') as ['top' | 'middle' | 'bottom', 'start' | 'center' | 'end']
    await expect.poll(() => offset(marker(page, placement), { h, v }), { message: placement }).toBeLessThan(1.5)
  }
})

test('start and end flip in right-to-left', async ({ page }) => {
  const f = marker(page, 'top-end')
  await f.evaluate((el) => el.parentElement!.setAttribute('dir', 'rtl'))
  await expect.poll(() => offset(f, { h: 'start', v: 'top' })).toBeLessThan(1.5)
})

test('a remove button rendered with asChild keeps its slot and sits on the corner', async ({ page }) => {
  const btn = page.getByRole('button', { name: 'Remove @shadcn' })
  await expect(btn).toHaveAttribute('data-slot', 'button')
  await expect(btn).toHaveAttribute('data-placement', 'top-end')
  await expect.poll(() => offset(btn, { h: 'end', v: 'top' })).toBeLessThan(1.5)
})

test('the --float-offset token pulls the marker inside', async ({ page }) => {
  const f = marker(page, 'top-end')
  await f.evaluate((el) => (el as HTMLElement).style.setProperty('--float-offset', '0%'))
  await expect
    .poll(async () => {
      const b = (await f.boundingBox())!
      const p = (await f.locator('xpath=..').boundingBox())!
      return Math.max(Math.abs(b.x + b.width - (p.x + p.width)), Math.abs(b.y - p.y))
    })
    .toBeLessThan(1.5)
})
