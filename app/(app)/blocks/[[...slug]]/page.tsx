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
} from "@/lib/blocks";
import { BlockPreview } from "@/components/block-preview";
import { BlocksNavMobileToggle } from "@/components/blocks-nav-mobile-toggle";
import { BlocksNavToggle } from "@/components/blocks-nav-toggle";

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
  const pathname = `/blocks/${slug.join("/")}`;

  const primaryCategory = getPrimaryCategory(pathname);
  const secondaryCategory = getSecondaryCategory(primaryCategory, pathname);
  const blocks = await getBlocks(primaryCategory, secondaryCategory);

  console.log("Rendering blocks page for:", blocks);
  return (
    <div className="container-fixed space-y-6 px-0 lg:px-6 transition-all duration-300">
      <div className="flex items-center gap-1.5 min-h-8 mb-2.5">
        <BlocksNavMobileToggle />

        <BlocksNavToggle />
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
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex flex-col gap-2.5 mb-8.5">
        <h1 className="text-2xl font-bold m-0">{secondaryCategory?.title}</h1>
        <p className="text-base text-muted-foreground max-w-2xl">
          {secondaryCategory?.description}
        </p>
      </div>

      <div className="space-y-8 lg:space-y-16">
        {blocks && blocks.length > 0 ? (
          blocks.map((block, index) => (
            <div key={block.slug || index} className="space-y-4">
              {primaryCategory && secondaryCategory && (
                <Link
                  href={`/blocks/${primaryCategory.slug}/${secondaryCategory.slug}/${block.slug}`}
                  className="inline-flex items-center gap-2 text-lg font-semibold hover:underline"
                >
                  {block.name || block.slug}
                </Link>
              )}
              <BlockPreview block={block} />
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">
              No blocks found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
