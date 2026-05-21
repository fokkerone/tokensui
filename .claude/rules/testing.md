# Testing Rules

## TDD Pattern (MANDATORY)
Always follow this sequence — no exceptions:
1. **Write tests first** (failing)
2. **Implement** the minimum code to make tests pass
3. **Verify** via `superpowers:verification-before-completion`

Never write implementation code before the test exists.

## Testing Stack

| Layer | Tool |
|---|---|
| Unit / Integration | React Testing Library (`@testing-library/react`) |
| E2E | Playwright |

## React Testing Library Conventions
- Install: `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`
- Test files: colocated with component, e.g. `button.test.tsx` next to `button.tsx`
- Query priority: `getByRole` > `getByLabelText` > `getByText` > `getByTestId`
- Never test implementation details (internal state, refs, class names)
- Always use `userEvent` over `fireEvent` for simulating user interactions
- Wrap async operations in `waitFor` or use `findBy*` queries

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './button'

it('calls onClick when clicked', async () => {
  const handleClick = vi.fn()
  render(<Button onClick={handleClick}>Click me</Button>)
  await userEvent.click(screen.getByRole('button', { name: /click me/i }))
  expect(handleClick).toHaveBeenCalledOnce()
})
```

## Playwright Conventions
- Test files: `e2e/*.spec.ts`
- Use `page.getByRole()`, `page.getByLabel()`, `page.getByText()` — avoid CSS selectors
- One user flow per test file
- Always assert on visible outcomes, not network calls alone

```ts
import { test, expect } from '@playwright/test'

test('user can submit the form', async ({ page }) => {
  await page.goto('/form')
  await page.getByLabel('Name').fill('Alice')
  await page.getByRole('button', { name: /submit/i }).click()
  await expect(page.getByText('Success')).toBeVisible()
})
```

## Coverage Requirements
- Every new component needs at least one RTL test
- Every user-facing flow needs a Playwright E2E spec
- Run tests before marking any feature "In Review"
