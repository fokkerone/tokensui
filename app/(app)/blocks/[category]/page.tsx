import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";
import { getAllCategoriesWithCounts, getPrimaryCategory } from "@/lib/blocks";
import { BlocksCategoryOverview } from "@/components/blocks-category-overview";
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
    ? ` Token UI - shadcn & Base UI Blocks - ${primaryCategory.title} - toui.dev`
    : ` Blocks - toui.dev`;

  console.log("Generating metadata for category:", category, "Title:", title);
  const description =
    primaryCategory?.description ||
    "Explore our collection of pre-built blocks.";

  return {
    title,
    description,
    alternates: { canonical: `/blocks/${category}` },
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

  // Get all categories with counts for the filter component
  const allCategories = getAllCategoriesWithCounts();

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

      <BlocksCategoryOverview
        categories={allCategories}
        initialPrimaryFilter={primaryCategory.title}
        showHeader={false}
      />
    </div>
  );
}
