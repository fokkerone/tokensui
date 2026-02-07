import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";
import { getBlocks, getPrimaryCategory } from "@/lib/blocks";
import { BlockThumbnail } from "@/components/block-thumbnail";
import { siteConfig } from "@/config/site";
interface PageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

/**
 * Generate static paths for all categories
 */
export async function generateStaticParams(): Promise<{ category: string }[]> {
  const { blocksConfig } = await import("@/config/blocks");
  const params: { category: string }[] = [];

  for (const primaryCategory of blocksConfig) {
    if (!primaryCategory.published) continue;

    params.push({
      category: primaryCategory.slug,
    });
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const { category } = resolvedParams;

  const primaryCategory = getPrimaryCategory(`/blocks/${category}`);

  const title = primaryCategory
    ? ` Token UI - shadcn, Radix & Base UI Blocks - ${primaryCategory.title} - toui.dev`
    : ` Blocks - toui.dev`;

  console.log("Generating metadata for category:", category, "Title:", title);
  const description =
    primaryCategory?.description ||
    "Explore our collection of pre-built blocks.";

  return {
    title,
    description,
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

export default async function CategoryPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { category } = resolvedParams;

  const primaryCategory = getPrimaryCategory(`/blocks/${category}`);

  if (!primaryCategory || !primaryCategory.sub) {
    notFound();
  }

  // Get all published subcategories with their blocks
  const subcategoriesWithBlocks = await Promise.all(
    primaryCategory.sub
      .filter((sub) => sub.published)
      .map(async (secondaryCategory) => {
        const blocks = await getBlocks(primaryCategory, secondaryCategory);
        return {
          category: secondaryCategory,
          blocks,
        };
      }),
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-1.5 min-h-8 mb-2.5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/blocks">Blocks</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="font-medium text-foreground">
                {primaryCategory.title}
              </span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex flex-col gap-2.5">
        <h1 className="text-2xl font-bold m-0">{primaryCategory.title}</h1>
        {primaryCategory.description && (
          <p className="text-base text-muted-foreground max-w-2xl">
            {primaryCategory.description}
          </p>
        )}
      </div>

      {/* Display each subcategory with thumbnail grid */}
      {subcategoriesWithBlocks.map(
        ({ category: secondaryCategory, blocks }) => (
          <div key={secondaryCategory.slug} className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">
                  {secondaryCategory.title}
                </h2>
                {secondaryCategory.description && (
                  <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                    {secondaryCategory.description}
                  </p>
                )}
              </div>
              <Link
                href={`/blocks/${primaryCategory.slug}/${secondaryCategory.slug}`}
                className="text-sm text-primary hover:underline shrink-0"
              >
                View all →
              </Link>
            </div>

            {/* Thumbnail Grid */}
            {blocks && blocks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {blocks.map((block, index) => (
                  <BlockThumbnail
                    key={block.slug || index}
                    block={block}
                    primarySlug={primaryCategory.slug}
                    secondarySlug={secondaryCategory.slug}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  No blocks found in this category.
                </p>
              </div>
            )}
          </div>
        ),
      )}
    </div>
  );
}
