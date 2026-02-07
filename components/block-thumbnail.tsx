"use client";

import Link from "next/link";
import Image from "next/image";
import { BlockItem } from "@/config/types";
import { Badge } from "@/components/ui/badge";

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
  const thumbnailPath = `/blocks/thumbnails/${primarySlug}/${secondarySlug}/${block.slug}.png`;
  const blockUrl = `/blocks/${primarySlug}/${secondarySlug}/${block.slug}`;

  return (
    <Link href={blockUrl} className="group block">
      <div className="relative overflow-hidden rounded-lg border bg-card transition-all hover:border-primary/50 hover:shadow-md">
        {/* Thumbnail Image */}
        <div className="relative aspect-[4/3] bg-muted">
          <Image
            src={thumbnailPath}
            alt={block.name || block.slug}
            fill
            className="object-cover object-top transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            onError={(e) => {
              // Hide broken image, show placeholder
              e.currentTarget.style.display = "none";
            }}
          />
          {/* Placeholder for missing thumbnails */}
          {/* <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-sm">
            <span className="opacity-50">{block.name || block.slug}</span>
          </div> */}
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
                  variant="default"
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
