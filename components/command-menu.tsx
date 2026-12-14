"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/base";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command/base";
type DialogProps = { open?: boolean; onOpenChange?: (open: boolean) => void };
import { File, Search, Undo2 } from "lucide-react";
import { sitemapConfig } from "@/config/sitemap";
import { trackEvent } from "@/lib/analytics";

interface CommandMenuProps extends DialogProps {
  className?: string;
}
export function CommandMenu({ className, ...props }: CommandMenuProps) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return;
        }

        e.preventDefault();
        setOpen((open) => {
          const newState = !open;
          if (newState) {
            trackEvent({
              name: "site_header_search_trigger_shortcut",
              properties: {
                method: e.key === "/" ? "slash" : "cmd_k",
                category: "search",
                label: `Search Trigger - ${e.key === "/" ? "Slash" : "Cmd+K"}`,
              },
            });
          }
          return newState;
        });
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback(
    (command: () => unknown, itemTitle?: string) => {
      setOpen(false);
      if (itemTitle) {
        trackEvent({
          name: `site_header_search_${itemTitle.toLowerCase().replace(/\s+/g, "_")}_click`,
          properties: {
            item: itemTitle,
            category: "search",
            label: `Search Navigation - ${itemTitle}`,
          },
        });
      }
      command();
    },
    [],
  );

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 relative py-0 pl-2 text-primary", className)}
        onClick={() => {
          setOpen(true);
          trackEvent({
            name: "site_header_search_trigger_click",
            properties: {
              method: "button_click",
              category: "search",
              label: "Search Trigger - Button Click",
            },
          });
        }}
        {...props}
      >
        <Search />
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        className="[&_[data-dialog-close]]:top-[0.925rem] [&_[data-dialog-close]]:end-[0.925rem]"
      >
        <CommandInput placeholder="Type a command or search..." />
        <CommandList className="">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Links">
            {sitemapConfig.mainNav
              .filter((navitem) => !navitem.external)
              .map((navItem) => (
                <CommandItem
                  key={navItem.href}
                  value={navItem.title}
                  onSelect={() => {
                    runCommand(
                      () => router.push(navItem.href as string),
                      navItem.title,
                    );
                  }}
                >
                  <File className="opacity-80 text-muted-foreground" />
                  {navItem.title}
                </CommandItem>
              ))}
          </CommandGroup>
          {sitemapConfig.docsNav.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group?.items?.map((navItem) => (
                <CommandItem
                  key={navItem.href}
                  value={navItem.title}
                  onSelect={() => {
                    runCommand(
                      () => router.push(navItem.href as string),
                      navItem.title,
                    );
                  }}
                >
                  <Undo2 className="opacity-80 rotate-180 text-muted-foreground" />
                  {navItem.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
