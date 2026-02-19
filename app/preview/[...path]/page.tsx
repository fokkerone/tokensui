"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function PreviewPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [BlockComponent, setBlockComponent] =
    useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pathSegments = params.path as string[];
  const blockPath = pathSegments.join("/");

  // Apply theme and direction from query params
  const themeParam = searchParams.get("theme");
  const dirParam = searchParams.get("dir");

  useEffect(() => {
    if (themeParam) {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(themeParam);
    }
    if (dirParam) {
      document.documentElement.setAttribute("dir", dirParam);
    }
  }, [themeParam, dirParam]);

  // Listen for postMessage from parent to update theme/dir dynamically
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "preview-theme") {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(event.data.theme);
      }
      if (event.data?.type === "preview-dir") {
        document.documentElement.setAttribute("dir", event.data.dir);
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const source = searchParams.get("source");

  useEffect(() => {
    if (!blockPath) {
      setError("Block path not found");
      return;
    }

    const loadModule =
      source === "component"
        ? import(`@/registry/default/components/${blockPath}`)
        : import(`@/registry/default/blocks/${blockPath}`);

    loadModule
      .then((mod) => {
        setBlockComponent(() => mod.default);
      })
      .catch((err) => {
        console.error("Failed to load:", err);
        setError(`Failed to load: ${err.message}`);
      });
  }, [blockPath, source]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen text-muted-foreground text-sm">
        {error}
      </div>
    );
  }

  if (!BlockComponent) {
    return (
      <div className="flex items-center justify-center h-screen text-muted-foreground text-sm">
        Loading...
      </div>
    );
  }

  return <BlockComponent />;
}
