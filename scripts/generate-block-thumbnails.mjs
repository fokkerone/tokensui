import fs from 'fs/promises';
import path from 'path';
import { chromium } from '@playwright/test';

const blocksConfigPath = path.resolve('./config/blocks.ts');
const thumbnailBasePath = path.resolve('./public/blocks/thumbnails');
const baseUrl = process.env.BASE_URL || 'http://localhost:3333';

// CSS injected on every page to hide non-block UI elements
const HIDE_UI_CSS = `
  /* Next.js dev toolbar */
  nextjs-portal { display: none !important; }
  /* Vercel preview toolbar */
  vercel-toolbar { display: none !important; }
  /* Site header / navigation */
  [vaul-drawer-wrapper] header { display: none !important; }
  /* Site footer */
  [vaul-drawer-wrapper] footer { display: none !important; }
  /* Cookie consent */
  [data-cookie-consent] { display: none !important; }
  /* PageScrollTop fixed button */
  .fixed.bottom-10 { display: none !important; }
  /* BlocksSuggestion */
  [data-blocks-suggestion] { display: none !important; }
`;

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function dismissCookieBanner(page) {
  try {
    const acceptButton = await page.locator('button:has-text("Accept")').first();
    if (await acceptButton.isVisible({ timeout: 1000 })) {
      await acceptButton.click();
      await page.waitForTimeout(500);
    }
  } catch {
    // Cookie banner not found or already dismissed
  }
}

async function loadBlocksConfig() {
  try {
    const configContent = await fs.readFile(blocksConfigPath, 'utf-8');
    const configMatch = configContent.match(/export const blocksConfig.*?=\s*(\[[\s\S]*?\]);/);
    if (!configMatch) {
      throw new Error('Could not parse blocksConfig from blocks.ts');
    }
    return eval('(' + configMatch[1] + ')');
  } catch (error) {
    console.error('Error loading blocks config:', error);
    return [];
  }
}

function getAllBlocks(config) {
  const blocks = [];
  for (const primary of config) {
    if (!primary.published) continue;
    for (const secondary of primary.sub || []) {
      if (!secondary.published) continue;
      for (const block of secondary.blocks || []) {
        if (!block.published) continue;
        blocks.push({
          primarySlug: primary.slug,
          secondarySlug: secondary.slug,
          blockSlug: block.slug,
          previewHeight: block.previewHeight || 600,
        });
      }
    }
  }
  return blocks;
}

async function captureBlock(context, url, outputPath) {
  let page = null;
  try {
    page = await context.newPage();

    const response = await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30000,
    });

    if (!response || !response.ok()) {
      throw new Error(`Failed to load page: ${response?.status() || 'no response'}`);
    }

    await page.waitForSelector('[data-panel]', { timeout: 10000 });
    await page.waitForTimeout(1500);

    await dismissCookieBanner(page);

    // Inject CSS to hide non-block UI
    await page.addStyleTag({ content: HIDE_UI_CSS });
    await page.waitForTimeout(200);

    const panelElement = await page.$('[data-panel]');
    if (!panelElement) {
      throw new Error('Could not find [data-panel] element');
    }

    await panelElement.screenshot({ path: outputPath, type: 'png' });

    const stats = await fs.stat(outputPath);
    return stats.size;
  } finally {
    if (page) {
      try { await page.close(); } catch { /* ignore */ }
    }
  }
}

async function generateThumbnails() {
  console.log('🚀 Starting thumbnail generation...');
  console.log(`📁 Output: ${thumbnailBasePath}`);
  console.log(`🌐 Base URL: ${baseUrl}`);
  console.log('');

  const blocksConfig = await loadBlocksConfig();
  const blocks = getAllBlocks(blocksConfig);
  console.log(`📦 Found ${blocks.length} published blocks`);
  console.log('');

  if (blocks.length === 0) {
    console.log('❌ No blocks found. Check your config.');
    return;
  }

  const browser = await chromium.launch({ headless: true });

  // Light context — force light color scheme regardless of system preference
  const lightContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
  });
  await lightContext.addInitScript(() => {
    localStorage.setItem('theme', 'light');
  });

  // Dark context — force dark color scheme + set localStorage before page load
  const darkContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
  });
  await darkContext.addInitScript(() => {
    localStorage.setItem('theme', 'dark');
  });

  let successCount = 0;
  let errorCount = 0;

  // === PASS 1: LIGHT MODE ===
  console.log('☀️  Pass 1/2 — Light mode screenshots');
  console.log('');

  for (const block of blocks) {
    const url = `${baseUrl}/blocks/${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`;
    const outputDir = path.join(thumbnailBasePath, block.primarySlug, block.secondarySlug);
    const outputPath = path.join(outputDir, `${block.blockSlug}.png`);

    console.log(`📸 ${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`);
    try {
      await ensureDir(outputDir);
      const size = await captureBlock(lightContext, url, outputPath);
      console.log(`   ✓ Light: ${size} bytes`);
      successCount++;
    } catch (error) {
      errorCount++;
      console.error(`   ✗ Error: ${error.message}`);
    }
  }

  // === PASS 2: DARK MODE ===
  console.log('');
  console.log('🌙  Pass 2/2 — Dark mode screenshots');
  console.log('');

  for (const block of blocks) {
    const url = `${baseUrl}/blocks/${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`;
    const outputDir = path.join(thumbnailBasePath, block.primarySlug, block.secondarySlug);
    const outputPath = path.join(outputDir, `${block.blockSlug}-dark.png`);

    console.log(`📸 ${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`);
    try {
      await ensureDir(outputDir);
      const size = await captureBlock(darkContext, url, outputPath);
      console.log(`   ✓ Dark:  ${size} bytes`);
      successCount++;
    } catch (error) {
      errorCount++;
      console.error(`   ✗ Error: ${error.message}`);
    }
  }

  await lightContext.close();
  await darkContext.close();
  await browser.close();

  console.log('');
  console.log('✅ Thumbnail generation complete!');
  console.log(`   ✓ Success: ${successCount}`);
  console.log(`   ✗ Errors: ${errorCount}`);
}

generateThumbnails().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
