# Plan: Token-UI-MCP-Server (Wiki, Komponenten, Tokens, Themes)

Stand: 14.12.2026. Status: v1 umgesetzt (Commit „feat(mcp)“, Release v1.1.0). Offen: Deploy, Rate Limit in Vercel, Test mit Maxwell.

## Ziel

Ein MCP-Server, der mit der Website auf Vercel läuft (`https://toui.dev/api/mcp`).
Maxwell (und jeder andere MCP-Client: Claude, Cursor, VS Code) fragt darüber ab:

- welche Komponenten es gibt, ihre API, Varianten, Größen, Unterteile
- die Tokens jeder Komponente (Name nach Grammatik zerlegt, Standardwert, Beschreibung, Kontexte)
- das Design System: semantische Farben, Skalen (`--components-*`, Spacing, Radius), Layer-Reihenfolge, Namensregel, Styling-Regel 2.4
- die Themes (blue, green, orange, rose): was sie überschreiben
- Beispiele (Code) und Doku-Text
- Installation (`npx shadcn add @toui/…`, Abhängigkeiten)

Damit kann Maxwell Doku, Verwendungshinweise und Beispiele erzeugen, die zum echten Stand passen.

## Geht das?

Ja. Ein MCP-Server ist in Next.js ein einziger Route Handler. Vercel unterstützt das offiziell:

- Paket `mcp-handler` 2.x (Vercel) auf Basis von `@modelcontextprotocol/server` 2.x
- Transport: Streamable HTTP, zustandslos. Kein Redis, keine Sessions. Läuft als normale Vercel Function (Fluid Compute).
- Voraussetzungen: Node 20+, zod ≥ 4.2. Das Projekt hat zod 4.4 und Next 16.5. Es passt.

Vorbild im Projekt: `app/api/tokens/download/route.ts` importiert die Token-JSONs statisch und läuft deshalb ohne Dateizugriff auf Vercel. Der MCP-Server macht es genauso.

## Aufbau

```
Build (lokal + Vercel)
  build-wiki.mjs        → wiki/generated/*.json, public/wiki/*.md   (gibt es schon)
  build-mcp-index.mjs   → lib/mcp/index.generated.json              (neu)
                           Komponenten, Tokens (zerlegt), Themes, Beispiele,
                           Doku-Text, Suchindex

Laufzeit (Vercel Function)
  app/api/mcp/route.ts  → createMcpHandler(...)    GET/POST
  lib/mcp/tools/*.ts    → eine Datei pro Tool, reine Funktionen über dem Index
```

Die Daten werden beim Build gebündelt. Zur Laufzeit gibt es kein `fs` und kein `fetch` auf die eigene Seite. Damit ist der Server schnell und immer genau auf dem Stand des Deployments.

## Werkzeuge (Tools), nur lesend

| Tool | Eingabe | Liefert |
| --- | --- | --- |
| `list_components` | optional `category`, `query` | Name, Beschreibung, Kategorie, Anzahl Tokens/Beispiele, Unterteile |
| `get_component` | `name`, optional `sections` (api, tokens, docs, examples, source, history) | Wiki-Eintrag; Quellcode nur auf Wunsch (groß) |
| `get_component_tokens` | `name`, optional `part`, `variant`, `state`, `size` | Tokens zerlegt nach Grammatik `{comp}-{part}-{variant}-{property}-{state}-{size}`, Standardwert, Beschreibung, `$parts`, `$contexts` |
| `search_tokens` | `query` oder `property`/`state` | Treffer über alle Komponenten, z. B. „alle `ring-focus`“ |
| `get_design_system` | optional `section` (colors, scales, typography, radius, layers, rules) | Grundlage: semantische Farben hell/dunkel, Skalen, Namensregel, Regel 2.4, Layer |
| `list_themes` / `get_theme` | `name` | Was das Theme überschreibt (global und `comp.*`), als JSON und als CSS |
| `get_examples` | `component`, optional `example` | Liste bzw. Code eines Beispiels |
| `search_docs` | `query` | Volltextsuche über Wiki und Doku, mit Ausschnitt und Link |
| `get_install` | `name` | shadcn-Befehl, Registry-Abhängigkeiten, nötige Grundlage |

Zusätzlich:

- **Resources** zum direkten Einlesen: `toui://wiki/{slug}`, `toui://tokens/{component}`, `toui://themes/{name}`, `toui://design-system`.
- **Prompts** als Vorlagen für Maxwell, mit Kontext aus den Tools vorbefüllt:
  - `document-component`: Doku-Seite für eine Komponente schreiben
  - `write-usage-example`: Beispiel für einen Anwendungsfall
  - `explain-tokens`: Tokens einer Komponente erklären
  - `draft-theme`: Theme-Entwurf als `tokens/themes/*.json`

## Schritte

1. **Klären** (siehe offene Fragen unten).
2. **Index-Skript** `scripts/build-mcp-index.mjs`:
   - liest `wiki/generated`, `tokens/components`, `tokens/themes`, `tokens/semantic`, `registry/default/components` und `config/*`
   - schreibt `lib/mcp/index.generated.json`
   - kommt in `build` / `launch` / `predeploy` nach `build-wiki.mjs`
3. **Route und Kern-Tools:**
   - Neue Pakete: `mcp-handler@^2`, `@modelcontextprotocol/server@^2`
   - `app/api/mcp/route.ts` mit `runtime = 'nodejs'`
   - Tools `list_components`, `get_component`, `get_component_tokens`, `get_design_system`, `get_theme`
   - Vorher die Route-Handler-Doku in `node_modules/next/dist/docs/` lesen (Next 16.5).
4. **Lokal testen:**
   - `pnpm dev`, dann `npx @modelcontextprotocol/inspector` gegen `http://localhost:3333/api/mcp`
   - Vitest für die Tool-Funktionen
5. **Restliche Tools:** `search_tokens`, `search_docs`, `get_examples`, `get_install`, dazu Resources und Prompts.
6. **Deploy auf Vercel:**
   - Firewall/Rate Limit für `/api/mcp` setzen
   - Bei Preview-Deployments greift Deployment Protection, also mit Production-URL testen
7. **Doku:** `content/docs/(getting-started)/mcp.mdx` um „Token UI MCP“ erweitern (URL, Einrichtung in Maxwell/Claude/Cursor, Beispiel-Prompts).
8. **Maxwell anbinden** und mit echten Aufgaben prüfen: Doku für eine Komponente, Beispiel, Token-Erklärung.
9. **Optional, später:** schreibende Tools, z. B. Entwurf als GitHub-Pull-Request anlegen. Braucht Auth und ein GitHub-Token.

## Aufwand

- Schritte 2–4 (Kern läuft lokal): etwa ein Arbeitstag
- Schritte 5–7: etwa ein weiterer Tag
- Schritt 9 ist ein eigenes Vorhaben

## Risiken

- **Aktualität:** Der MCP-Server zeigt den Stand des letzten Deployments. Lokale Änderungen sieht Maxwell nur, wenn er gegen `localhost:3333` läuft. Das geht, weil dieselbe Route auch lokal läuft.
- **Größe:** Wiki und Tokens sind zusammen etwa 3 MB und damit problemlos bündelbar. Quellcode und History liefert der Server nur auf Anfrage, um Maxwells Kontext klein zu halten.
- **Grundlage fehlt in der Registry:** Siehe `public/r`-Umbau. Damit `get_install` ehrlich ist, muss die Installation die Token-Grundlage (`--components-*` usw.) mitliefern. Das ist ein eigener offener Punkt.

## Entscheidungen (14.12.2026)

1. **Maxwell** spricht entfernte MCP-Server über URL (Streamable HTTP) an. Es braucht keine Brücke.
2. **Öffentlich**, ohne Auth. Schutz nur über das Vercel-Rate-Limit.
3. **Nur lesen.** Keine schreibenden Tools, Schritt 9 entfällt vorerst.
4. **Umfang v1:** Komponenten, Tokens, Themes sowie Wiki und `llms.txt`/`llms-full.txt`. Blöcke und Patterns kommen später.
