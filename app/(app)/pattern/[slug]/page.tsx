import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllPatternComponents,
  getAvailableLibraries,
  getPatternComponentBySlug,
  loadPatternExamples,
} from "@/lib/pattern";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";
import { Badge } from "@/registry/default/ui/badge/base";
import { PatternExamplesGrid } from "@/components/pattern-examples-grid";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPatternComponents().map((comp) => ({
    slug: comp.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const comp = getPatternComponentBySlug(slug);

  if (!comp) return {};

  const title = `${comp.title} Pattern – UI Examples | Token UI`;
  const description = comp.description;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PatternDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const comp = getPatternComponentBySlug(slug);

  if (!comp) notFound();

  const availableLibraries = getAvailableLibraries(comp);

  // Load examples for all available libraries at build time
  const baseExamples = await loadPatternExamples(comp, "base");
  const radixExamples = availableLibraries.includes("radix")
    ? await loadPatternExamples(comp, "radix")
    : [];

  const totalExamples = baseExamples.length + radixExamples.length;

  return (
    <>
      <div className="flex items-center gap-1.5 min-h-8 mb-2.5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/pattern">Pattern</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/pattern/${comp.slug}`}>
                {comp.title}
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex flex-col gap-2.5 mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">{comp.title} Pattern</h1>
          {comp.new && (
            <Badge
              variant="primary"
              className="text-xs bg-green-500 hover:bg-green-500"
            >
              New
            </Badge>
          )}
          <Badge variant="secondary" className="text-xs">
            {totalExamples} {totalExamples === 1 ? "Example" : "Examples"}
          </Badge>
        </div>
        <p className="text-base text-muted-foreground max-w-2xl">
          {comp.description}
        </p>
        {comp.tags && comp.tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {comp.tags.map((tag) => (
              <Badge key={tag} variant="secondary" appearance="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <PatternExamplesGrid
        baseExamples={baseExamples}
        radixExamples={radixExamples}
        availableLibraries={availableLibraries}
        iframe={comp.iframe}
      />
    </>
  );
}
