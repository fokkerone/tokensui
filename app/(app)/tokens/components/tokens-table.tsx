"use client";

import { Trash2 } from "lucide-react";
import type { TokenEntry } from "../types";

interface TokensTableProps {
  tokens: TokenEntry[];
  onEdit: (token: TokenEntry) => void;
  onDelete: (cssVar: string) => void;
  className?: string;
  /** Removes outer border/rounded so the table sits flush inside a parent container */
  flat?: boolean;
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

function SourceFileCell({ path: filePath }: { path: string }) {
  const slash = filePath.lastIndexOf('/')
  const dir = slash >= 0 ? filePath.slice(0, slash + 1) : ''
  const file = slash >= 0 ? filePath.slice(slash + 1) : filePath
  return (
    <span
      className="inline-flex items-center gap-0 rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground max-w-44 truncate"
      title={`tokens/${filePath}`}
    >
      {dir && <span className="opacity-50">{dir}</span>}
      <span>{file}</span>
    </span>
  )
}

function ValueCell({ value }: { value: string }) {
  const str = String(value);
  const isAlias = /^\{.+\}$/.test(str);
  return (
    <span className="flex items-center gap-1.5">
      {!isAlias && <ColorSwatch value={str} />}
      {isAlias ? (
        <span className="text-blue-500/80 font-mono">{str}</span>
      ) : (
        <span className="truncate max-w-50">{str}</span>
      )}
    </span>
  );
}

export function TokensTable({ tokens, onEdit, onDelete, className, flat }: TokensTableProps) {
  if (tokens.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">
        No tokens found.
      </div>
    );
  }

  return (
    <div className={[flat ? 'overflow-auto' : 'rounded-xl border border-border overflow-auto', className].filter(Boolean).join(' ')}>
      <table className="w-full text-sm">
        <thead className="sticky top-0 z-10">
          <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
            <th className="px-4 py-2.5 font-medium w-52">CSS Variable</th>
            <th className="px-4 py-2.5 font-medium w-24">Group</th>
            <th className="px-4 py-2.5 font-medium w-20">Type</th>
            <th className="px-4 py-2.5 font-medium">Light</th>
            <th className="px-4 py-2.5 font-medium">Dark</th>
            <th className="px-4 py-2.5 font-medium w-48">File</th>
            <th className="px-4 py-2.5 font-medium w-20" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tokens.map((token) => (
            <tr
              key={`${token.sourceFile}:${token.cssVar}`}
              className="hover:bg-muted/20 transition-colors cursor-pointer group"
              onClick={() => onEdit(token)}
            >
              <td className="px-4 py-2.5 font-mono text-xs">
                <span className="flex items-center gap-1.5">
                  {token.isModified && (
                    <span
                      className="inline-block size-1.5 rounded-full bg-blue-500 shrink-0"
                    title="Modified"
                    />
                  )}
                  --{token.displayName ?? token.cssVar}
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
              <td className="px-4 py-2.5 font-mono text-[11px]">
                <SourceFileCell path={token.sourceFile} />
              </td>
              <td className="px-4 py-2.5">
                <span className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors px-1 py-0.5"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(token);
                    }}
                    aria-label={`Edit token ${token.cssVar}`}
                  >
                    Edit
                  </button>
                  <button
                    className="p-0.5 text-muted-foreground hover:text-destructive transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(token.cssVar);
                    }}
                    aria-label={`Delete token ${token.cssVar}`}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
