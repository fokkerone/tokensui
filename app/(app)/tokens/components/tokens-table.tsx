"use client";

import type { TokenEntry } from "../types";

// ─── Type icon + preview helpers ─────────────────────────────────────────────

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
function formatLabel(v: string): string {
  const s = String(v);
  if (s.startsWith("#")) return "Hex";
  if (s.startsWith("oklch")) return "OKLCH";
  if (s.startsWith("rgb")) return "RGB";
  if (s.startsWith("hsl")) return "HSL";
  if (isAlias(s)) return "Alias";
  return "";
}

// ─── TypePreview: visual preview per token type ───────────────────────────────

function TypePreview({ type, value }: { type: string; value: string }) {
  const s = String(value);
  const t = type.toLowerCase();

  // Color: filled swatch
  if (t === "color") {
    if (isAlias(s)) {
      return (
        <span className="inline-flex items-center rounded border border-border bg-muted/40 px-1.5 py-0.5 text-[10px] text-blue-500 font-mono">
          alias
        </span>
      );
    }
    if (isRenderableColor(s)) {
      return (
        <span
          className="inline-block w-10 h-6 rounded-md border border-border/60 shadow-sm"
          style={{ backgroundColor: s }}
        />
      );
    }
    return <span className="inline-block w-10 h-6 rounded-md border border-dashed border-border bg-muted/30" />;
  }

  // Spacing / Dimension: horizontal bar showing relative size
  if (t === "spacing" || t === "dimension" || t === "sizing") {
    const num = parseFloat(s);
    const clamped = isNaN(num) ? 50 : Math.min(100, Math.max(8, (num / 64) * 100));
    return (
      <span className="inline-flex items-center gap-1 w-14">
        <span
          className="inline-block h-2 rounded-sm bg-primary/40"
          style={{ width: `${clamped}%`, minWidth: 4, maxWidth: 48 }}
        />
        <span className="text-[10px] text-muted-foreground font-mono shrink-0 tabular-nums">
          {isNaN(num) ? s : `${num}`}
        </span>
      </span>
    );
  }

  // Shadow: mini white box with shadow
  if (t === "shadow") {
    return (
      <span className="flex items-center justify-center w-14 h-6">
        <span
          className="inline-block w-6 h-4 rounded bg-background border border-border"
          style={{ boxShadow: "2px 2px 4px rgba(0,0,0,0.25)" }}
        />
      </span>
    );
  }

  // Font / typography: "Aa" text preview
  if (
    t.startsWith("font") ||
    t === "typography" ||
    t === "letter-spacing" ||
    t === "line-height"
  ) {
    return (
      <span className="inline-flex items-center justify-center w-10 h-6 rounded-md border border-border bg-muted/30">
        <span className="text-sm font-semibold text-foreground leading-none select-none">
          Aa
        </span>
      </span>
    );
  }

  // Border-radius / rounding
  if (t === "border-radius" || t.includes("radius")) {
    const num = parseFloat(s);
    const r = isNaN(num) ? 6 : Math.min(num, 16);
    return (
      <span className="flex items-center justify-center w-10 h-6">
        <span
          className="inline-block w-7 h-5 border-2 border-primary/50 bg-transparent"
          style={{ borderRadius: `${r}px` }}
        />
      </span>
    );
  }

  // Duration / cubic-bezier / easing: mini waveform
  if (t === "duration" || t === "cubic-bezier" || t === "easing" || t === "transition") {
    return (
      <span className="flex items-center justify-center w-10 h-6">
        <svg viewBox="0 0 28 14" className="w-7 h-4" fill="none">
          <path
            d="M2 12 C 6 12, 8 2, 14 2 S 22 12, 26 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-primary/60"
          />
        </svg>
      </span>
    );
  }

  // Number / string / other
  return (
    <span className="inline-block w-10 h-6 rounded-md border border-dashed border-border bg-muted/20" />
  );
}

// ─── TypeBadge: icon + label ──────────────────────────────────────────────────

const TYPE_COLORS: Record<string, string> = {
  color:         "bg-pink-500/10 text-pink-700 dark:text-pink-400",
  spacing:       "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  dimension:     "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  sizing:        "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  shadow:        "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  typography:    "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  "font-family": "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  "font-weight": "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  "font-size":   "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  duration:      "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  "cubic-bezier":"bg-amber-500/10 text-amber-700 dark:text-amber-400",
  string:        "bg-teal-500/10 text-teal-700 dark:text-teal-400",
  number:        "bg-orange-500/10 text-orange-700 dark:text-orange-400",
};

function TypeBadge({ type }: { type: string }) {
  const color = TYPE_COLORS[type.toLowerCase()] ?? "bg-muted text-muted-foreground";
  return (
    <span
      className={[
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-medium font-mono",
        color,
      ].join(" ")}
    >
      {type}
    </span>
  );
}

// ─── Value cell ───────────────────────────────────────────────────────────────

function ValueCell({ value, muted }: { value: string; muted?: boolean }) {
  const s = String(value);
  if (!s) return <span className="text-muted-foreground/30">—</span>;

  const label = formatLabel(s);
  const isAliasVal = isAlias(s);

  return (
    <span
      className={[
        "flex items-center gap-1.5 font-mono text-xs",
        muted ? "text-muted-foreground" : "",
      ].join(" ")}
    >
      {label && !isAliasVal && (
        <span className="text-muted-foreground/50 shrink-0">{label}</span>
      )}
      {isAliasVal ? (
        <span className="text-blue-500/80">{s}</span>
      ) : (
        <span className="truncate max-w-[160px]">{s}</span>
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
        flat ? "overflow-auto" : "rounded-xl border border-border overflow-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <table className="w-full text-sm">
        <thead className="sticky top-0 z-10">
          <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Name</th>
            <th className="px-4 py-2.5 font-medium w-20">Type</th>
            <th className="px-4 py-2.5 font-medium w-28">Group</th>
            <th className="px-4 py-2.5 font-medium w-20">Preview</th>
            <th className="px-4 py-2.5 font-medium">Light</th>
            <th className="px-4 py-2.5 font-medium">Dark</th>
            <th className="px-2 py-2.5 font-medium w-8" />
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
                  isSelected ? "bg-accent/60" : "hover:bg-muted/30",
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
                    <span className="truncate max-w-[180px]">
                      --{token.displayName ?? token.cssVar}
                    </span>
                  </span>
                </td>

                {/* Type badge */}
                <td className="px-4 py-2.5">
                  <TypeBadge type={token.type} />
                </td>

                {/* Group */}
                <td className="px-4 py-2.5">
                  <span className="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground truncate max-w-[96px]">
                    {token.group}
                  </span>
                </td>

                {/* Preview */}
                <td className="px-4 py-2">
                  <TypePreview type={token.type} value={token.value} />
                </td>

                {/* Light value */}
                <td className="px-4 py-2.5">
                  <ValueCell value={token.value} />
                </td>

                {/* Dark value */}
                <td className="px-4 py-2.5">
                  <ValueCell value={token.darkValue ?? ""} muted />
                </td>

                {/* Delete */}
                <td className="px-2 py-2.5">
                  <span className="flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors rounded"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(token.cssVar);
                      }}
                      aria-label={`Delete ${token.cssVar}`}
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
