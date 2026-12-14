import type { MetadataRoute } from 'next';
import { allDocs } from '@/.contentlayer/generated';
import { blocksConfig } from '@/config/blocks';
import { sitemapConfig } from '@/config/sitemap';
import type { FooterNavItem, MainNavItem } from '@/config/types';
import { getAllPatternComponents } from '@/lib/pattern';
import { getWikiIndex } from '@/lib/wiki';

function toAbsolute(urlPath: string): string {
  return urlPath.startsWith('http') ? urlPath : `https://toui.dev${urlPath}`;
}

/** Returns true for hrefs that represent real pages (not fragment-only links like #github) */
function isRealHref(href: string): boolean {
  return href.startsWith('/') || href.startsWith('https://')
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Home page
  entries.push({ url: 'https://toui.dev' });

  // Static pages
  const main: MainNavItem[] = sitemapConfig.mainNav ?? [];
  for (const item of main) {
    if (item?.href && isRealHref(item.href)) entries.push({ url: toAbsolute(item.href) });
  }
  entries.push({ url: toAbsolute('/examples') });

  // All docs pages (including radix variants) from contentlayer
  for (const doc of allDocs) {
    if (doc.slug && doc.slug.startsWith('/')) {
      entries.push({ url: toAbsolute(doc.slug) });
    }
  }

  // All block pages (category, subcategory, and individual blocks)
  for (const category of blocksConfig) {
    if (!category.published || !category.sub) continue;
    entries.push({ url: toAbsolute(`/blocks/${category.slug}`) });

    for (const subcategory of category.sub) {
      if (!subcategory.published) continue;
      entries.push({
        url: toAbsolute(`/blocks/${category.slug}/${subcategory.slug}`),
      });

      for (const block of subcategory.blocks ?? []) {
        if (!block.published) continue;
        entries.push({
          url: toAbsolute(
            `/blocks/${category.slug}/${subcategory.slug}/${block.slug}`,
          ),
        });
      }
    }
  }

  // All LLM wiki pages
  for (const { slug } of getWikiIndex()) {
    entries.push({ url: toAbsolute(`/wiki/${slug}`) });
  }

  // All pattern detail pages
  const patternComponents = getAllPatternComponents();
  for (const comp of patternComponents) {
    entries.push({ url: toAbsolute(`/pattern/${comp.slug}`) });
  }

  // Footer nav links — skip fragment-only anchors like #github / #twitter
  const footer: FooterNavItem[] = sitemapConfig.footerNav ?? [];
  for (const item of footer) {
    if (item?.href && isRealHref(item.href)) entries.push({ url: toAbsolute(item.href) });
  }

  // De-duplicate by url
  const unique = new Map<string, { url: string }>();
  for (const e of entries) unique.set(e.url, e);

  return Array.from(unique.values());
}
