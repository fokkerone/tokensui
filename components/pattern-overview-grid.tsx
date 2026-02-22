"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/registry/default/ui/button/base";
import { cn } from "@/registry/default/lib/utils";
import { ArrowRight } from "lucide-react";

interface PatternOverviewItem {
  slug: string;
  title: string;
  isNew?: boolean;
  tags?: string[];
  count: number;
}

interface PatternOverviewGridProps {
  items: PatternOverviewItem[];
  allTags: string[];
}

export function PatternOverviewGrid({
  items,
  allTags,
}: PatternOverviewGridProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (!activeTag) return items;
    return items.filter((item) => item.tags?.includes(activeTag));
  }, [items, activeTag]);

  return (
    <div className="space-y-6">
      {/* Tag Filter */}
      {allTags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant={activeTag === null ? "default" : "outline"}
            size="sm"
            className="h-7 text-xs"
            onClick={() => setActiveTag(null)}
          >
            All
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={activeTag === tag ? "default" : "outline"}
              size="sm"
              className="h-7 text-xs"
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </Button>
          ))}
        </div>
      )}

      {/* Component Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredItems.map((comp) => (
          <Link
            key={comp.slug}
            href={`/pattern/${comp.slug}`}
            className="group block"
          >
            <div className="relative rounded-lg border bg-card p-5 h-full transition-all hover:border-primary/50 hover:shadow-md">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {comp.tags?.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className={cn(
                        "text-xs",
                        activeTag === tag &&
                          "border-primary/50 bg-primary/5",
                      )}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                {comp.isNew && (
                  <Badge
                    variant="default"
                    className="text-xs bg-green-500 hover:bg-green-500 shrink-0"
                  >
                    New
                  </Badge>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                {comp.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {comp.count} {comp.count === 1 ? "Pattern" : "Patterns"}
              </p>

              <div className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors">
                <span>View patterns</span>
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No patterns found for &quot;{activeTag}&quot;.
          </p>
        </div>
      )}
    </div>
  );
}
