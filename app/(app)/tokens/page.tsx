import { readFileSync, readdirSync } from "fs";
import path from "path";
import { TokensPageClient } from "./tokens-page-client";
import { TokensManager } from "./tokens-manager";
import type { TokenEntry } from "./types";
import { buildTokenGraph } from "@/lib/token-graph";

// ─── DTCG token traversal ────────────────────────────────────────────────────

function traverse(
  obj: Record<string, unknown>,
  pathParts: string[],
  group: string,
  entries: TokenEntry[],
) {
  if ("$value" in obj) {
    const cssVar = pathParts.join("-");
    const darkValue = (
      obj.$extensions as { mode?: { dark?: string } } | undefined
    )?.mode?.dark;
    const isPalette = group === "palette";
    entries.push({
      cssVar,
      type: (obj.$type as string) ?? "unknown",
      value: obj.$value as string,
      darkValue,
      group,
      scale: isPalette
        ? pathParts.slice(0, -1).join("-") || pathParts[0]
        : undefined,
      step:
        isPalette && pathParts.length > 1
          ? pathParts[pathParts.length - 1]
          : undefined,
    });
    return;
  }

  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith("$") || typeof val !== "object" || val === null)
      continue;
    traverse(
      val as Record<string, unknown>,
      [...pathParts, key],
      group,
      entries,
    );
  }
}

function loadTokens(): TokenEntry[] {
  const dir = path.join(process.cwd(), "tokens");
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort((a, b) => {
      const order = [
        "colors", "spacing", "sizes", "breakpoints",
        "typography", "shadows", "motion", "effects", "palette",
      ];
      const ai = order.indexOf(a.replace(".json", ""));
      const bi = order.indexOf(b.replace(".json", ""));
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  const entries: TokenEntry[] = [];
  for (const file of files) {
    const group = file.replace(".json", "");
    const raw = JSON.parse(readFileSync(path.join(dir, file), "utf-8"));
    traverse(raw, [], group, entries);
  }
  return entries;
}

// ─── Page ────────────────────────────────────────────────────────────────────

export const metadata = { title: "Design Tokens" };

export default function TokensPage() {
  const tokens = loadTokens();
  const tokenGraph = buildTokenGraph();

  return (
    <div className="mx-auto max-w-8xl sm:px-6 lg:px-12 xl:px-16 px-2">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Design Tokens
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tokens.length} DTCG-konforme Tokens aus{" "}
            <code className="font-mono text-xs">tokens/*.json</code>
          </p>
        </div>
        <TokensPageClient />
      </div>

      <TokensManager initialTokens={tokens} tokenGraph={tokenGraph} />
    </div>
  );
}
