import type { Metadata } from "next";
import { patternConfig } from "@/config/pattern";
import {
  getAllPatternComponents,
  getPatternExampleCount,
  getAllPatternTags,
} from "@/lib/pattern";
import { PatternOverviewGrid } from "@/components/pattern-overview-grid";

export const metadata: Metadata = {
  title: patternConfig.seo.title,
  description: patternConfig.seo.description,
  keywords: patternConfig.seo.keywords,
  openGraph: {
    title: patternConfig.seo.title,
    description: patternConfig.seo.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: patternConfig.seo.title,
    description: patternConfig.seo.description,
  },
};

export default async function PatternPage() {
  const components = getAllPatternComponents();
  const allTags = getAllPatternTags();

  // Load example counts for all components in parallel
  const countsMap = await Promise.all(
    components.map(async (comp) => ({
      slug: comp.slug,
      count: await getPatternExampleCount(comp),
    })),
  );
  const counts = Object.fromEntries(
    countsMap.map(({ slug, count }) => [slug, count]),
  );

  const totalPatterns = Object.values(counts).reduce((a, b) => a + b, 0);

  const items = components.map((comp) => ({
    slug: comp.slug,
    title: comp.title,
    isNew: comp.new,
    tags: comp.tags,
    count: counts[comp.slug] || 0,
  }));

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Pattern</h1>
        <p className="text-muted-foreground max-w-2xl">
          {totalPatterns} real-world UI patterns: Ready-to-use examples and
          compositions built with Token UI Components and Blocks.
        </p>
      </div>

      <PatternOverviewGrid items={items} allTags={allTags} />
    </div>
  );
}
