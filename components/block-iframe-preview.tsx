"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/radix";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizeable/base";
import { Separator } from "@/registry/default/ui/separator/base";
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs/base";

import {
  ArrowUpRight,
  Check,
  Copy,
  File,
  LoaderCircleIcon,
  Monitor,
  Moon,
  RefreshCcw,
  Smartphone,
  Sun,
  Tablet,
} from "lucide-react";
import { useTheme } from "next-themes";
import { ImperativePanelHandle } from "react-resizable-panels";
import { BlockItem } from "@/config/types";
import { trackBlockCodeCopy, trackEvent } from "@/lib/analytics";
import { CliCodeCopyButton } from "./cli-code-copy-button";
import { OpenInV0Button } from "./open-in-v0-button";

type ThemeType = "dark" | "light" | "";

type ResponsiveMode = "desktop" | "tablet" | "mobile";

type IframePreviewContextProps = {
  block: BlockItem;
  view: "code" | "preview";
  setView: (view: "code" | "preview") => void;
  resizablePanelRef: React.RefObject<ImperativePanelHandle | null>;
  theme: ThemeType;
  setTheme: React.Dispatch<React.SetStateAction<ThemeType>>;
  rtl: boolean;
  setRtl: React.Dispatch<React.SetStateAction<boolean>>;
  reloadKey: number;
  reloadPreview: () => void;
  responsiveMode: ResponsiveMode;
  setResponsiveMode: React.Dispatch<React.SetStateAction<ResponsiveMode>>;
  panelWidth: number;
  setPanelWidth: React.Dispatch<React.SetStateAction<number>>;
  blockUrl: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
};

const IframePreviewContext =
  React.createContext<IframePreviewContextProps | null>(null);

function useIframePreview() {
  const context = React.useContext(IframePreviewContext);
  if (!context) {
    throw new Error(
      "useIframePreview must be used within an IframePreviewProvider.",
    );
  }
  return context;
}

function IframePreviewProvider({
  block,
  blockUrl,
  children,
}: {
  block: BlockItem;
  blockUrl: string;
  children: React.ReactNode;
}) {
  const [view, setView] =
    useState<IframePreviewContextProps["view"]>("preview");
  const resizablePanelRef = useRef<ImperativePanelHandle | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [theme, setTheme] = useState<ThemeType>("");
  const [rtl, setRtl] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [responsiveMode, setResponsiveMode] =
    useState<ResponsiveMode>("desktop");
  const [panelWidth, setPanelWidth] = useState(1024);

  const reloadPreview = () => {
    setReloadKey((prev) => prev + 1);
  };

  // Auto-detect responsive mode based on panel width
  useEffect(() => {
    if (panelWidth >= 1024) {
      setResponsiveMode("desktop");
    } else if (panelWidth >= 768) {
      setResponsiveMode("tablet");
    } else {
      setResponsiveMode("mobile");
    }
  }, [panelWidth]);

  return (
    <IframePreviewContext.Provider
      value={{
        block,
        blockUrl,
        view,
        setView,
        resizablePanelRef,
        iframeRef,
        theme,
        setTheme,
        rtl,
        setRtl,
        reloadKey,
        reloadPreview,
        responsiveMode,
        setResponsiveMode,
        panelWidth,
        setPanelWidth,
      }}
    >
      <div
        data-view={view}
        className="flex min-w-0 flex-col items-stretch w-full"
      >
        {children}
      </div>
    </IframePreviewContext.Provider>
  );
}

function IframePreviewToolbar() {
  const { block } = useIframePreview();
  return (
    <div className="flex items-center gap-2.5 justify-between mb-3">
      <div className="flex items-center grow gap-2">
        <IframePreviewToolbarTabs />
      </div>
      <div className={cn("flex items-center justify-between gap-1.5")}>
        <IframePreviewResponsive />
        <Separator
          orientation="vertical"
          className="mx-2 hidden h-5 xl:flex"
        />
        {block.name && <CliCodeCopyButton name={block.name} />}
        <Separator
          orientation="vertical"
          className="mx-2 hidden h-5 lg:flex"
        />
        <IframePreviewToolbarButtons />
      </div>
    </div>
  );
}

function IframePreviewResponsive() {
  const { responsiveMode, setResponsiveMode, resizablePanelRef, block } =
    useIframePreview();

  const handleResponsiveModeChange = (mode: ResponsiveMode) => {
    setResponsiveMode(mode);

    if (resizablePanelRef.current) {
      let targetSize: number;
      switch (mode) {
        case "mobile":
          targetSize = 25;
          break;
        case "tablet":
          targetSize = 50;
          break;
        case "desktop":
        default:
          targetSize = 100;
          break;
      }
      resizablePanelRef.current.resize(targetSize);
    }

    trackEvent({
      name: `site_preview_responsive_${mode}_click`,
      properties: {
        category: "engagement",
        label: `Preview Responsive ${mode.charAt(0).toUpperCase() + mode.slice(1)} Click`,
        mode,
        block_name: block.name || "",
        block_path: block.path || "",
      },
    });
  };

  return (
    <div className="h-7.5 px-1 hidden lg:flex border border-border rounded-md items-center gap-1.5">
      <Button
        size="icon"
        variant="ghost"
        className={cn(
          "size-6 rounded-md p-0",
          responsiveMode === "desktop" && "bg-accent",
        )}
        title="Desktop view"
        onClick={() => handleResponsiveModeChange("desktop")}
      >
        <Monitor />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        className={cn(
          "size-6 rounded-md p-0",
          responsiveMode === "tablet" && "bg-accent",
        )}
        title="Tablet view"
        onClick={() => handleResponsiveModeChange("tablet")}
      >
        <Tablet />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        className={cn(
          "size-6 rounded-md p-0",
          responsiveMode === "mobile" && "bg-accent",
        )}
        title="Mobile view"
        onClick={() => handleResponsiveModeChange("mobile")}
      >
        <Smartphone />
      </Button>
    </div>
  );
}

function IframePreviewToolbarTabs() {
  const { setView, block } = useIframePreview();

  const handleTabClick = (value: string) => {
    trackEvent({
      name: `site_preview_${value}_tab_click`,
      properties: {
        category: "navigation",
        label: `Preview ${value.charAt(0).toUpperCase() + value.slice(1)} Tab Click`,
        tab: value,
        block_name: block.name || "",
        block_path: block.path || "",
      },
    });
  };

  return (
    <Tabs
      defaultValue="preview"
      onValueChange={(value: string) => {
        setView(value as "preview" | "code");
        handleTabClick(value);
      }}
      className="hidden lg:flex"
    >
      <TabsList className="h-[34px] flex items-stretch rounded-md gap-1 px-1 py-1 bg-accent/70">
        <TabsTrigger value="preview" className="rounded-sm text-xs px-2.5">
          Preview
        </TabsTrigger>
        <TabsTrigger value="code" className="rounded-sm text-xs px-2.5">
          Code
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

function IframeThemeToggleButton() {
  const { resolvedTheme } = useTheme();
  const { theme, setTheme, block, iframeRef } = useIframePreview();
  const [activeTheme, setActiveTheme] = useState<string | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setActiveTheme(theme === "" ? resolvedTheme : theme);
  }, [theme, resolvedTheme]);

  const toggleTheme = () => {
    const newTheme = activeTheme === "light" ? "dark" : "light";
    setTheme(newTheme);

    // Send theme to iframe via postMessage
    iframeRef.current?.contentWindow?.postMessage(
      { type: "preview-theme", theme: newTheme },
      "*",
    );

    trackEvent({
      name: `site_preview_theme_${newTheme}_click`,
      properties: {
        category: "engagement",
        label: `Preview Theme ${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} Click`,
        theme: newTheme,
        block_name: block.name || "",
        block_path: block.path || "",
      },
    });
  };

  if (!mounted) {
    return (
      <Button size="icon" variant="outline" disabled suppressHydrationWarning>
        <div className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    );
  }

  return (
    <Button size="icon" variant="outline" onClick={toggleTheme}>
      {activeTheme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}

function IframeRtlToggleButton() {
  const { rtl, setRtl, block, iframeRef } = useIframePreview();

  const toggleRtl = () => {
    const newRtl = !rtl;
    setRtl(newRtl);

    // Send dir to iframe via postMessage
    iframeRef.current?.contentWindow?.postMessage(
      { type: "preview-dir", dir: newRtl ? "rtl" : "ltr" },
      "*",
    );

    trackEvent({
      name: `site_preview_direction_${newRtl ? "rtl" : "ltr"}_click`,
      properties: {
        category: "engagement",
        label: `Preview Direction ${newRtl ? "RTL" : "LTR"} Click`,
        direction: newRtl ? "rtl" : "ltr",
        block_name: block.name || "",
        block_path: block.path || "",
      },
    });
  };

  return (
    <Button
      size="icon"
      variant="outline"
      className="text-muted-foreground text-[0.6rem]"
      onClick={toggleRtl}
    >
      {rtl ? "LTR" : "RTL"}
    </Button>
  );
}

function IframePreviewToolbarButtons() {
  const { block, blockUrl, reloadPreview } = useIframePreview();

  const handleOpenClick = () => {
    trackEvent({
      name: "site_preview_open_new_tab_click",
      properties: {
        category: "engagement",
        label: "Preview Open in New Tab Click",
        path: block.path || "",
      },
    });
  };

  const handleReloadClick = () => {
    trackEvent({
      name: "site_preview_reload_click",
      properties: {
        category: "engagement",
        label: "Preview Reload Click",
        block_name: block.name || "",
        block_path: block.path || "",
      },
    });
    reloadPreview();
  };

  return (
    <div className="flex items-center gap-2">
      <IframeThemeToggleButton />

      <IframeRtlToggleButton />

      <Button
        size="icon"
        variant="outline"
        title="Reload Preview"
        onClick={handleReloadClick}
      >
        <RefreshCcw />
      </Button>

      <Button size="icon" variant="outline" asChild title="Open in New Tab">
        <Link
          href={`/preview/${block.path}`}
          target="_blank"
          onClick={handleOpenClick}
        >
          <ArrowUpRight />
        </Link>
      </Button>

      {block.name && <OpenInV0Button name={block.name} className="" />}
    </div>
  );
}

function IframePreviewView() {
  const {
    view,
    resizablePanelRef,
    reloadKey,
    block,
    setPanelWidth,
    iframeRef,
  } = useIframePreview();
  const panelContainerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);

  // Track panel width changes using ResizeObserver
  useEffect(() => {
    const panelContainer = panelContainerRef.current;
    if (!panelContainer) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        setPanelWidth(width);
      }
    });

    resizeObserver.observe(panelContainer);

    return () => {
      resizeObserver.unobserve(panelContainer);
    };
  }, [setPanelWidth]);

  const handleLoad = () => {
    setLoading(false);
  };

  return (
    <div className={cn("relative -mr-3", view !== "preview" && "hidden")}>
      <div className="absolute inset-0 rounded-xl right-4 bg-muted/30 overflow-hidden">
        <div className="absolute inset-0 rounded-xl bg-background [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:16px_16px] dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]"></div>
      </div>
      <ResizablePanelGroup
        direction="horizontal"
        className="relative z-10 h-full"
      >
        <ResizablePanel
          ref={resizablePanelRef}
          className="relative rounded-xl border border-border bg-background md:aspect-auto"
          defaultSize={100}
          minSize={30}
        >
          <div ref={panelContainerRef} className="h-full w-full">
            <iframe
              key={reloadKey}
              ref={iframeRef}
              onLoad={handleLoad}
              src={`/preview/${block.path}`}
              className="relative w-full h-[var(--height)] overflow-auto bg-background"
            />
            {loading && (
              <div className="z-[1] absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 h-full min-h-screen text-xs flex items-center justify-center gap-1.5 text-muted-foreground">
                <LoaderCircleIcon className="size-4 animate-spin" />
                Loading...
              </div>
            )}
          </div>
        </ResizablePanel>
        <ResizableHandle
          aria-orientation="vertical"
          withHandle
          className="relative hidden w-3 bg-transparent p-0 after:absolute after:right-0 after:top-1/2 after:h-8 after:w-[6px] after:-translate-y-1/2 after:translate-x-[-1px] after:rounded-full after:bg-border after:transition-all hover:after:h-10 md:block"
        />
        <ResizablePanel defaultSize={0} minSize={0} />
      </ResizablePanelGroup>
    </div>
  );
}

function IframePreviewCode() {
  const { block, view } = useIframePreview();
  const { copy, copied } = useCopyToClipboard();

  return (
    <div
      className={cn(
        "dark relative h-(--height) [&::-webkit-scrollbar-thumb:bg-white!]",
        view !== "code" && "hidden",
      )}
    >
      <div
        className={cn(
          "relative flex items-stretch h-full overflow-hidden rounded-xl bg-card text-foreground border border-border",
        )}
      >
        <div className="grow">
          <div className="flex items-center justify-between bg-card px-5 h-12 text-sm border-b border-border">
            {block.paid && !block.code ? (
              <div className="inline-flex gap-2.5 items-center">
                <File className="size-4 opacity-60" />
                ■■■■■■■■■■■.tsx
              </div>
            ) : (
              <>
                <div className="inline-flex gap-2.5 items-center">
                  <File className="size-4 opacity-60" />
                  {block.relativePath}
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8 -me-2.5"
                  onClick={() => {
                    if (block?.code) {
                      copy(block.code);
                      if (block.name) {
                        trackBlockCodeCopy(block.name, block.path);
                      }
                    }
                  }}
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </>
            )}
          </div>
          <div className="grid h-full">
            {block.paid && !block.code ? (
              <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                YOU NEEED TO Login{" "}
              </div>
            ) : (
              <IframePreviewCodeHighlight block={block} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function IframePreviewCodeHighlight({ block }: { block: BlockItem }) {
  return (
    <div className="relative overflow-hidden grow">
      <div>
        <div className={cn("relative overflow-hidden rounded-xl")}>
          <div
            data-rehype-pretty-code-fragment
            dangerouslySetInnerHTML={{ __html: block.highlightedCode || "" }}
            className="
              relative [tab-size:2]
              flex-1
              p-0
              m-0
              before:bg-card
              overflow-hidden
              after:absolute
              after:inset-y-0
              after:left-0
              after:w-10
              after:bg-card
              [&_.line:before]:sticky
              [&_.line:before]:left-2
              [&_.line:before]:z-10
              [&_.line:before]:translate-y-[-1px]
              [&_.line:before]:pr-1
              [&_pre]:max-h-[calc(var(--height)-2rem)]
              [&_pre]:overflow-auto
              [&_pre]:!bg-transparent
              [&_pre]:pt-4
              [&_pre]:font-mono
              [&_pre]:text-sm
              [&_pre]:leading-relaxed
            "
          />
        </div>
      </div>
    </div>
  );
}

interface BlockIframePreviewProps {
  block: BlockItem;
  blockUrl: string;
}

export function BlockIframePreview({
  block,
  blockUrl,
}: BlockIframePreviewProps) {
  if (!block) {
    return null;
  }

  return (
    <div
      className="flex items-stretch w-full h-full"
      style={
        {
          "--height": `${block?.previewHeight || "1600"}px`,
        } as React.CSSProperties
      }
    >
      <IframePreviewProvider block={block} blockUrl={blockUrl}>
        <IframePreviewToolbar />
        <IframePreviewView />
        <IframePreviewCode />
      </IframePreviewProvider>
    </div>
  );
}
