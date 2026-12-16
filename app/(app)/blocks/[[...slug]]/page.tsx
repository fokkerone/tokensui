import type { Metadata } from "next";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";
import {
  getBlocks,
  getPrimaryCategory,
  getSecondaryCategory,
  getAllCategoriesWithCounts,
} from "@/lib/blocks";
import { BlockThumbnail } from "@/components/block-thumbnail";
import { BlocksCategoryOverview } from "@/components/blocks-category-overview";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export const dynamicParams = false;

/**
 * Generate static paths for all blocks routes
 */
export async function generateStaticParams(): Promise<{ slug?: string[] }[]> {
  const { blocksConfig } = await import("@/config/blocks");
  const params: { slug?: string[] }[] = [
    { slug: [] }, // /blocks root
  ];

  for (const primaryCategory of blocksConfig) {
    if (!primaryCategory.published) continue;

    // Add primary category route
    params.push({
      slug: [primaryCategory.slug],
    });

    if (primaryCategory.sub) {
      for (const secondaryCategory of primaryCategory.sub) {
        if (!secondaryCategory.published) continue;

        // Add secondary category route
        params.push({
          slug: [primaryCategory.slug, secondaryCategory.slug],
        });
      }
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug || [];
  const pathname = `/blocks/${slug.join("/")}`;

  const primaryCategory = getPrimaryCategory(pathname);
  const secondaryCategory = getSecondaryCategory(primaryCategory, pathname);

  const title = secondaryCategory
    ? `Token UI - Blocks - ${secondaryCategory.title}`
    : primaryCategory
      ? `${primaryCategory.title} - Blocks`
      : "Token UI Blocks";

  const description =
    secondaryCategory?.description ||
    primaryCategory?.description ||
    "Explore our collection of pre-built blocks and components ready to use in your projects.";

  return {
    title,
    description,
    alternates: { canonical: pathname.replace(/\/$/, "") },
    openGraph: {
      title,
      description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug || [];

  // Show category overview when no slug is provided
  if (slug.length === 0) {
    const categories = getAllCategoriesWithCounts();
    return (
      <div className="">
        <BlocksCategoryOverview categories={categories} />
      </div>
    );
  }

  const pathname = `/blocks/${slug.join("/")}`;
  const primaryCategory = getPrimaryCategory(pathname);
  const secondaryCategory = getSecondaryCategory(primaryCategory, pathname);
  const blocks = await getBlocks(primaryCategory, secondaryCategory);

  return (
    <>
      <div className="flex items-center gap-1.5 min-h-8 mb-2.5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/blocks">Blocks</BreadcrumbLink>
            </BreadcrumbItem>
            {primaryCategory && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbLink asChild>
                  <Link href={`/blocks/${primaryCategory.slug}`}>
                    {primaryCategory.title}
                  </Link>
                </BreadcrumbLink>
              </>
            )}
            {secondaryCategory && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbLink asChild>
                  <Link
                    href={`/blocks/${primaryCategory?.slug}/${secondaryCategory.slug}`}
                  >
                    {secondaryCategory.title}
                  </Link>
                </BreadcrumbLink>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex flex-col gap-2.5 mb-8.5">
        <h1 className="text-2xl font-bold m-0">{secondaryCategory?.title}</h1>
        <p className="text-base text-muted-foreground max-w-2xl">
          {secondaryCategory?.description}
        </p>
      </div>
      {/* Thumbnail Grid for Subcategory */}
      {blocks && blocks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {blocks.map(
            (block, index) =>
              primaryCategory &&
              secondaryCategory && (
                <BlockThumbnail
                  key={block.slug || index}
                  block={block}
                  primarySlug={primaryCategory.slug}
                  secondarySlug={secondaryCategory.slug}
                />
              ),
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">
            No blocks found in this category.
          </p>
        </div>
      )}
    </>
  );
}
