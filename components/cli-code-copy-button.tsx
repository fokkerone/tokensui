import { useEffect, useState } from "react";
import { Button } from "@/registry/default/ui/button/base";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/radix";
import { Check } from "lucide-react";
import { trackBlockCliCopy } from "@/lib/analytics";
import { useConfig } from "@/hooks/use-config";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useUiLibrary } from "@/providers/ui-library-provider";

export function CliCodeCopyButton({
  name,
}: { name: string } & React.ComponentProps<typeof Button>) {
  const { copy, copied } = useCopyToClipboard();
  const [config] = useConfig();
  const { uiLibrary } = useUiLibrary();
  const packageManager = config.packageManager || "pnpm";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Adjust component name based on UI library
  // For Base UI: breadcrumb/default → breadcrumb-base-default
  // For Radix UI: breadcrumb/default → breadcrumb-default (unchanged)
  // Use 'radix' as default for SSR to avoid hydration mismatch
  const flatName = name.replaceAll("/", "-");
  const componentName =
    mounted && uiLibrary === "base"
      ? name.replace("/", "-base/").replaceAll("/", "-")
      : flatName;

  const REGISTRY = process.env.NEXT_PUBLIC_SHADCN_REGISTRY_URL || "@toui";
  const commands = {
    pnpm: `pnpm dlx shadcn@latest add ${REGISTRY}/${componentName}.json`,
    npm: `npx shadcn@latest add ${REGISTRY}/${componentName}.json`,
    yarn: `npx shadcn@latest add ${REGISTRY}/${componentName}.json`,
    bun: `bunx --bun shadcn@latest add ${REGISTRY}/${componentName}.json`,
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            className="h-7.5 text-muted-foreground w-36 justify-start"
            title="Copy CLI command"
            onClick={() => {
              copy(commands[packageManager]);
              // Track the CLI command copy event
              trackBlockCliCopy(name, packageManager);
            }}
          >
            {copied ? <Check className="text-secondary-foreground" /> : ">_"}
            <span className="truncate">{commands[packageManager]}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>{commands[packageManager]}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
