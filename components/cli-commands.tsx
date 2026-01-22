"use client";

import * as React from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs/radix";
import { useConfig } from "@/hooks/use-config";
import { useUiLibrary } from "@/providers/ui-library-provider";
import { CliCopyButton } from "@/components/cli-copy-button";

export default function CliCommands({ name }: { name: string }) {
  const [config, setConfig] = useConfig();
  const { uiLibrary } = useUiLibrary();
  const packageManager = config.packageManager || "pnpm";
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Adjust component name based on UI library selection
  // For Base UI: use "base-{name}" if not already prefixed
  // For Radix UI: use "{name}" without prefix
  // Use name as-is for SSR to avoid hydration mismatch
  const componentName = mounted
    ? uiLibrary === "base" && !name.startsWith("base-")
      ? `base-${name}`
      : uiLibrary === "radix" && name.startsWith("base-")
        ? name.replace("base-", "")
        : name
    : name;

  const REGISTRY = process.env.NEXT_PUBLIC_SHADCN_REGISTRY_URL || "@toui";
  const commands = {
    pnpm: `pnpm dlx shadcn@latest add ${REGISTRY}/${componentName}`,
    npm: `npx shadcn@latest add ${REGISTRY}/${componentName}`,
    yarn: `npx shadcn@latest add ${REGISTRY}/${componentName}`,
    bun: `bunx --bun shadcn@latest add ${REGISTRY}/${componentName}`,
  };

  return (
    <div className="relative">
      <Tabs
        value={packageManager}
        onValueChange={(value) => {
          setConfig({
            ...config,
            packageManager: value as "pnpm" | "npm" | "yarn" | "bun",
          });
        }}
        className="rounded-lg bg-zinc-950 dark:bg-zinc-900"
      >
        <TabsList className="dark h-auto w-full justify-start rounded-none border-b bg-transparent px-4 py-0 gap-3.5">
          <TabsTrigger
            className="data-[state=active]:after:bg-zinc-200 relative rounded-none py-3 px-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            value="pnpm"
          >
            pnpm
          </TabsTrigger>
          <TabsTrigger
            className="data-[state=active]:after:bg-zinc-200 relative rounded-none py-3 px-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            value="npm"
          >
            npm
          </TabsTrigger>
          <TabsTrigger
            className="data-[state=active]:after:bg-zinc-200 relative rounded-none py-3 px-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            value="yarn"
          >
            yarn
          </TabsTrigger>
          <TabsTrigger
            className="data-[state=active]:after:bg-zinc-200 relative rounded-none py-3 px-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            value="bun"
          >
            bun
          </TabsTrigger>
        </TabsList>
        {Object.entries(commands).map(([pkg, command]) => (
          <TabsContent className="m-0" key={pkg} value={pkg}>
            <pre className="overflow-auto p-4 font-mono text-[13px] text-zinc-100">
              {command}
            </pre>
          </TabsContent>
        ))}
      </Tabs>
      <CliCopyButton
        componentSource={commands[packageManager as keyof typeof commands]}
        className="top-1"
      />
    </div>
  );
}
