"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { CategoryCardData } from "@/lib/blocks";
import { Badge } from "@/registry/default/ui/badge/base";
import { Input } from "@/registry/default/ui/input/base";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select/base";
import { ArrowRight, Search } from "lucide-react";

interface BlocksCategoryOverviewProps {
  categories: CategoryCardData[];
  initialPrimaryFilter?: string;
  showHeader?: boolean;
}

export function BlocksCategoryOverview({
  categories,
  initialPrimaryFilter = "all",
  showHeader = true,
}: BlocksCategoryOverviewProps) {
  const [primaryFilter, setPrimaryFilter] =
    useState<string>(initialPrimaryFilter);
  const [secondaryFilter, setSecondaryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get unique primary categories
  const primaryCategories = useMemo(() => {
    const unique = Array.from(new Set(categories.map((c) => c.primaryTitle)));
    return unique.sort();
  }, [categories]);

  // Get secondary categories based on selected primary
  const secondaryCategories = useMemo(() => {
    const filtered =
      primaryFilter === "all"
        ? categories
        : categories.filter((c) => c.primaryTitle === primaryFilter);
    const unique = Array.from(new Set(filtered.map((c) => c.secondaryTitle)));
    return unique.sort();
  }, [categories, primaryFilter]);

  // Reset secondary filter when primary changes
  const handlePrimaryChange = (value: string | null) => {
    if (value !== null) {
      setPrimaryFilter(value);
      setSecondaryFilter("all");
    }
  };

  // Handle secondary filter change with null check
  const handleSecondaryChange = (value: string | null) => {
    if (value !== null) {
      setSecondaryFilter(value);
    }
  };

  // Filter categories based on all filters
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      // Primary filter
      if (primaryFilter !== "all" && category.primaryTitle !== primaryFilter) {
        return false;
      }
      // Secondary filter
      if (
        secondaryFilter !== "all" &&
        category.secondaryTitle !== secondaryFilter
      ) {
        return false;
      }
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = category.secondaryTitle
          .toLowerCase()
          .includes(query);
        const matchesPrimary = category.primaryTitle
          .toLowerCase()
          .includes(query);
        if (!matchesTitle && !matchesPrimary) {
          return false;
        }
      }
      return true;
    });
  }, [categories, primaryFilter, secondaryFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {showHeader && (
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Blocks</h1>
          <p className="text-muted-foreground max-w-2xl">
            Browse our collection of pre-built blocks and components ready to
            use in your projects.
          </p>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search blocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Primary Category Filter */}
        <Select value={primaryFilter} onValueChange={handlePrimaryChange}>
          <SelectTrigger className="w-full sm:w-45">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {primaryCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Secondary Category Filter */}
        <Select value={secondaryFilter} onValueChange={handleSecondaryChange}>
          <SelectTrigger className="w-full sm:w-45">
            <SelectValue placeholder="Subcategory" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subcategories</SelectItem>
            {secondaryCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filteredCategories.length}{" "}
        {filteredCategories.length === 1 ? "category" : "categories"} found
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredCategories.map((category) => (
          <Link
            key={`${category.primarySlug}-${category.secondarySlug}`}
            href={`/blocks/${category.primarySlug}/${category.secondarySlug}`}
            className="group block"
          >
            <div className="relative rounded-lg border bg-card p-5 h-full transition-all hover:border-primary/50 hover:shadow-md">
              <div className="flex items-start justify-between gap-2 mb-3">
                <Badge variant="secondary" className="text-xs">
                  {category.primaryTitle}
                </Badge>
                {category.isNew && <Badge variant="success">New</Badge>}
              </div>

              <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                {category.secondaryTitle}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {category.blockCount}{" "}
                {category.blockCount === 1 ? "Block" : "Blocks"}
              </p>

              <div className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors">
                <span>View blocks</span>
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredCategories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No categories match your filters.
          </p>
          <button
            onClick={() => {
              setPrimaryFilter("all");
              setSecondaryFilter("all");
              setSearchQuery("");
            }}
            className="mt-2 text-sm text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
