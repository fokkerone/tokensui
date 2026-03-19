"use client";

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
import type { TokenEntry, TokenOverride } from "../types";

interface TokenEditSheetProps {
  token: TokenEntry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cssVar: string, updates: TokenOverride) => void;
  onReset: (cssVar: string) => void;
}

export function TokenEditSheet({
  token,
  open,
  onOpenChange,
  onSave,
  onReset,
}: TokenEditSheetProps) {
  if (!token) return null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token) return;
    const data = new FormData(e.currentTarget);
    const value = (data.get("value") as string).trim();
    const darkValue = (data.get("darkValue") as string).trim();
    onSave(token.cssVar, {
      value: value || undefined,
      darkValue: darkValue || undefined,
    });
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="sm:max-w-md w-full">
        <SheetHeader>
          <SheetTitle>Token bearbeiten</SheetTitle>
          <p className="text-xs text-muted-foreground font-mono mt-1">
            --{token.cssVar}
          </p>
        </SheetHeader>

        <SheetBody>
          <form id="token-edit-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Gruppe
              </label>
              <p className="text-sm font-mono">{token.group}</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Typ
              </label>
              <p className="text-sm font-mono">{token.type}</p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="token-value"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Light Value
              </label>
              <div className="flex items-center gap-2">
                {token.value.startsWith("oklch") && (
                  <span
                    className="inline-block size-5 shrink-0 rounded border border-black/10 dark:border-white/10"
                    style={{ backgroundColor: token.value }}
                  />
                )}
                <Input
                  id="token-value"
                  name="value"
                  defaultValue={token.value}
                  placeholder={token.value}
                  className="font-mono text-xs h-8"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="token-dark-value"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Dark Value
              </label>
              <div className="flex items-center gap-2">
                {token.darkValue?.startsWith("oklch") && (
                  <span
                    className="inline-block size-5 shrink-0 rounded border border-black/10 dark:border-white/10"
                    style={{ backgroundColor: token.darkValue }}
                  />
                )}
                <Input
                  id="token-dark-value"
                  name="darkValue"
                  defaultValue={token.darkValue ?? ""}
                  placeholder="Dark mode value (optional)"
                  className="font-mono text-xs h-8"
                />
              </div>
            </div>
          </form>
        </SheetBody>

        <SheetFooter className="gap-2 pt-4">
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
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
