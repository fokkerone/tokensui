# Plan: Radix UI entfernen, nur Base UI behalten

Entscheidung: Alle `radix.tsx` entfernen (auch aspect-ratio, command, label; deren base.tsx bleibt).

1. [x] Beispiel-Ordner `registry/default/components/*-radix` und `content/docs/**/radix.mdx` löschen
2. [x] Verbleibende Importe `ui/<x>/radix` auf `base` umstellen, `tsc` prüfen
3. [x] `registry/default/ui/*/radix.tsx` (+ ungenutzte Radix-Varianten) löschen
4. [x] Docs-Seite, Pattern, Sitemap, UiLibraryProvider, Umschalter bereinigen
5. [x] registry.json, generierte Dateien, Tests, package.json (Radix-Pakete)
6. [x] tsc, Build-Skripte, Browser-Check
