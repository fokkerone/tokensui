"use client";

import Link from "next/link";
import Image from "next/image";
import { BlockItem } from "@/config/types";
import { Badge } from "@/registry/default/ui/badge/base";

interface BlockThumbnailProps {
  block: BlockItem;
  primarySlug: string;
  secondarySlug: string;
}

export function BlockThumbnail({
  block,
  primarySlug,
  secondarySlug,
}: BlockThumbnailProps) {
  const lightPath = `/blocks/thumbnails/${primarySlug}/${secondarySlug}/${block.slug}.png`;
  const darkPath = `/blocks/thumbnails/${primarySlug}/${secondarySlug}/${block.slug}-dark.png`;
  const blockUrl = `/blocks/${primarySlug}/${secondarySlug}/${block.slug}`;

  return (
    <Link href={blockUrl} className="group block">
      <div className="relative overflow-hidden rounded-lg border bg-card transition-all hover:border-primary/50 hover:shadow-md">
        {/* Thumbnail Image */}
        <div className="relative aspect-[4/3] bg-muted">
          {/* Light Mode */}
          <Image
            src={lightPath}
            alt={block.name || block.slug}
            fill
            className="object-cover object-top transition-transform group-hover:scale-105 dark:hidden"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          {/* Dark Mode */}
          <Image
            src={darkPath}
            alt={block.name || block.slug}
            fill
            className="object-cover object-top transition-transform group-hover:scale-105 hidden dark:block"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        </div>

        {/* Block Info */}
        <div className="p-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-medium text-sm truncate group-hover:text-primary transition-colors">
              {block.name || block.slug}
            </h3>
            <div className="flex gap-1 shrink-0">
              {block.new && (
                <Badge
                  variant="primary"
                  className="text-[10px] px-1.5 py-0 bg-green-500 hover:bg-green-500"
                >
                  New
                </Badge>
              )}
              {block.paid && (
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  Pro
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
