import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { allDocs } from "@/.contentlayer/generated";
import { cn } from "@/registry/default/lib/utils";
import { Badge } from "@/registry/default/ui/badge/base";
import { ExternalLink } from "lucide-react";
import Balancer from "react-wrap-balancer";
import { siteConfig } from "@/config/site";
import { resolveCode, resolveComponent } from "@/lib/docs";
import { absoluteUrl } from "@/lib/helpers";
import { getTableOfContents } from "@/lib/toc";
import { DocsCopyPage } from "@/components/docs-copy-page";
import { ServerMdx } from "@/components/server/server-mdx";
import { DocsPager } from "@/components/pager";
import { DashboardTableOfContents } from "@/components/toc";
import { LibraryToggleIsland } from "@/components/islands/library-toggle-island";

interface DocPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

async function getDocFromParams({ params }: DocPageProps) {
  const slug = (await params).slug?.join("/") || "";

  // Normalize the slug to remove any folder wrapped in parentheses
  const doc = allDocs.find(
    (doc) => doc.slugAsParams.replace(/\(.*?\)\//g, "") === slug,
  );

  if (!doc) {
    return null;
  }

  return doc;
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return allDocs.map((doc) => ({
    slug: doc.slugAsParams
      .replace(/\(.*?\)\//g, "")
      .split("/")
      .filter(Boolean),
  }));
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const doc = await getDocFromParams({ params });

  if (!doc) {
    return {};
  }

  return {
    title: `Documentation - ${doc.title} - toui.dev`,
    description: doc.description,
    openGraph: {
      title: doc.title,
      description: doc.description,
      type: "article",
      url: absoluteUrl(doc.slug),
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: doc.title,
      description: doc.description,
      images: ["https://toui.dev/brand/logo-default.png"],
      creator: "@toui_dev",
    },
  };
}

// Transform import paths in code to show library-specific paths
// e.g., @/components/ui/breadcrumb -> @/components/ui/breadcrumb/base
function transformCodeImports(
  code: string,
  highlightedCode: string,
  library: "base" | "radix",
): { code: string; highlightedCode: string } {
  // Match @/components/ui/{component}" patterns and add library suffix
  const importRegex = /(@\/components\/ui\/[a-z-]+)(")/g;
  const transformedCode = code.replace(importRegex, `$1/${library}$2`);
  const transformedHighlightedCode = highlightedCode.replace(
    importRegex,
    `$1/${library}$2`,
  );
  return { code: transformedCode, highlightedCode: transformedHighlightedCode };
}

// Helper to normalize example keys for library-agnostic MDX paths
function normalizeExampleKeys(
  examples:
    | Record<string, { code: string; highlightedCode: string }>
    | undefined,
  prefix: string,
  library: "base" | "radix",
): Record<string, { code: string; highlightedCode: string }> {
  if (!examples) return {};
  const normalized: Record<string, { code: string; highlightedCode: string }> =
    {};
  Object.entries(examples).forEach(([key, value]) => {
    const normalizedKey = key.replace(`${prefix}-radix/`, `${prefix}/`);
    const transformed = transformCodeImports(
      value.code,
      value.highlightedCode,
      library,
    );
    normalized[normalizedKey] = transformed;
  });
  return normalized;
}

function normalizeCodeKeys(
  code: Record<string, { code: string; highlightedCode: string }> | undefined,
  prefix: string,
  library: "base" | "radix",
): Record<string, { code: string; highlightedCode: string }> {
  if (!code) return {};
  const normalized: Record<string, { code: string; highlightedCode: string }> =
    {};
  Object.entries(code).forEach(([key, value]) => {
    const renamedKey = key.replace(`${prefix}-radix`, prefix);
    const transformed = transformCodeImports(
      value.code,
      value.highlightedCode,
      library,
    );
    normalized[renamedKey] = transformed;
    normalized[`${prefix}/${renamedKey}`] = transformed;
  });
  return normalized;
}

export default async function DocPage({ params }: DocPageProps) {
  const doc = await getDocFromParams({ params });

  if (!doc) {
    console.log("Document not found for params:", await params);
    notFound();
  }

  // Handle redirect pages (e.g., /docs/button -> /docs/button/base)
  if (doc.redirect) {
    redirect(doc.redirect);
  }

  // Extract component name and library from slug
  // slugAsParams examples: "(components)/breadcrumb" or "(components)/breadcrumb/radix"
  const slugParts = doc.slugAsParams.replace(/\(.*?\)\//g, "").split("/");
  const lastPart = slugParts[slugParts.length - 1] || "";
  const isRadixPage = lastPart === "radix";

  // Get the actual component name (e.g., "breadcrumb")
  const componentName = isRadixPage
    ? slugParts[slugParts.length - 2]
    : lastPart;

  // Build registry names: "breadcrumb" for Base UI, "breadcrumb-radix" for Radix
  const baseComponentName = componentName;
  const radixComponentName = `${componentName}-radix`;
  const currentLibrary: "base" | "radix" = isRadixPage ? "radix" : "base";

  // Load component examples based on which library page we're on
  let componentExamples, componentCode;

  if (doc.component) {
    try {
      if (isRadixPage) {
        // Load Radix examples for /docs/component/radix
        const radixExamples = await resolveComponent(radixComponentName);
        const radixCode = await resolveCode(radixComponentName);
        componentExamples = normalizeExampleKeys(
          radixExamples,
          componentName,
          currentLibrary,
        );
        componentCode = normalizeCodeKeys(
          radixCode,
          componentName,
          currentLibrary,
        );
      } else {
        // Load Base UI examples for /docs/component (default)
        const baseExamples = await resolveComponent(baseComponentName);
        const baseCode = await resolveCode(baseComponentName);
        componentExamples = normalizeExampleKeys(
          baseExamples,
          componentName,
          currentLibrary,
        );
        componentCode = normalizeCodeKeys(
          baseCode,
          componentName,
          currentLibrary,
        );
      }
    } catch (error) {
      console.log(
        `Examples not found for ${isRadixPage ? radixComponentName : baseComponentName}:`,
        error,
      );
    }
  } else {
    // For non-component docs, just load the default version
    componentExamples = await resolveComponent(doc.slugAsParams);
    componentCode = await resolveCode(doc.slugAsParams);
  }

  const toc = await getTableOfContents(doc.body.raw);

  return (
    <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_250px]">
      <div className="w-full min-w-0">
        {/* UI Library Toggle - positioned above content for component docs */}
        {doc.component && (
          <div className="mb-6">
            <LibraryToggleIsland />
          </div>
        )}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2.5 ">
            <div className="mb-2.5 flex flex-col items-start space-y-1">
              <div className="text-sm  text-primary font-medium">
                {doc.component ? "Components" : "Getting Started"}
              </div>
              <h1
                className={cn(
                  "text-3xl font-semibold tracking-tight text-foreground",
                )}
              >
                {doc.title}
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <DocsCopyPage
                page={doc.body.raw}
                url={
                  doc.slug === "/docs" || doc.slug === "/docs/"
                    ? "/docs/index"
                    : doc.slug
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            {doc.description && (
              <p className="text-base text-secondary-foreground/60">
                <span dangerouslySetInnerHTML={{ __html: doc.description }} />
                <Balancer></Balancer>
              </p>
            )}
          </div>
        </div>
        {doc.links ? (
          <div className="flex items-center space-x-2 pt-3">
            {/* Render documentation links */}
            {doc.links && Array.isArray(doc.links) && (
              <>
                {doc.links.map(
                  (link: { label: string; url: string }, index: number) => (
                    <Link
                      key={`doc-link-${index}`}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Badge
                        variant="secondary"
                        appearance="outline"
                        className="inline-flex items-centger py-1 px-1.5 gap-1 hover:text-primary"
                      >
                        {link.label}
                        <ExternalLink className="h-3 w-3 opacity-50" />
                      </Badge>
                    </Link>
                  ),
                )}
              </>
            )}
          </div>
        ) : null}
        <div className="pb-12 pt-8">
          <ServerMdx
            code={doc.body.code}
            componentExamples={componentExamples}
            componentCode={componentCode}
          />
        </div>

        <DocsPager doc={doc} />
      </div>
      <div className="hidden text-sm xl:block">
        <div className="sticky top-[100px] h-[calc(100vh-3.5rem)]">
          <div className="no-scrollbar h-full overflow-auto pb-20">
            {doc.toc && <DashboardTableOfContents toc={toc} />}
          </div>
        </div>
      </div>
    </main>
  );
}
