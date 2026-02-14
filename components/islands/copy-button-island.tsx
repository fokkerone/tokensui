"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/base";
import { Check, Copy } from "lucide-react";

interface CopyButtonIslandProps extends React.HTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function CopyButtonIsland({
  value,
  className,
  ...props
}: CopyButtonIslandProps) {
  const [hasCopied, setHasCopied] = React.useState(false);

  React.useEffect(() => {
    if (hasCopied) {
      const timeout = setTimeout(() => setHasCopied(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [hasCopied]);

  const copyToClipboard = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setHasCopied(true);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }, [value]);

  return (
    <Button
      size="icon"
      variant="ghost"
      className={cn(
        "relative z-10 h-6 w-6 text-muted-foreground hover:bg-muted hover:text-foreground",
        className,
      )}
      onClick={copyToClipboard}
      {...props}
    >
      <span className="sr-only">Copy</span>
      {hasCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
    </Button>
  );
}
