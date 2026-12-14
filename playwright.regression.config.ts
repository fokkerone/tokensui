import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/regression',
  snapshotPathTemplate: '.regression/baseline/{arg}{ext}',
  outputDir: '.regression/results',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  timeout: 120000,
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0, threshold: 0.01, animations: 'disabled' },
  },
  use: {
    baseURL: 'http://localhost:3333',
    ...devices['Desktop Chrome'],
    viewport: { width: 1280, height: 720 },
  },
})
