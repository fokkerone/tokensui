import { expect, Page, test } from "@playwright/test";

/**
 * Visual Regression Tests for all documentation components
 *
 * This test suite performs automated visual regression testing by:
 * 1. Capturing screenshots of elements with data-regression="shot"
 * 2. Comparing them against baseline screenshots
 * 3. Generating diff images when changes are detected
 *
 * Baseline screenshots are stored in: tests/__screenshots__/
 * Diff images are generated in: test-results/
 */

interface ScreenshotOptions {
  page: Page;
  slug: string;
  theme: "light" | "dark";
  uiLibrary: "radix" | "base";
}

/**
 * Accept cookie banner if present
 */
async function acceptCookieBanner(page: Page) {
  try {
    // Warte kurz, damit das Cookie-Banner erscheinen kann
    await page.waitForTimeout(500);

    // Versuche verschiedene Cookie-Banner-Selektoren
    const selectors = [
      '.crisp-client [data-id="dismiss"]', // Crisp Chat dismiss button
      '.crisp-client button[aria-label="Close"]',
      ".crisp-client .cc-2im3",
      'button:has-text("Accept")',
      'button:has-text("Akzeptieren")',
      "[data-cookie-accept]",
      "#crisp-chatbox [data-dismiss]",
    ];

    for (const selector of selectors) {
      const element = page.locator(selector).first();
      if (await element.isVisible({ timeout: 2000 }).catch(() => false)) {
        await element.click();
        console.log(`✓ Cookie banner closed with selector: ${selector}`);
        // Warte, bis das Banner verschwindet
        await page.waitForTimeout(500);
        break;
      }
    }
  } catch (error) {
    // Cookie banner might not exist or already dismissed
    console.log("ℹ️ No cookie banner found or already dismissed", error);
  }

  // Als Fallback: Verstecke Crisp Chat komplett für Screenshots
  await page.evaluate(() => {
    const crispElements = [
      document.querySelector(".crisp-client"),
      document.querySelector("#crisp-chatbox"),
      document.querySelector("[data-crisp]"),
    ];
    crispElements.forEach((el) => {
      if (el) {
        (el as HTMLElement).style.display = "none";
      }
    });
  });
}

/**
 * Performs visual regression testing for all elements with data-regression="shot" on the page
 * Compares against baseline screenshots and generates diffs for any changes
 */
async function performVisualRegressionTests({
  page,
  slug,
  theme,
  uiLibrary,
}: ScreenshotOptions) {
  // Find all elements with data-regression="shot"
  const shotElements = await page.locator('[data-regression="shot"]').all();

  if (shotElements.length === 0) {
    console.log(
      `⚠️  No screenshot elements found on ${slug} (${theme}/${uiLibrary}) - skipping`,
    );
    return;
  }

  console.log(
    `🔍 Found ${shotElements.length} elements to test on ${slug} (${theme}/${uiLibrary})`,
  );

  for (let i = 0; i < shotElements.length; i++) {
    const element = shotElements[i];

    // Find the preceding h3 element by looking at document structure
    const h3Text = await page.evaluate((shotIndex: number): string => {
      // Get all h3 elements and screenshot elements
      const allH3s = Array.from(document.querySelectorAll("h3"));
      const allShots = Array.from(
        document.querySelectorAll('[data-regression="shot"]'),
      );

      const currentShot = allShots[shotIndex];
      if (!currentShot) return `example-${shotIndex + 1}`;

      // Find the h3 that appears before this shot element in the document
      let closestH3: any = null;
      let closestDistance = Infinity;

      allH3s.forEach((h3) => {
        // Compare positions
        const h3Rect = h3.getBoundingClientRect();
        const shotRect = currentShot.getBoundingClientRect();

        // H3 should be above the shot element
        if (h3Rect.top < shotRect.top) {
          const distance = shotRect.top - h3Rect.top;
          if (distance < closestDistance) {
            closestDistance = distance;
            closestH3 = h3;
          }
        }
      });

      if (closestH3?.textContent) {
        return closestH3.textContent.trim();
      }
      return `example-${shotIndex + 1}`;
    }, i);

    // Sanitize the h3 text for use as filename
    let variantName = h3Text
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!variantName) {
      variantName = `example-${i + 1}`;
    }

    // Component name from slug
    const componentName = slug.replace("/docs/", "");

    // Screenshot name: {component}/{variant}-{theme}-{library}.png
    const screenshotName = `${componentName}/${variantName}-${theme}-${uiLibrary}.png`;

    // Perform visual regression test
    // Playwright will:
    // - Store baseline in tests/__screenshots__/chromium/
    // - Compare new screenshot against baseline
    // - Generate diff image if there are differences
    // - Fail the test if differences exceed threshold
    await page.evaluate((el) => {
      if (!el) return
      const rect = el.getBoundingClientRect();
      window.scrollBy(0, rect.top - 100); // 100px offset from top
    }, await element.elementHandle());
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(300);
    await expect(element).toHaveScreenshot(screenshotName, {
      maxDiffPixels: 300, // Allow up to 300 pixels difference (for anti-aliasing, etc.)
      threshold: 0.2, // 20% threshold for pixel color difference
    });

    console.log(`✅ Visual regression test passed: ${screenshotName}`);
  }
}

/**
 * Component routes to test

const componentRoutes = [
  "accordion",
  "accordion-menu",
  "alert",
  "alert-dialog",
  "avatar",
  "avatar-group",
  "badge",
  "autocomplete",
  "menu-base",
  "meter-base",
  "number-field-base",
  "preview-card-base",
  "toast-base",
  "toolbar-base",
  "breadcrumb",
  "button",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "code",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "counting-number",
  "data-grid",
  "date-picker",
  "dialog",
  "drawer",
  "dropdown-menu",
  "field",
  "file-upload",
  "filters",
  "form",
  "github-button",
  "gradient-background",
  "grid-background",
  "hover-background",
  "hover-card",
  "input",
  "kanban",
  "kbd",
  "label",
  "marquee",
  "menubar",
  "navigation-menu",
  "pagination",
  "phone-input",
  "popover",
  "progress",
  "radio-group",
  "rating",
  "resizable",
  "scroll-area",
  "scrollspy",
  "select",
  "separator",
  "sheet",
  "shimmering-text",
  "skeleton",
  "slider",
  "sliding-number",
  "sonner",
  "sortable",
  "stepper",
  "svg-text",
  "switch",
  "table",
  "tabs",
  "text-reveal",
  "textarea",
  "toggle",
  "toggle-group",
  "tooltip",
  "tree",
  "typing-text",
  "video-text",
  "word-rotate",
];
 */

const componentRoutes = [
  "accordion",
  "accordion-menu",
  "alert",
  "alert-dialog",
  "avatar",
  "avatar-group",
  "badge",
];

// Generate tests for each component
componentRoutes.forEach((component) => {
  test.describe(`${component} Component Screenshots`, () => {
    const slug = `/docs/${component}`;

    test.beforeEach(async ({ page }) => {
      await page.goto(slug);

      // Accept cookie banner first
      await acceptCookieBanner(page);

      // Wait for network to be idle
      await page.waitForLoadState("networkidle");

      // Wait for components to fully render (client-side rendering)
      await page.waitForTimeout(2000);
    });

    test.describe("Radix UI", () => {
      test("Light mode", async ({ page }) => {
        await page.emulateMedia({ colorScheme: "light" });

        // Click on Radix UI tab if it exists
        const radixTab = page.getByRole("tab", { name: /Radix UI/i });
        if ((await radixTab.count()) > 0) {
          await radixTab.click();
          await page.waitForTimeout(2000);
        }

        await performVisualRegressionTests({
          page,
          slug,
          theme: "light",
          uiLibrary: "radix",
        });
      });

      test("Dark mode", async ({ page }) => {
        await page.emulateMedia({ colorScheme: "dark" });

        const radixTab = page.getByRole("tab", { name: /Radix UI/i });
        if ((await radixTab.count()) > 0) {
          await radixTab.click();
          await page.waitForTimeout(2000);
        }

        await performVisualRegressionTests({
          page,
          slug,
          theme: "dark",
          uiLibrary: "radix",
        });
      });
    });

    test.describe("Base UI", () => {
      test("Light mode", async ({ page }) => {
        await page.emulateMedia({ colorScheme: "light" });

        // Click on Base UI tab if it exists
        const baseTab = page.getByRole("tab", { name: /Base UI/i });
        if ((await baseTab.count()) > 0) {
          await baseTab.click();
          await page.waitForTimeout(2000);
        }

        await performVisualRegressionTests({
          page,
          slug,
          theme: "light",
          uiLibrary: "base",
        });
      });

      test("Dark mode", async ({ page }) => {
        await page.emulateMedia({ colorScheme: "dark" });

        const baseTab = page.getByRole("tab", { name: /Base UI/i });
        if ((await baseTab.count()) > 0) {
          await baseTab.click();
          await page.waitForTimeout(2000);
        }

        await performVisualRegressionTests({
          page,
          slug,
          theme: "dark",
          uiLibrary: "base",
        });
      });
    });
  });
});
