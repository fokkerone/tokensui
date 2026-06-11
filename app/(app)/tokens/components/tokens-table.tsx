"use client";

import type { TokenEntry } from "../types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function isRenderableColor(v: string) {
  const s = String(v);
  return (
    s.startsWith("oklch") ||
    s.startsWith("#") ||
    s.startsWith("rgb") ||
    s.startsWith("hsl")
  );
}

function isAlias(v: string) {
  return /^\{.+\}$/.test(String(v));
}

/** Short format label for the value column */
function formatLabel(v: string): string {
  const s = String(v);
  if (s.startsWith("#")) return "Hex";
  if (s.startsWith("oklch")) return "OKLCH";
  if (s.startsWith("rgb")) return "RGB";
  if (s.startsWith("hsl")) return "HSL";
  if (isAlias(s)) return "Alias";
  return "";
}

// ─── Preview swatch ───────────────────────────────────────────────────────────

function PreviewSwatch({ value }: { value: string }) {
  if (isAlias(value)) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] text-blue-500 font-mono bg-blue-500/5">
        alias
      </span>
    );
  }
  if (!isRenderableColor(value)) {
    return (
      <span className="inline-block w-10 h-6 rounded-md border border-border bg-muted/40" />
    );
  }
  return (
    <span
      className="inline-block w-10 h-6 rounded-md border border-border/60 shadow-sm"
      style={{ backgroundColor: value }}
    />
  );
}

// ─── Value cell ───────────────────────────────────────────────────────────────

function ValueCell({ value, muted }: { value: string; muted?: boolean }) {
  const s = String(value);
  if (!s) return <span className="text-muted-foreground/30">—</span>;

  const label = formatLabel(s);
  const isAliasVal = isAlias(s);

  return (
    <span className={["flex items-center gap-1.5 font-mono text-xs", muted ? "text-muted-foreground" : ""].join(" ")}>
      {label && !isAliasVal && (
        <span className="text-muted-foreground/60 shrink-0">{label}</span>
      )}
      {isAliasVal ? (
        <span className="text-blue-500/80">{s}</span>
      ) : (
        <span className="truncate max-w-[180px]">{s}</span>
      )}
    </span>
  );
}

// ─── TokensTable ─────────────────────────────────────────────────────────────

interface TokensTableProps {
  tokens: TokenEntry[];
  onEdit: (token: TokenEntry) => void;
  onDelete: (cssVar: string) => void;
  selectedCssVar?: string;
  className?: string;
  flat?: boolean;
}

export function TokensTable({
  tokens,
  onEdit,
  onDelete,
  selectedCssVar,
  className,
  flat,
}: TokensTableProps) {
  if (tokens.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">
        No tokens found.
      </div>
    );
  }

  return (
    <div
      className={[
        flat
          ? "overflow-auto"
          : "rounded-xl border border-border overflow-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <table className="w-full text-sm">
        <thead className="sticky top-0 z-10">
          <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Name</th>
            <th className="px-4 py-2.5 font-medium w-16">Preview</th>
            <th className="px-4 py-2.5 font-medium">Light</th>
            <th className="px-4 py-2.5 font-medium">Dark</th>
            <th className="px-4 py-2.5 font-medium w-8" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tokens.map((token) => {
            const isSelected = token.cssVar === selectedCssVar;
            return (
              <tr
                key={`${token.sourceFile}:${token.cssVar}`}
                className={[
                  "transition-colors cursor-pointer group",
                  isSelected
                    ? "bg-accent/60"
                    : "hover:bg-muted/30",
                ].join(" ")}
                onClick={() => onEdit(token)}
              >
                {/* Name */}
                <td className="px-4 py-2.5 font-mono text-xs">
                  <span className="flex items-center gap-1.5">
                    {token.isModified && (
                      <span
                        className="inline-block size-1.5 rounded-full bg-blue-500 shrink-0"
                        title="Modified"
                      />
                    )}
                    <span className="truncate max-w-[200px]">
                      --{token.displayName ?? token.cssVar}
                    </span>
                  </span>
                </td>

                {/* Preview */}
                <td className="px-4 py-2">
                  <PreviewSwatch value={token.value} />
                </td>

                {/* Light value */}
                <td className="px-4 py-2.5">
                  <ValueCell value={token.value} />
                </td>

                {/* Dark value */}
                <td className="px-4 py-2.5">
                  <ValueCell value={token.darkValue ?? ""} muted />
                </td>

                {/* Delete action */}
                <td className="px-2 py-2.5">
                  <span className="flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors rounded"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(token.cssVar);
                      }}
                      aria-label={`Delete token ${token.cssVar}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
