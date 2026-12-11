"use client";

import { useState } from "react";
import type { Filter } from "@/registry/default/ui/filters";
import type { TokenEntry, TokenOverride } from "../types";
import {
  deleteStandard,
  resetStandard,
  setStandard,
  useRoller,
} from "@/lib/themeroller/store";

// ─── Filter application ───────────────────────────────────────────────────────

function applyFilters(tokens: TokenEntry[], filters: Filter[]): TokenEntry[] {
  if (!filters.length) return tokens;
  return tokens.filter((token) =>
    filters.every(({ field, operator, values }) => {
      const v0 = String(values[0] ?? "").toLowerCase();
      switch (field) {
        case "group":
        case "type":
          if (!values.length) return true;
          return values.some((v) => String(v) === token[field as "group" | "type"]);
        case "cssVar":
          if (!v0) return true;
          if (operator === "not_contains") return !token.cssVar.toLowerCase().includes(v0);
          return token.cssVar.toLowerCase().includes(v0);
        case "value":
          if (!v0) return true;
          return String(token.value).toLowerCase().includes(v0);
        case "hasDark": {
          const hasDark = !!token.darkValue;
          const want = values[0] === true || values[0] === "true";
          return operator === "is_not" ? hasDark !== want : hasDark === want;
        }
        default:
          return true;
      }
    })
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTokenStore(initialTokens: TokenEntry[]) {
  // Overrides live in the shared themeroller store: persisted, and applied
  // site-wide by <ThemeRollerRuntime /> (no per-page <style> injection).
  const { standard: overrides } = useRoller();
  const [filters, setFilters] = useState<Filter[]>([]);
  const [editToken, setEditToken] = useState<TokenEntry | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Tokens with overrides applied (deleted tokens excluded)
  const tokens: TokenEntry[] = initialTokens
    .filter((t) => !overrides[t.cssVar]?.deleted)
    .map((t) => {
      const ov = overrides[t.cssVar];
      if (!ov) return t;
      return {
        ...t,
        value: ov.value ?? t.value,
        darkValue: ov.darkValue !== undefined ? ov.darkValue : t.darkValue,
        displayName: ov.newCssVar ?? undefined,
        isModified: true,
      };
    });

  const filteredTokens = applyFilters(tokens, filters);

  const saveOverride = (cssVar: string, updates: TokenOverride) =>
    setStandard(cssVar, updates, false);
  const resetOverride = resetStandard;
  const deleteToken = deleteStandard;

  function openEdit(token: TokenEntry) {
    setEditToken(token);
    setSheetOpen(true);
  }

  function closeEdit() {
    setEditToken(null);
    setSheetOpen(false);
  }

  return {
    tokens,
    filteredTokens,
    overrides,
    filters,
    setFilters,
    editToken,
    sheetOpen,
    setSheetOpen,
    openEdit,
    closeEdit,
    saveOverride,
    resetOverride,
    deleteToken,
  };
}
