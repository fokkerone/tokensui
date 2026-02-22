"use client";

import { useState, useMemo } from "react";
import { PatternExample } from "@/lib/pattern";
import { UiLibrary } from "@/config/pattern";
import { ComponentPreview } from "@/components/component-preview";
import { Button } from "@/registry/default/ui/button/base";
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs/radix";
import { cn } from "@/registry/default/lib/utils";
import {
  RectangleVertical,
  Columns2,
  Columns3,
  Columns4,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PatternExamplesGridProps {
  baseExamples: PatternExample[];
  radixExamples: PatternExample[];
  availableLibraries: UiLibrary[];
  itemsPerPage?: number;
  iframe?: boolean;
}

const columnOptions = [
  { value: "1", icon: RectangleVertical, label: "1 Spalte" },
  { value: "2", icon: Columns2, label: "2 Spalten" },
  { value: "3", icon: Columns3, label: "3 Spalten" },
  { value: "4", icon: Columns4, label: "4 Spalten" },
] as const;

const gridClasses: Record<string, string> = {
  "1": "grid-cols-1",
  "2": "grid-cols-1 md:grid-cols-2",
  "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function PatternExamplesGrid({
  baseExamples,
  radixExamples,
  availableLibraries,
  itemsPerPage = 20,
  iframe,
}: PatternExamplesGridProps) {
  const [columns, setColumns] = useState("2");
  const [page, setPage] = useState(1);
  const [library, setLibrary] = useState<UiLibrary>("base");

  const hasMultipleLibraries = availableLibraries.length > 1;

  // Select examples based on current library
  const examples = library === "radix" ? radixExamples : baseExamples;

  const totalPages = Math.ceil(examples.length / itemsPerPage);
  const needsPagination = examples.length > itemsPerPage;

  const paginatedExamples = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return examples.slice(start, start + itemsPerPage);
  }, [examples, page, itemsPerPage]);

  // Reset page when switching library
  const handleLibraryChange = (value: string) => {
    setLibrary(value as UiLibrary);
    setPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          {/* Library Toggle */}
          {hasMultipleLibraries && (
            <Tabs value={library} onValueChange={handleLibraryChange}>
              <TabsList className="h-8 flex items-stretch rounded-md gap-1 px-1 py-1 bg-accent/70">
                <TabsTrigger
                  value="base"
                  className="rounded-sm text-xs px-3"
                >
                  Base UI
                </TabsTrigger>
                <TabsTrigger
                  value="radix"
                  className="rounded-sm text-xs px-3"
                >
                  Radix UI
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}

          <p className="text-sm text-muted-foreground">
            {needsPagination
              ? `${(page - 1) * itemsPerPage + 1}–${Math.min(page * itemsPerPage, examples.length)} of ${examples.length} examples`
              : `${examples.length} ${examples.length === 1 ? "example" : "examples"}`}
          </p>
        </div>

        {/* Column Toggle */}
        <div className="flex gap-1 border rounded-md p-0.5">
          {columnOptions.map(({ value, icon: Icon, label }) => (
            <Button
              key={value}
              variant={columns === value ? "secondary" : "ghost"}
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => setColumns(value)}
              aria-label={label}
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
      </div>

      {/* Examples Grid */}
      <div className={cn("grid gap-6", gridClasses[columns])}>
        {paginatedExamples.map((example) => (
          <div key={example.path} className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              {example.label}
            </h3>
            <ComponentPreview
              path={example.path}
              code={example.code}
              highlightedCode={example.highlightedCode}
              iframe={iframe}
              previewHeight={250}
              codeHeight={400}
              codeCollapsed
            />
          </div>
        ))}
      </div>

      {/* Empty state when switching to a library with no examples */}
      {examples.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No {library === "radix" ? "Radix UI" : "Base UI"} examples
            available for this component.
          </p>
        </div>
      )}

      {/* Pagination */}
      {needsPagination && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === page ? "default" : "ghost"}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
