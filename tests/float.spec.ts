import { test, expect, type Locator } from '@playwright/test'

const centre = async (l: Locator) => {
  const b = (await l.boundingBox())!
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 }
}

test('float centres its child on the chosen corner or edge of the parent', async ({ page }) => {
  await page.goto('/docs/float')
  const floats = page.locator('main [data-slot="float"][data-placement]')
  await expect(floats.first()).toBeVisible()

  // placement example: nine boxes, one float each
  for (const placement of ['top-start', 'top-end', 'middle-center', 'bottom-start', 'bottom-end']) {
    const f = page.locator(`main [data-slot="float"][data-placement="${placement}"]`).filter({ hasText: '3' }).first()
    const parent = f.locator('xpath=..')
    const p = (await parent.boundingBox())!
    const c = await centre(f)
    const [v, h] = placement.split('-')
    const want = {
      x: h === 'start' ? p.x : h === 'end' ? p.x + p.width : p.x + p.width / 2,
      y: v === 'top' ? p.y : v === 'bottom' ? p.y + p.height : p.y + p.height / 2,
    }
    expect(Math.abs(c.x - want.x), `${placement} x`).toBeLessThan(1.5)
    expect(Math.abs(c.y - want.y), `${placement} y`).toBeLessThan(1.5)
  }
})

test('start and end flip in right-to-left', async ({ page }) => {
  await page.goto('/docs/float')
  const f = page.locator('main [data-slot="float"][data-placement="top-end"]').filter({ hasText: '3' }).first()
  await f.evaluate((el) => el.parentElement!.setAttribute('dir', 'rtl'))
  const p = (await f.locator('xpath=..').boundingBox())!
  const c = await centre(f)
  expect(Math.abs(c.x - p.x)).toBeLessThan(1.5)
  expect(Math.abs(c.y - p.y)).toBeLessThan(1.5)
})

test('a remove button rendered with asChild keeps its name and sits on the corner', async ({ page }) => {
  await page.goto('/docs/float')
  const btn = page.getByRole('button', { name: 'Remove @shadcn' })
  await expect(btn).toHaveAttribute('data-slot', 'float')
  await expect(btn).toHaveAttribute('data-placement', 'top-end')
  const p = (await btn.locator('xpath=..').boundingBox())!
  const c = await centre(btn)
  expect(Math.abs(c.x - (p.x + p.width))).toBeLessThan(1.5)
  expect(Math.abs(c.y - p.y)).toBeLessThan(1.5)
})

test('the --float-offset token pulls the marker inside', async ({ page }) => {
  await page.goto('/docs/float')
  const f = page.locator('main [data-slot="float"][data-placement="top-end"]').filter({ hasText: '3' }).first()
  await f.evaluate((el) => (el as HTMLElement).style.setProperty('--float-offset', '0%'))
  const p = (await f.locator('xpath=..').boundingBox())!
  const b = (await f.boundingBox())!
  expect(Math.abs(b.x + b.width - (p.x + p.width))).toBeLessThan(1.5)
  expect(Math.abs(b.y - p.y)).toBeLessThan(1.5)
})
