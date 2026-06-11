"use client";

import { useCallback, useEffect, useState } from "react";
import type { Filter } from "@/registry/default/ui/filters";
import type { TokenEntry, TokenOverride, TokenOverrides } from "../types";

const STORAGE_KEY = "toui:token-overrides";
const LIVE_STYLE_ID = "toui-token-live-overrides";

// ─── Live DOM sync ────────────────────────────────────────────────────────────
//
// Injects a single <style> tag that overrides :root and .dark CSS variables
// in-browser. Changes are visible immediately without a page reload or any
// server/file writes. The tag is removed when the page unloads.

function syncOverridesToDOM(overrides: TokenOverrides) {
  if (typeof document === "undefined") return;

  const active = Object.entries(overrides).filter(([, ov]) => !ov.deleted);

  const lightLines = active
    .filter(([, ov]) => ov.value !== undefined)
    .map(([cssVar, ov]) => `  --${ov.newCssVar ?? cssVar}: ${ov.value};`)
    .join("\n");

  const darkLines = active
    .filter(([, ov]) => ov.darkValue !== undefined)
    .map(([cssVar, ov]) => `  --${ov.newCssVar ?? cssVar}: ${ov.darkValue};`)
    .join("\n");

  let css = "";
  if (lightLines) css += `:root {\n${lightLines}\n}\n`;
  if (darkLines) css += `.dark {\n${darkLines}\n}`;

  let el = document.getElementById(LIVE_STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = LIVE_STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = css;
}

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
  const [overrides, setOverrides] = useState<TokenOverrides>({});
  const [filters, setFilters] = useState<Filter[]>([]);
  const [editToken, setEditToken] = useState<TokenEntry | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOverrides(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  // Sync overrides → live <style> tag on every change
  useEffect(() => {
    syncOverridesToDOM(overrides);
  }, [overrides]);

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

  const saveOverride = useCallback(
    (cssVar: string, updates: TokenOverride) => {
      setOverrides((prev) => {
        const next = { ...prev, [cssVar]: { ...prev[cssVar], ...updates } };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    []
  );

  const resetOverride = useCallback((cssVar: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[cssVar];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const deleteToken = useCallback((cssVar: string) => {
    setOverrides((prev) => {
      const next = { ...prev, [cssVar]: { ...prev[cssVar], deleted: true } };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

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
