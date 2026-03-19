"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetBody,
  SheetFooter,
} from "@/registry/default/ui/sheet/radix";
import { Input } from "@/registry/default/ui/input/radix";
import { Button } from "@/registry/default/ui/button/radix";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select/radix";
import type { TokenEntry, TokenOverride } from "../types";

// A DTCG alias looks like {some-token-name}
const ALIAS_RE = /^\{(.+)\}$/;

function isAlias(value: string) {
  return ALIAS_RE.test(String(value));
}

interface ValueFieldProps {
  id: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  /** All tokens of the same type for alias selection */
  sameTypeTokens: TokenEntry[];
}

function ValueField({
  id,
  name,
  defaultValue,
  placeholder,
  sameTypeTokens,
}: ValueFieldProps) {
  const [mode, setMode] = useState<"text" | "alias">(
    isAlias(defaultValue) ? "alias" : "text"
  );
  const [aliasValue, setAliasValue] = useState(
    isAlias(defaultValue) ? ALIAS_RE.exec(defaultValue)?.[1] ?? "" : ""
  );

  const currentColor =
    mode === "text"
      ? defaultValue
      : aliasValue
      ? sameTypeTokens.find((t) => t.cssVar === aliasValue)?.value ?? ""
      : "";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {currentColor &&
            (currentColor.startsWith("oklch") ||
              currentColor.startsWith("#") ||
              currentColor.startsWith("rgb")) && (
              <span
                className="inline-block size-4 shrink-0 rounded border border-black/10 dark:border-white/10"
                style={{ backgroundColor: currentColor }}
              />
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

      {mode === "alias" ? (
        <>
          {/* hidden input carries the {ref} value for form submission */}
          <input
            type="hidden"
            name={name}
            value={aliasValue ? `{${aliasValue}}` : ""}
          />
          <Select value={aliasValue} onValueChange={setAliasValue}>
            <SelectTrigger id={id} className="font-mono text-xs h-8 w-full">
              <SelectValue placeholder="Token auswählen…" />
            </SelectTrigger>
            <SelectContent className="max-h-72 font-mono text-xs">
              {sameTypeTokens.map((t) => (
                <SelectItem key={t.cssVar} value={t.cssVar}>
                  <span className="flex items-center gap-2">
                    {(t.value.startsWith("oklch") ||
                      t.value.startsWith("#") ||
                      t.value.startsWith("rgb")) && (
                      <span
                        className="inline-block size-3 shrink-0 rounded-sm border border-black/10 dark:border-white/10"
                        style={{ backgroundColor: t.value }}
                      />
                    )}
                    {t.displayName ?? t.cssVar}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      ) : (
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

  const sameTypeTokens = allTokens.filter(
    (t) => t.type === token.type && t.cssVar !== token.cssVar
  );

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
          <form id="token-edit-form" onSubmit={handleSubmit} className="space-y-5">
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
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Gruppe</p>
                <p className="text-sm font-mono">{token.group}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Typ</p>
                <p className="text-sm font-mono">{token.type}</p>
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
                sameTypeTokens={sameTypeTokens}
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
                sameTypeTokens={sameTypeTokens}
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
                  Zurücksetzen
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
                Abbrechen
              </Button>
              <Button type="submit" form="token-edit-form" size="sm">
                Speichern
              </Button>
            </div>
          </div>

          {/* Delete zone */}
          <div className="w-full border-t border-border pt-3">
            {confirmDelete ? (
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-destructive">Wirklich löschen?</p>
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
                    Ja, löschen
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
                Token löschen
              </Button>
            )}
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
