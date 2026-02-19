"use client";

import React, { useEffect, useState } from "react";
import { BlockItem } from "@/config/types";
import { BlockDirectPreview } from "@/components/block-direct-preview";
import { BlockIframePreview } from "@/components/block-iframe-preview";

interface BlockDetailClientProps {
  block: BlockItem;
  blockUrl: string;
}

export function BlockDetailClient({ block, blockUrl }: BlockDetailClientProps) {
  // For iframe blocks, no need to dynamically import the component
  if (block.iframe) {
    return <BlockIframePreview block={block} blockUrl={blockUrl} />;
  }

  return <BlockDetailClientDirect block={block} blockUrl={blockUrl} />;
}

function BlockDetailClientDirect({ block, blockUrl }: BlockDetailClientProps) {
  const [BlockComponent, setBlockComponent] =
    useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!block.path) {
      setError("Block path not found");
      return;
    }

    // Dynamic import of the block component
    import(`@/registry/default/blocks/${block.path}`)
      .then((mod) => {
        setBlockComponent(() => mod.default);
      })
      .catch((err) => {
        console.error("Failed to load block:", err);
        setError(`Failed to load block: ${err.message}`);
      });
  }, [block.path]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-100 text-muted-foreground">
        {error}
      </div>
    );
  }

  return (
    <BlockDirectPreview
      block={block}
      blockUrl={blockUrl}
      BlockComponent={BlockComponent}
    />
  );
}
