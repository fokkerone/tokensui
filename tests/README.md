# Visual Regression Testing

This directory contains Playwright tests for automated screenshot testing of all UI components.

## 🎯 Overview

We capture screenshots of individual component previews to ensure visual consistency across:

- **Light and Dark themes**
- **Radix UI and Base UI implementations**
- **All component variants**

## 📁 Screenshot Organization

Screenshots are saved in: `public/retest/{component}/{variant}-{theme}-{library}.png`

Example structure:

```
public/retest/
├── accordion/
│   ├── default-light-radix.png
│   ├── default-dark-radix.png
│   ├── default-light-base.png
│   ├── default-dark-base.png
│   ├── solid-light-radix.png
│   ├── solid-dark-radix.png
│   └── ...
├── button/
│   ├── default-light-radix.png
│   ├── with-icon-dark-radix.png
│   └── ...
└── ...
```

## 🔍 How It Works

### 1. Component Marking

Components are marked for screenshots using the `data-regression="shot"` attribute:

```tsx
<div data-regression="shot">
  <Button>Click me</Button>
</div>
```

### 2. Variant Identification

Each screenshot is identified by the h3 heading above it:

```mdx
### Solid

<ComponentPreview path="accordion/solid" />
```

This creates screenshots named: `solid-light-radix.png`, `solid-dark-radix.png`, etc.

### 3. Automated Capture

The test suite:

1. Navigates to each component documentation page
2. Switches between Radix UI and Base UI tabs
3. Toggles between light and dark themes
4. Finds all elements with `data-regression="shot"`
5. Captures screenshots of each element
6. Saves them with the naming convention: `{variant}-{theme}-{library}.png`

## 🚀 Running Tests

### Run all screenshot tests

```bash
pnpm test:screenshots
```

### Run with UI mode (interactive)

```bash
pnpm test:screenshots:ui
```

### Run in debug mode

```bash
pnpm test:screenshots:debug
```

### Run in headed mode (see browser)

```bash
pnpm test:screenshots:headed
```

### Run specific component

```bash
npx playwright test --grep "accordion"
```

## 📊 Test Coverage

All component documentation pages are tested:

- 89+ components
- 4 modes each (light-radix, dark-radix, light-base, dark-base)
- Multiple variants per component
- Estimated 1000+ screenshots total

## 🔧 Configuration

Test configuration is in `playwright.config.ts`:

- Browser: Chromium only
- Viewport: 1280x720
- Screenshots: On failure
- Retries: 2

## 📝 Adding New Components

When adding a new component:

1. Add `data-regression="shot"` to the component preview wrapper
2. Ensure there's an h3 heading above each variant
3. Add the component route to `componentRoutes` array in `tests/components-screenshots.spec.ts`
4. Run tests to generate screenshots

## 🐛 Troubleshooting

### Screenshots not captured

- Ensure `data-regression="shot"` attribute is present
- Check that component is in the `componentRoutes` array
- Verify the page loads correctly (check network tab)

### Wrong variant name

- Check h3 heading text above the component
- Ensure heading is properly positioned before the preview

### Missing UI library tab

- Some components may not have both Radix and Base implementations
- Tests will skip if tab is not found

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Visual Regression Testing Guide](https://playwright.dev/docs/test-snapshots)
- [TESTING_PLAN.md](./TESTING_PLAN.md) - Comprehensive testing plan
  })

````

## 🔧 Configuration

Configuration is in `playwright.config.ts`:

```typescript
{
  baseURL: 'http://localhost:3333',
  testDir: './tests',
  fullyParallel: true,
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3333',
    reuseExistingServer: !process.env.CI,
  }
}
````

## 📊 Next Steps

1. **Data Grid** - Create comprehensive tests for all 21 variants
2. **Combobox** - Test all 16 examples
3. **Button** - Test all 16 variants
4. **Automate** - Create script to generate tests for remaining components

See the full plan in [TESTING_PLAN.md](./TESTING_PLAN.md)
