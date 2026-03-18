"use client";

import { useState } from "react";
import { Button } from "@/registry/default/ui/button/radix";
import { CheckIcon, Loader2Icon, WandSparklesIcon } from "lucide-react";

type State = "idle" | "loading" | "success" | "error";

export function TokensPageClient() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState<string>("");

  async function buildCSS() {
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/tokens/build", { method: "POST" });
      const data = await res.json();
      if (data.ok) {
        setState("success");
        setMessage("tokens/output/tokens.css erfolgreich erstellt");
        setTimeout(() => setState("idle"), 3000);
      } else {
        setState("error");
        setMessage(data.error ?? data.stderr ?? "Unbekannter Fehler");
      }
    } catch {
      setState("error");
      setMessage("Netzwerkfehler");
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        onClick={buildCSS}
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
          <WandSparklesIcon className="size-3.5" />
        )}
        {state === "loading"
          ? "Baue CSS…"
          : state === "success"
            ? "Fertig"
            : state === "error"
              ? "Fehler – nochmal?"
              : "CSS generieren"}
      </Button>
      {message && (
        <p
          className={`text-xs ${
            state === "error"
              ? "text-destructive-foreground"
              : "text-muted-foreground"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
