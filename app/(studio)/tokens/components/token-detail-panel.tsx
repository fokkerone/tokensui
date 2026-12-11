"use client";

import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { ColorPicker } from "chromakit-react";
import type { ColorValue } from "chromakit-react";
import "chromakit-react/chromakit.css";
import { Button } from "@/registry/default/ui/button/base";
import { Input } from "@/registry/default/ui/input/base";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select/base";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover/base";
import type { TokenEntry, TokenOverride, TokenSet } from "../types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const ALIAS_RE = /^\{(.+)\}$/;
function isAlias(v: string) {
  return ALIAS_RE.test(String(v));
}
function isRawColor(v: string) {
  return (
    v.startsWith("oklch") ||
    v.startsWith("#") ||
    v.startsWith("rgb") ||
    v.startsWith("hsl")
  );
}
function toOklchString(oklch: ColorValue["oklch"]): string {
  const L = parseFloat(oklch.L.toFixed(4));
  const C = parseFloat(oklch.C.toFixed(4));
  const h = Number.isNaN(oklch.h) ? 0 : parseFloat(oklch.h.toFixed(2));
  return `oklch(${L} ${C} ${h})`;
}

const TIER_LEVEL: Record<TokenSet, number> = {
  base: 1,
  semantic: 2,
  component: 3,
  theme: 4,
};
const SET_DISPLAY_LABEL: Record<TokenSet, string> = {
  base: "Base",
  semantic: "Semantic",
  component: "Component",
  theme: "Theme",
};
const SET_ORDER: TokenSet[] = ["base", "semantic", "component", "theme"];

function getAllowedAliasSets(tokenSet: TokenSet): TokenSet[] {
  const level = TIER_LEVEL[tokenSet];
  return (Object.keys(TIER_LEVEL) as TokenSet[]).filter(
    (s) => TIER_LEVEL[s] === level || TIER_LEVEL[s] === level - 1,
  );
}

// ─── ColorPreviewBanner ───────────────────────────────────────────────────────

function ColorPreviewBanner({ value }: { value: string }) {
  const isColor = isRawColor(value);
  const isAliasVal = isAlias(value);

  if (isAliasVal) {
    return (
      <div className="w-full h-40 flex items-center justify-center bg-muted/30 border-b border-border">
        <span className="text-xs font-mono text-blue-500">{value}</span>
      </div>
    );
  }

  if (isColor) {
    return (
      <div
        className="w-full h-40 border-b border-border"
        style={{ backgroundColor: value }}
      />
    );
  }

  // Non-color token: show value as text on neutral bg
  return (
    <div className="w-full h-40 flex items-center justify-center bg-muted/20 border-b border-border px-6">
      <span className="font-mono text-sm text-center text-muted-foreground break-all">
        {value}
      </span>
    </div>
  );
}

// ─── ValueEditField ───────────────────────────────────────────────────────────

interface ValueEditFieldProps {
  id: string;
  name: string;
  defaultValue: string;
  tokenType?: string;
  aliasCandidates: TokenEntry[];
  onValueChange?: (v: string) => void;
}

function ValueEditField({
  id,
  name,
  defaultValue,
  tokenType,
  aliasCandidates,
  onValueChange,
}: ValueEditFieldProps) {
  const isColorToken = tokenType === "color";
  const [mode, setMode] = useState<"text" | "alias">(
    isAlias(defaultValue) ? "alias" : "text",
  );
  const [aliasValue, setAliasValue] = useState(
    isAlias(defaultValue) ? (ALIAS_RE.exec(defaultValue)?.[1] ?? "") : "",
  );
  const [textValue, setTextValue] = useState(defaultValue);
  const [pickerOpen, setPickerOpen] = useState(false);

  const previewColor =
    mode === "alias"
      ? (aliasCandidates.find((t) => t.cssVar === aliasValue)?.value ?? "")
      : isColorToken
        ? textValue
        : defaultValue;

  const showSwatch = isRawColor(previewColor);
  const pickerEnabled = isColorToken && mode === "text" && showSwatch;

  const grouped = SET_ORDER.flatMap((set) => {
    const items = aliasCandidates.filter((t) => t.set === set);
    if (!items.length) return [];
    return [{ set, label: SET_DISPLAY_LABEL[set], items }];
  });

  function handlePickerChange(cv: ColorValue) {
    const v = toOklchString(cv.oklch);
    setTextValue(v);
    onValueChange?.(v);
  }

  function handleTextChange(v: string) {
    setTextValue(v);
    onValueChange?.(v);
  }

  return (
    <div className="space-y-2">
      {/* Swatch + alias toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showSwatch &&
            (pickerEnabled ? (
              <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open color picker"
                    className="inline-block size-5 shrink-0 rounded border border-black/15 dark:border-white/15 cursor-pointer hover:ring-2 hover:ring-ring hover:ring-offset-1 focus-visible:outline-none"
                    style={{ backgroundColor: previewColor }}
                  />
                </PopoverTrigger>
                <PopoverContent
                  side="left"
                  align="start"
                  sideOffset={12}
                  className="w-auto p-0 border-none shadow-xl bg-transparent"
                >
                  <ColorPicker
                    value={textValue}
                    onChange={handlePickerChange}
                    formats={["oklch", "hex", "hsl", "rgb"]}
                    showAlpha={false}
                    enableHistory
                    width={280}
                    height={160}
                  />
                </PopoverContent>
              </Popover>
            ) : (
              <span
                className="inline-block size-5 shrink-0 rounded border border-black/15 dark:border-white/15"
                style={{ backgroundColor: previewColor }}
              />
            ))}
        </div>
        <button
          type="button"
          className="text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMode((m) => (m === "text" ? "alias" : "text"))}
        >
          {mode === "alias" ? "Direct value" : "Use alias"}
        </button>
      </div>

      {/* Input */}
      {mode === "alias" ? (
        <>
          <input
            type="hidden"
            name={name}
            value={aliasValue ? `{${aliasValue}}` : ""}
          />
          <Select value={aliasValue} onValueChange={(v) => v !== null && setAliasValue(v)}>
            <SelectTrigger id={id} className="font-mono text-xs h-8 w-full">
              <SelectValue placeholder="Select token…" />
            </SelectTrigger>
            <SelectContent className="max-h-72 font-mono text-xs">
              {grouped.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  No alias candidates
                </div>
              ) : (
                grouped.map(({ set, label, items }) => (
                  <SelectGroup key={set}>
                    <SelectLabel className="ps-2 py-1 text-[10px] uppercase tracking-widest text-muted-foreground/60">
                      {label}
                    </SelectLabel>
                    {items.map((t) => (
                      <SelectItem key={t.cssVar} value={t.cssVar}>
                        <span className="flex items-center gap-2">
                          {isRawColor(t.value) && (
                            <span
                              className="inline-block size-3 shrink-0 rounded-sm border border-black/10"
                              style={{ backgroundColor: t.value }}
                            />
                          )}
                          {t.displayName ?? t.cssVar}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                ))
              )}
            </SelectContent>
          </Select>
        </>
      ) : isColorToken ? (
        <Input
          id={id}
          name={name}
          value={textValue}
          onChange={(e) => handleTextChange(e.target.value)}
          className="font-mono text-xs h-8"
        />
      ) : (
        <Input
          id={id}
          name={name}
          defaultValue={defaultValue}
          className="font-mono text-xs h-8"
        />
      )}
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-sm text-muted-foreground w-28 shrink-0">{label}</span>
      <span className="text-sm text-foreground font-medium break-all">{value}</span>
    </div>
  );
}

// ─── TokenDetailPanel ─────────────────────────────────────────────────────────

interface TokenDetailPanelProps {
  token: TokenEntry | null;
  onClose: () => void;
  onSave: (cssVar: string, updates: TokenOverride) => void;
  onReset: (cssVar: string) => void;
  onDelete: (cssVar: string) => void;
  allTokens: TokenEntry[];
}

export function TokenDetailPanel({
  token,
  onClose,
  onSave,
  onReset,
  onDelete,
  allTokens,
}: TokenDetailPanelProps) {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [lightValue, setLightValue] = useState(token?.value ?? "");

  // Reset local state when token changes
  const [lastCssVar, setLastCssVar] = useState(token?.cssVar ?? "");
  if (token && token.cssVar !== lastCssVar) {
    setLastCssVar(token.cssVar);
    setLightValue(token.value);
    setConfirmDelete(false);
    setMode("light");
  }

  if (!token) return null;

  const previewValue = mode === "dark" ? (token.darkValue ?? token.value) : lightValue;

  const allowedSets = getAllowedAliasSets(token.set);
  const aliasCandidates = allTokens
    .filter(
      (t) =>
        t.type === token.type &&
        t.cssVar !== token.cssVar &&
        allowedSets.includes(t.set),
    )
    .filter((t, i, arr) => arr.findIndex((x) => x.cssVar === t.cssVar) === i);

  // Breadcrumb: "semantic / colors" style
  const breadcrumb = token.sourceFile
    .replace(".json", "")
    .replace(/\//g, " / ");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const newCssVar = (data.get("newCssVar") as string | null)?.trim() ?? "";
    const value = (data.get("value") as string | null)?.trim() ?? "";
    const darkValue = (data.get("darkValue") as string | null)?.trim() ?? "";
    onSave(token!.cssVar, {
      newCssVar: newCssVar !== token!.cssVar ? newCssVar : undefined,
      value: value || undefined,
      darkValue: darkValue || undefined,
    });
  }

  function handleDelete() {
    onDelete(token!.cssVar);
    setConfirmDelete(false);
    onClose();
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* ── Color preview banner ── */}
      <div className="relative shrink-0">
        <ColorPreviewBanner value={previewValue} />
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 flex items-center justify-center size-7 rounded-full bg-background/80 backdrop-blur-sm border border-border text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="size-3.5" />
        </button>
        {/* Light/Dark toggle */}
        {token.darkValue && (
          <div className="absolute bottom-3 left-3 flex items-center rounded-full bg-background/80 backdrop-blur-sm border border-border text-xs font-medium overflow-hidden">
            <button
              type="button"
              onClick={() => setMode("light")}
              className={[
                "px-3 py-1 transition-colors",
                mode === "light"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setMode("dark")}
              className={[
                "px-3 py-1 transition-colors",
                mode === "dark"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              Dark
            </button>
          </div>
        )}
      </div>

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto">
        {/* Header: breadcrumb + name */}
        <div className="px-5 pt-4 pb-4 border-b border-border">
          <p className="text-xs text-muted-foreground mb-1">{breadcrumb}</p>
          <h2 className="text-xl font-semibold leading-tight">
            {token.displayName ?? token.cssVar}
          </h2>
          <p className="text-xs font-mono text-muted-foreground mt-1">
            --{token.cssVar}
          </p>
        </div>

        {/* Edit form */}
        <form
          id="token-detail-form"
          onSubmit={handleSubmit}
          className="px-5 divide-y divide-border"
        >
          {/* Values section */}
          <div className="py-4 space-y-4">
            <Section title="Values">
              {/* Light value */}
              <div className="space-y-1.5">
                <label
                  htmlFor="detail-value"
                  className="text-xs text-muted-foreground"
                >
                  Light
                </label>
                <ValueEditField
                  id="detail-value"
                  name="value"
                  defaultValue={token.value}
                  tokenType={token.type}
                  aliasCandidates={aliasCandidates}
                  onValueChange={setLightValue}
                />
              </div>

              {/* Dark value */}
              <div className="space-y-1.5">
                <label
                  htmlFor="detail-dark-value"
                  className="text-xs text-muted-foreground"
                >
                  Dark
                </label>
                <ValueEditField
                  id="detail-dark-value"
                  name="darkValue"
                  defaultValue={token.darkValue ?? ""}
                  tokenType={token.type}
                  aliasCandidates={aliasCandidates}
                />
              </div>
            </Section>
          </div>

          {/* Information section */}
          <div className="py-4 space-y-3">
            <Section title="Information">
              <InfoRow label="Set" value={
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full bg-primary/60" />
                  {SET_DISPLAY_LABEL[token.set]}
                </span>
              } />
              <InfoRow label="Type" value={token.type} />
              <InfoRow label="Subset" value={token.subset} />
              <InfoRow
                label="Source"
                value={
                  <span className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {token.sourceFile}
                  </span>
                }
              />
              {token.isModified && (
                <InfoRow
                  label="Status"
                  value={
                    <span className="flex items-center gap-1.5 text-blue-500">
                      <span className="inline-block size-1.5 rounded-full bg-blue-500" />
                      Modified
                    </span>
                  }
                />
              )}
            </Section>
          </div>

          {/* Extensions section */}
          <div className="py-4">
            <Section title="Extensions">
              <p className="text-xs text-muted-foreground mb-2">
                DTCG token extensions and metadata.
              </p>
              <pre className="rounded-lg border border-border bg-muted/40 px-3 py-2.5 text-[11px] font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(
                  {
                    $extensions: {
                      mode: token.darkValue ? { dark: token.darkValue } : {},
                      set: token.set,
                      subset: token.subset,
                    },
                  },
                  null,
                  2,
                )}
              </pre>
            </Section>
          </div>
        </form>
      </div>

      {/* ── Footer actions ── */}
      <div className="shrink-0 border-t border-border px-5 py-3 space-y-2">
        {/* Save / Reset / Cancel */}
        <div className="flex items-center justify-between gap-2">
          <div>
            {token.isModified && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onReset(token.cssVar)}
              >
                Reset
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" form="token-detail-form" size="sm">
              Save
            </Button>
          </div>
        </div>

        {/* Delete */}
        <div className="pt-1 border-t border-border">
          {confirmDelete ? (
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-destructive">Really delete?</p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </div>
            </div>
          ) : (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="w-full"
              onClick={() => setConfirmDelete(true)}
            >
              Delete token
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
