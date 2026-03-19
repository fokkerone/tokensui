"use client";

import type { TokenEntry } from "../types";

interface TokensTableProps {
  tokens: TokenEntry[];
  onEdit: (token: TokenEntry) => void;
}

function ColorSwatch({ value }: { value: string }) {
  const str = String(value);
  if (!str.startsWith("oklch") && !str.startsWith("#") && !str.startsWith("rgb")) {
    return null;
  }
  return (
    <span
      className="inline-block size-3.5 shrink-0 rounded-sm border border-black/10 dark:border-white/10"
      style={{ backgroundColor: str }}
    />
  );
}

function ValueCell({ value }: { value: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <ColorSwatch value={value} />
      <span className="truncate max-w-[200px]">{value}</span>
    </span>
  );
}

export function TokensTable({ tokens, onEdit }: TokensTableProps) {
  if (tokens.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">
        Keine Tokens gefunden.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
            <th className="px-4 py-2.5 font-medium w-52">CSS Variable</th>
            <th className="px-4 py-2.5 font-medium w-24">Gruppe</th>
            <th className="px-4 py-2.5 font-medium w-20">Typ</th>
            <th className="px-4 py-2.5 font-medium">Light</th>
            <th className="px-4 py-2.5 font-medium">Dark</th>
            <th className="px-4 py-2.5 font-medium w-16" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tokens.map((token) => (
            <tr
              key={token.cssVar}
              className="hover:bg-muted/20 transition-colors cursor-pointer"
              onClick={() => onEdit(token)}
            >
              <td className="px-4 py-2.5 font-mono text-xs">
                <span className="flex items-center gap-1.5">
                  {token.isModified && (
                    <span
                      className="inline-block size-1.5 rounded-full bg-blue-500 shrink-0"
                      title="Geändert"
                    />
                  )}
                  --{token.cssVar}
                </span>
              </td>
              <td className="px-4 py-2.5">
                <span className="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {token.group}
                </span>
              </td>
              <td className="px-4 py-2.5">
                <span className="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {token.type}
                </span>
              </td>
              <td className="px-4 py-2.5 font-mono text-xs">
                <ValueCell value={token.value} />
              </td>
              <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">
                {token.darkValue ? (
                  <ValueCell value={token.darkValue} />
                ) : (
                  <span className="text-muted-foreground/30">—</span>
                )}
              </td>
              <td className="px-4 py-2.5 text-right">
                <button
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors px-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(token);
                  }}
                  aria-label={`Token ${token.cssVar} bearbeiten`}
                >
                  Bearbeiten
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
