import { readFileSync, readdirSync } from "fs";
import path from "path";
import { TokensPageClient } from "./tokens-page-client";

// ─── DTCG token traversal ────────────────────────────────────────────────────

export interface TokenEntry {
  cssVar: string;
  type: string;
  value: string;
  darkValue?: string;
  group: string;
}

function traverse(
  obj: Record<string, unknown>,
  pathParts: string[],
  group: string,
  entries: TokenEntry[]
) {
  if ("$value" in obj) {
    const cssVar = pathParts.join("-");
    const darkValue = (
      obj.$extensions as { mode?: { dark?: string } } | undefined
    )?.mode?.dark;
    entries.push({
      cssVar,
      type: (obj.$type as string) ?? "unknown",
      value: obj.$value as string,
      darkValue,
      group,
    });
    return;
  }

  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith("$") || typeof val !== "object" || val === null) continue;
    traverse(val as Record<string, unknown>, [...pathParts, key], group, entries);
  }
}

function loadTokens(): TokenEntry[] {
  const dir = path.join(process.cwd(), "tokens");
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  const entries: TokenEntry[] = [];

  for (const file of files) {
    const group = file.replace(".json", "");
    const raw = JSON.parse(readFileSync(path.join(dir, file), "utf-8"));
    traverse(raw, [], group, entries);
  }

  return entries;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export const metadata = { title: "Design Tokens" };

export default function TokensPage() {
  const tokens = loadTokens();

  const groups = Array.from(new Set(tokens.map((t) => t.group)));

  return (
    <div className="container mx-auto px-6 py-12 max-w-7xl">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Design Tokens</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tokens.length} DTCG-konforme Tokens aus{" "}
            <code className="font-mono text-xs">tokens/*.json</code>
          </p>
        </div>
        <TokensPageClient />
      </div>

      <div className="space-y-10">
        {groups.map((group) => {
          const groupTokens = tokens.filter((t) => t.group === group);
          return (
            <section key={group}>
              <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                {group}
                <span className="ml-2 font-normal normal-case tracking-normal text-muted-foreground/60">
                  ({groupTokens.length})
                </span>
              </h2>

              <div className="rounded-xl border border-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
                      <th className="px-4 py-2.5 font-medium w-[220px]">CSS Variable</th>
                      <th className="px-4 py-2.5 font-medium w-[90px]">Type</th>
                      <th className="px-4 py-2.5 font-medium">Light</th>
                      <th className="px-4 py-2.5 font-medium">Dark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {groupTokens.map((token) => (
                      <tr
                        key={token.cssVar}
                        className="hover:bg-muted/20 transition-colors"
                      >
                        <td className="px-4 py-2.5 font-mono text-xs text-foreground">
                          --{token.cssVar}
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                            {token.type}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 font-mono text-xs text-foreground">
                          <ColorPreview value={token.value} />
                        </td>
                        <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">
                          {token.darkValue ? (
                            <ColorPreview value={token.darkValue} />
                          ) : (
                            <span className="text-muted-foreground/40">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

// ─── Color preview swatch ─────────────────────────────────────────────────────

function ColorPreview({ value }: { value: string }) {
  const isOklch = value.startsWith("oklch");
  const isVar = value.startsWith("var(") || value.startsWith("--alpha(");
  const isCalc = value.startsWith("calc(");

  return (
    <span className="flex items-center gap-2">
      {isOklch && (
        <span
          className="inline-block size-3.5 shrink-0 rounded-sm border border-black/10 dark:border-white/10"
          style={{ backgroundColor: value }}
        />
      )}
      {isVar && (
        <span className="inline-block size-3.5 shrink-0 rounded-sm border border-dashed border-border opacity-50" />
      )}
      {isCalc && (
        <span className="inline-block size-3.5 shrink-0 rounded-sm border border-dashed border-border opacity-50" />
      )}
      {value}
    </span>
  );
}
