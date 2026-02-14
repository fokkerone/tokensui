import fs from 'fs/promises';
import path from 'path';
import { chromium } from '@playwright/test';

const blocksConfigPath = path.resolve('./config/blocks.ts');
const thumbnailBasePath = path.resolve('./public/blocks/thumbnails');
const baseUrl = process.env.BASE_URL || 'http://localhost:3333';

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function dismissCookieBanner(page) {
  try {
    const acceptButton = await page.locator('button:has-text("Accept")').first();
    if (await acceptButton.isVisible({ timeout: 1000 })) {
      await acceptButton.click();
      await page.waitForTimeout(1000);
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

async function generateThumbnails() {
  console.log('🚀 Starting thumbnail generation...');
  console.log(`📁 Output: ${thumbnailBasePath}`);
  console.log(`🌐 Base URL: ${baseUrl}`);
  console.log('');

  // Load config
  const blocksConfig = await loadBlocksConfig();
  const blocks = getAllBlocks(blocksConfig);
  console.log(`📦 Found ${blocks.length} published blocks`);
  console.log('');

  if (blocks.length === 0) {
    console.log('❌ No blocks found. Check your config.');
    return;
  }

  // Launch browser
  console.log('🌐 Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  });

  let successCount = 0;
  let errorCount = 0;

  for (const block of blocks) {
    const url = `${baseUrl}/blocks/${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`;
    const outputDir = path.join(thumbnailBasePath, block.primarySlug, block.secondarySlug);
    const outputPathLight = path.join(outputDir, `${block.blockSlug}.png`);
    const outputPathDark = path.join(outputDir, `${block.blockSlug}-dark.png`);

    console.log(`📸 Processing: ${block.primarySlug}/${block.secondarySlug}/${block.blockSlug}`);
    console.log(`   URL: ${url}`);

    let page = null;
    try {
      await ensureDir(outputDir);

      page = await context.newPage();

      // Navigate to the preview page
      const response = await page.goto(url, {
        waitUntil: 'networkidle',
        timeout: 30000
      });

      if (!response || !response.ok()) {
        throw new Error(`Failed to load page: ${response?.status() || 'no response'}`);
      }

      // Wait for the panel element to appear
      await page.waitForSelector('[data-panel]', { timeout: 10000 });

      // Wait for content to render
      await page.waitForTimeout(1500);

      // === LIGHT MODE SCREENSHOT ===
      // Dismiss cookie banner and wait
      await dismissCookieBanner(page);

      const panelElement = await page.$('[data-panel]');
      if (!panelElement) {
        throw new Error('Could not find [data-panel] element');
      }

      await panelElement.screenshot({
        path: outputPathLight,
        type: 'png',
      });

      const statsLight = await fs.stat(outputPathLight);
      console.log(`   ✓ Light: ${statsLight.size} bytes`);

      // === DARK MODE SCREENSHOT ===
      // Add "dark" class to html element
      await page.evaluate(() => {
        globalThis.document.documentElement.classList.add('dark');
      });

      // Wait for theme transition
      await page.waitForTimeout(500);

      // Dismiss cookie banner again (may reappear after theme change)
      await dismissCookieBanner(page);

      const panelElementDark = await page.$('[data-panel]');
      if (panelElementDark) {
        await panelElementDark.screenshot({
          path: outputPathDark,
          type: 'png',
        });

        const statsDark = await fs.stat(outputPathDark);
        console.log(`   ✓ Dark:  ${statsDark.size} bytes`);
      }

      successCount++;
    } catch (error) {
      errorCount++;
      console.error(`   ✗ Error: ${error.message}`);
    } finally {
      // Always close the page to prevent resource leaks
      if (page) {
        try {
          await page.close();
        } catch {
          // Page might already be closed
        }
      }
    }
  }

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
