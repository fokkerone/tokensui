"use client";

import { useState } from "react";
import { Button } from "@/registry/default/ui/button/radix";
import { CheckIcon, DownloadIcon, Loader2Icon } from "lucide-react";

type State = "idle" | "loading" | "success" | "error";

export function TokensPageClient() {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function downloadCSS() {
    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/tokens/download");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }

      // Stream the response into a Blob and trigger a browser download
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tokens.css";
      a.click();
      URL.revokeObjectURL(url);

      setState("success");
      setTimeout(() => setState("idle"), 3000);
    } catch (err: unknown) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Unbekannter Fehler");
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        onClick={downloadCSS}
        disabled={state === "loading"}
        variant={state === "error" ? "destructive" : "default"}
        size="sm"
        className="gap-2"
      >
        {state === "loading" ? (
          <Loader2Icon className="size-3.5 animate-spin" />
        ) : state === "success" ? (
          <CheckIcon className="size-3.5" />
        ) : (
          <DownloadIcon className="size-3.5" />
        )}
        {state === "loading"
          ? "Generiere…"
          : state === "success"
            ? "Heruntergeladen"
            : state === "error"
              ? "Fehler – nochmal?"
              : "tokens.css herunterladen"}
      </Button>
      {errorMsg && (
        <p className="text-xs text-destructive">{errorMsg}</p>
      )}
    </div>
  );
}
