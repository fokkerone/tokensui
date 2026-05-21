import { describe, it, expect } from "vitest";
import { sitemapConfig } from "./sitemap";

describe("sitemapConfig – merged Components section", () => {
  const componentsSection = sitemapConfig.docsNav.find(
    (s) => s.title === "Components",
  );

  it("has exactly one Components section (no separate UI / Radix / Animated sections)", () => {
    const sectionTitles = sitemapConfig.docsNav.map((s) => s.title);
    expect(sectionTitles).toContain("Components");
    expect(sectionTitles).not.toContain("UI Components");
    expect(sectionTitles).not.toContain("Radix UI Components");
    expect(sectionTitles).not.toContain("Animated Components");
  });

  it("every item in Components has a tags array", () => {
    const items = componentsSection?.items ?? [];
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(Array.isArray(item.tags), `${item.title} is missing tags`).toBe(
        true,
      );
    }
  });

  it("animated items have tags containing 'animated'", () => {
    const animatedTitles = [
      "Marquee",
      "GitHub Button",
      "Avatar Group",
      "Typing Text",
      "Word Rotate",
      "Video Text",
      "SVG Text",
      "Counting Number",
      "Sliding Number",
      "Shimmering Text",
      "Text Reveal",
      "Gradient Background",
      "Grid Background",
      "Hover Background",
      "Clock Widget",
    ];
    const items = componentsSection?.items ?? [];
    for (const title of animatedTitles) {
      const item = items.find((i) => i.title === title);
      expect(item, `item "${title}" not found in Components`).toBeDefined();
      expect(
        item?.tags,
        `"${title}" should have tags: ["animated"]`,
      ).toContain("animated");
    }
  });

  it("non-animated items have an empty tags array", () => {
    const items = componentsSection?.items ?? [];
    const nonAnimated = items.filter(
      (i) => !i.tags?.includes("animated"),
    );
    expect(nonAnimated.length).toBeGreaterThan(0);
    for (const item of nonAnimated) {
      expect(
        item.tags,
        `"${item.title}" should have empty tags array`,
      ).toEqual([]);
    }
  });

  it("has no duplicate hrefs within Components", () => {
    const hrefs = (componentsSection?.items ?? []).map((i) => i.href);
    const unique = new Set(hrefs);
    expect(unique.size).toBe(hrefs.length);
  });

  it("items are sorted alphabetically by title", () => {
    const titles = (componentsSection?.items ?? []).map((i) => i.title);
    const sorted = [...titles].sort((a, b) =>
      a.toLowerCase().localeCompare(b.toLowerCase()),
    );
    expect(titles).toEqual(sorted);
  });
});
