import {
  patternConfig,
  PatternComponentItem,
  UiLibrary,
} from "@/config/pattern";
import { ComponentExamples } from "@/config/types";

/**
 * Get all published pattern component entries
 */
export function getAllPatternComponents(): PatternComponentItem[] {
  return patternConfig.items.filter((p) => p.published);
}

/**
 * Get a single pattern component entry by slug
 */
export function getPatternComponentBySlug(
  slug: string,
): PatternComponentItem | null {
  return (
    patternConfig.items.find((p) => p.slug === slug && p.published) || null
  );
}

/**
 * Get total count of published pattern components
 */
export function getPatternComponentCount(): number {
  return patternConfig.items.filter((p) => p.published).length;
}

/**
 * Get all unique tags from published pattern components, sorted alphabetically
 */
export function getAllPatternTags(): string[] {
  const tags = new Set<string>();
  for (const item of patternConfig.items) {
    if (item.published && item.tags) {
      for (const tag of item.tags) {
        tags.add(tag);
      }
    }
  }
  return Array.from(tags).sort();
}

/**
 * Check which UI libraries are available for a pattern component
 */
export function getAvailableLibraries(
  component: PatternComponentItem,
): UiLibrary[] {
  const libs: UiLibrary[] = ["base"];
  if (component.cache.radix && component.cache.radix.length > 0) {
    libs.push("radix");
  }
  return libs;
}

export interface PatternExample {
  /** Example key like "avatar/badge" or "avatar/default" */
  path: string;
  /** Human-readable label derived from path */
  label: string;
  code: string;
  highlightedCode: string;
}

/**
 * Load all examples for a pattern component from the registry cache.
 * Loads examples for the specified UI library.
 */
export async function loadPatternExamples(
  component: PatternComponentItem,
  library: UiLibrary = "base",
): Promise<PatternExample[]> {
  const allExamples: PatternExample[] = [];
  const seenPaths = new Set<string>();

  // Determine which cache names to load
  const cacheNames =
    library === "radix" && component.cache.radix
      ? component.cache.radix
      : component.cache.base;

  for (const cacheName of cacheNames) {
    try {
      const cacheData = await import(
        `@/registry/.cache/default/components/${cacheName}.json`,
        { assert: { type: "json" } }
      );

      const plainData: ComponentExamples = JSON.parse(
        JSON.stringify(cacheData.default || cacheData),
      );

      for (const [path, example] of Object.entries(plainData)) {
        // Deduplicate by normalized path (strip library suffix)
        const basePath = path.replace(/-radix\//, "/");
        if (seenPaths.has(basePath)) continue;
        seenPaths.add(basePath);

        // Create a readable label from the path: "avatar/badge" -> "Badge"
        const parts = path.split("/");
        const exampleName = parts[parts.length - 1];
        const label = exampleName
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");

        allExamples.push({
          path,
          label,
          code: example.code,
          highlightedCode: example.highlightedCode,
        });
      }
    } catch (error) {
      console.warn(`Failed to load pattern cache for "${cacheName}":`, error);
    }
  }

  return allExamples;
}

/**
 * Get example count for a component (used for overview badges).
 * Counts base examples by default.
 */
export async function getPatternExampleCount(
  component: PatternComponentItem,
): Promise<number> {
  const examples = await loadPatternExamples(component, "base");
  return examples.length;
}
