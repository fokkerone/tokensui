"use client";

import { useState } from "react";
import { ColorPicker } from "chromakit-react";
import type { ColorValue } from "chromakit-react";
import "chromakit-react/chromakit.css";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetBody,
  SheetFooter,
} from "@/registry/default/ui/sheet/base";
import { Input } from "@/registry/default/ui/input/base";
import { Button } from "@/registry/default/ui/button/base";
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

// A DTCG alias looks like {some-token-name}
const ALIAS_RE = /^\{(.+)\}$/;

function isAlias(value: string) {
  return ALIAS_RE.test(String(value));
}

/** True if the string is a directly renderable color (not a var() reference) */
function isRawColor(v: string) {
  return (
    v.startsWith("oklch") ||
    v.startsWith("#") ||
    v.startsWith("rgb") ||
    v.startsWith("hsl")
  );
}

/** Format chromakit's OKLCH object into a CSS oklch() string */
function toOklchString(oklch: ColorValue["oklch"]): string {
  const L = parseFloat(oklch.L.toFixed(4));
  const C = parseFloat(oklch.C.toFixed(4));
  const h = Number.isNaN(oklch.h) ? 0 : parseFloat(oklch.h.toFixed(2));
  return `oklch(${L} ${C} ${h})`;
}

// ─── Tier hierarchy for alias resolution ─────────────────────────────────────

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

// ─── ValueField ───────────────────────────────────────────────────────────────

interface ValueFieldProps {
  id: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  /** Token type — used to show the color picker for 'color' tokens */
  tokenType?: string;
  /** Alias candidates filtered by type, tier, and deduplicated by cssVar */
  aliasCandidates: TokenEntry[];
}

function ValueField({
  id,
  name,
  defaultValue,
  placeholder,
  tokenType,
  aliasCandidates,
}: ValueFieldProps) {
  const isColorToken = tokenType === "color";

  const [mode, setMode] = useState<"text" | "alias">(
    isAlias(defaultValue) ? "alias" : "text",
  );
  const [aliasValue, setAliasValue] = useState(
    isAlias(defaultValue) ? ALIAS_RE.exec(defaultValue)?.[1] ?? "" : "",
  );
  // Controlled value — only used (and kept in sync) for color tokens in text mode
  const [textValue, setTextValue] = useState(defaultValue);
  const [pickerOpen, setPickerOpen] = useState(false);

  // The color to preview in the swatch
  const previewColor =
    mode === "alias"
      ? (aliasCandidates.find((t) => t.cssVar === aliasValue)?.value ?? "")
      : (isColorToken ? textValue : defaultValue);

  const showSwatch = isRawColor(previewColor);
  // Only make the swatch clickable when in text mode and we have a real color
  const pickerEnabled = isColorToken && mode === "text" && showSwatch;

  // Group alias candidates by set for the dropdown
  const grouped = SET_ORDER.flatMap((set) => {
    const items = aliasCandidates.filter((t) => t.set === set);
    if (!items.length) return [];
    return [{ set, label: SET_DISPLAY_LABEL[set], items }];
  });

  function handlePickerChange(cv: ColorValue) {
    setTextValue(toOklchString(cv.oklch));
  }

  return (
    <div className="space-y-1.5">
      {/* Swatch + mode toggle */}
      <div className="flex items-center justify-between min-h-4">
        <div className="flex items-center gap-1.5">
          {showSwatch && (
            pickerEnabled ? (
              <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open color picker"
                    className="inline-block size-4 shrink-0 rounded border border-black/10 dark:border-white/10 cursor-pointer ring-offset-background transition-shadow hover:ring-2 hover:ring-ring hover:ring-offset-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                className="inline-block size-4 shrink-0 rounded border border-black/10 dark:border-white/10"
                style={{ backgroundColor: previewColor }}
              />
            )
          )}
        </div>
        <button
          type="button"
          className="text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMode((m) => (m === "text" ? "alias" : "text"))}
        >
          {mode === "alias" ? "Direktwert" : "Alias"}
        </button>
      </div>

      {/* Input area */}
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
                  No alias candidates available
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
                              className="inline-block size-3 shrink-0 rounded-sm border border-black/10 dark:border-white/10"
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
        // Controlled input for color tokens — stays in sync with the picker
        <Input
          id={id}
          name={name}
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          placeholder={placeholder}
          className="font-mono text-xs h-8"
        />
      ) : (
        // Uncontrolled for non-color tokens
        <Input
          id={id}
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="font-mono text-xs h-8"
        />
      )}
    </div>
  );
}

// ─── TokenEditSheet ───────────────────────────────────────────────────────────

interface TokenEditSheetProps {
  token: TokenEntry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cssVar: string, updates: TokenOverride) => void;
  onReset: (cssVar: string) => void;
  onDelete: (cssVar: string) => void;
  allTokens: TokenEntry[];
}

export function TokenEditSheet({
  token,
  open,
  onOpenChange,
  onSave,
  onReset,
  onDelete,
  allTokens,
}: TokenEditSheetProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!token) return null;

  const allowedSets = getAllowedAliasSets(token.set);

  const aliasCandidates = allTokens
    .filter(
      (t) =>
        t.type === token.type &&
        t.cssVar !== token.cssVar &&
        allowedSets.includes(t.set),
    )
    .filter((t, i, arr) => arr.findIndex((x) => x.cssVar === t.cssVar) === i);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token) return;
    const data = new FormData(e.currentTarget);
    const newCssVar = (data.get("newCssVar") as string).trim();
    const value = (data.get("value") as string).trim();
    const darkValue = (data.get("darkValue") as string).trim();
    onSave(token.cssVar, {
      newCssVar: newCssVar !== token.cssVar ? newCssVar : undefined,
      value: value || undefined,
      darkValue: darkValue || undefined,
    });
    onOpenChange(false);
  }

  function handleDelete() {
    if (!token) return;
    onDelete(token.cssVar);
    setConfirmDelete(false);
    onOpenChange(false);
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        setConfirmDelete(false);
        onOpenChange(v);
      }}
    >
      <SheetContent side="right" className="sm:max-w-md w-full">
        <SheetHeader>
          <SheetTitle>Token bearbeiten</SheetTitle>
          <p className="text-xs text-muted-foreground font-mono mt-1">
            --{token.displayName ?? token.cssVar}
          </p>
        </SheetHeader>

        <SheetBody>
          <form
            id="token-edit-form"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="token-name"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Name (CSS Variable)
              </label>
              <Input
                id="token-name"
                name="newCssVar"
                defaultValue={token.displayName ?? token.cssVar}
                className="font-mono text-xs h-8"
              />
            </div>

            {/* Meta */}
            <div className="flex gap-4">
              <div className="space-y-1">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                  Set
                </p>
                <p className="text-sm font-mono">{token.set}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                  Type
                </p>
                <p className="text-sm font-mono">{token.type}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                  Group
                </p>
                <p className="text-sm font-mono">{token.group}</p>
              </div>
            </div>

            {/* Light value */}
            <div className="space-y-1.5">
              <label
                htmlFor="token-value"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Light Value
              </label>
              <ValueField
                id="token-value"
                name="value"
                defaultValue={token.value}
                placeholder={token.value}
                tokenType={token.type}
                aliasCandidates={aliasCandidates}
              />
            </div>

            {/* Dark value */}
            <div className="space-y-1.5">
              <label
                htmlFor="token-dark-value"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Dark Value
              </label>
              <ValueField
                id="token-dark-value"
                name="darkValue"
                defaultValue={token.darkValue ?? ""}
                placeholder="Dark mode value (optional)"
                tokenType={token.type}
                aliasCandidates={aliasCandidates}
              />
            </div>
          </form>
        </SheetBody>

        <SheetFooter className="flex-col gap-2 pt-4">
          <div className="flex items-center justify-between w-full gap-2">
            <div className="flex gap-2">
              {token.isModified && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onReset(token.cssVar);
                    onOpenChange(false);
                  }}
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
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" form="token-edit-form" size="sm">
                Save
              </Button>
            </div>
          </div>

          {/* Delete zone */}
          <div className="w-full border-t border-border pt-3">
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
                    Nein
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={handleDelete}
                  >
                    Yes, delete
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
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
