# Build erstellen

Anleitung für einen Production-Build von `toui.dev` (Next.js 16, `output: "standalone"`).

## Voraussetzungen

- **Node** `v26.15.0` (siehe `.nvmrc` → `nvm install && nvm use`)
- **pnpm**: wird von mehreren Skripten intern aufgerufen (`predeploy`, `registry`, `tokens:watch`)
- Abhängigkeiten installieren:

```bash
npm install --force
```

## Umgebungsvariablen

Vorlage: `.env.example`. Für den Build gehören die Werte in **`.env.production`** (oder `.env.production.local`, wird nicht committed).

| Variable                               | Zweck                                     |
| -------------------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL` | Basis-URL der Seite               |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`        | Google Analytics                          |
| `BREVO_API_KEY`, `BREVO_LIST_ID`       | Newsletter (Brevo)                        |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY` | reCAPTCHA v2            |
| `NEXT_PUBLIC_SHADCN_REGISTRY_URL`      | Registry-Präfix (Default: `@toui`)        |

> `NEXT_PUBLIC_*`-Variablen werden beim Build fest ins Bundle geschrieben. Nach einer Änderung muss neu gebaut werden.

**Nur für Entwicklung:** `.env.development.local` (z. B. `REACT_EDITOR=code`) wird von `next dev` geladen, **nicht** von `next build`.

## Schnellstart

```bash
npm run build   # contentlayer2 build && next build
npm run start   # startet auf Port 3000 (start:8090 → Port 8090)
```

Bauen und sofort lokal starten (Port 3333):

```bash
npm run launch
```

## Was beim Build passiert

1. **`contentlayer2 build`**: erzeugt `.contentlayer/generated` aus `content/` (MDX-Docs & Blocks). Der Ordner ist in `.gitignore`; ohne ihn schlagen Imports wie `@/.contentlayer/generated` fehl.
2. **`next build`**: baut die App nach `.next/` inkl. `.next/standalone/`.
   - `console.*`-Aufrufe werden in Production entfernt (`compiler.removeConsole`).
   - Jede Build-ID ist eindeutig (`build-<timestamp>`).

## LLM Wiki

`scripts/build-wiki.mjs` läuft automatisch bei `npm run build` und `npm run dev` (`predev`), manuell mit `npm run build:wiki`. Pro Komponente aus `registry/default/ui` werden API (Exports + cva-Varianten), Design-Tokens, Docs-Text, Beispiele, Quellcode und Git-Historie gesammelt.

| Ausgabe                       | Zweck                                   | Git          |
| ----------------------------- | --------------------------------------- | ------------ |
| `wiki/generated/*.json`       | Daten für die Seiten `/wiki` und `/wiki/<slug>` | ignoriert |
| `public/wiki/<slug>.md`       | Markdown pro Komponente für LLMs        | ignoriert    |
| `public/wiki/llms.txt`, `llms-full.txt` | Index bzw. alles in einer Datei | ignoriert    |
| `wiki/history.json`           | Cache der Git-Historie                  | **committen** |

Vercel klont das Repo nur mit kurzer Historie. Deshalb liest das Skript dort die Historie aus `wiki/history.json`. Der Cache wird bei jedem lokalen Build aktualisiert und vom Release-Skript automatisch mitcommittet.

## Optionale Schritte vor dem Build

Nur nötig, wenn sich die jeweilige Quelle geändert hat. Die Ergebnisse sind committed.

| Wann                                         | Befehl                    | Ergebnis                                   |
| -------------------------------------------- | ------------------------- | ------------------------------------------ |
| Token-JSONs in `tokens/` geändert            | `npm run tokens:build`    | `tokens/output/*` + `ui/*/tokens.module.css` |
| Komponenten/Blocks für die Registry geändert | `pnpm predeploy`          | `public/r/*` (shadcn-Registry)             |
| Lokale Registry mit `.env.local`             | `pnpm localdeploy`        | wie oben, mit lokalen Env-Werten           |
| LLM-/Markdown-Export                         | `npm run build:llms`, `npm run build:md` | Textexporte der Docs        |

`predeploy` läuft komplett durch: Registry und Cache leeren → `build:ui`, `build:components`, `build:blocks` → `build:registry` → `shadcn registry:build`.

## Release auf Vercel

Vercel ist per Git-Integration mit `fokkerone/tokensui` verbunden und baut **bei jedem Push auf `main` automatisch ein Production-Deployment** (`npm run build`). Ein Release besteht deshalb darin, einen sauberen, getesteten Release-Commit auf `main` zu pushen.

### Einmalig: Vercel-Projekt prüfen

Im Vercel-Dashboard unter *Project → Settings*:

| Einstellung              | Wert                                                        |
| ------------------------ | ----------------------------------------------------------- |
| Framework Preset         | Next.js                                                     |
| Build Command            | `npm run build` (Default, ruft auch `contentlayer2 build` auf) |
| Install Command          | Default. Vercel erkennt `pnpm-lock.yaml` und nutzt pnpm      |
| Node.js Version          | **26.x**, kommt automatisch aus `engines.node` in `package.json` (`.nvmrc` liest Vercel nicht) |
| Production Branch        | `main`                                                      |
| Environment Variables    | alle Werte aus `.env.example` für *Production* eintragen    |

> `output: "standalone"` in `next.config.mjs` wird von Vercel ignoriert und stört nicht.

### Release-Schritte

**1. Features nach `main` bringen.** Alle Änderungen per Pull Request mergen. Nur PR-Merges landen im Changelog.

**2. Lokal auf `main` wechseln und aktualisieren.**

```bash
git checkout main
git pull
```

**3. Changelog-Cursor prüfen (einmalig pro Rechner).** Siehe [Cursor](#cursor-changelog-cursor). Ohne Cursor bricht das Release-Skript ab.

**4. Vorschau ansehen.**

```bash
npm run release:preview
```

Zeigt, welche PRs in den Changelog kommen. Es wird nichts geschrieben.

**5. Release erstellen.**

```bash
npm run release                       # fragt nach patch / minor / major
npm run release -- --minor            # ohne Rückfrage
npm run release -- --minor --registry # inkl. Neubau der shadcn-Registry (public/r)
```

`--registry` immer dann verwenden, wenn sich Komponenten oder Blocks geändert haben. Vercel baut die Registry **nicht** selbst, `public/r` muss committed sein.

Das Skript (`scripts/release.mjs`) erledigt:

| # | Schritt     | Was passiert                                                         |
| - | ----------- | -------------------------------------------------------------------- |
| 1 | Preflight   | auf `main`, Working Tree sauber, synchron mit `origin`, Cursor vorhanden |
| 2 | Checks      | `npm run typecheck` + `npm run test`                                 |
| 3 | Registry    | `pnpm predeploy` (nur mit `--registry`)                              |
| 4 | Changelog   | Version in `package.json` erhöhen + Eintrag in `changelog.mdx`       |
| 5 | Build       | `npm run build` lokal: gleicher Befehl wie auf Vercel               |
| 6 | Commit/Tag  | `chore(release): vX.Y.Z` + Git-Tag `vX.Y.Z`                          |
| 7 | Push        | `main` + Tag → **Vercel startet das Production-Deployment**          |

Schlägt ein Schritt vor dem Commit fehl, werden alle Änderungen des Releases automatisch zurückgesetzt.

| Flag            | Wirkung                                          |
| --------------- | ------------------------------------------------ |
| `--patch` / `--minor` / `--major` | Version ohne Rückfrage          |
| `--registry`    | shadcn-Registry neu bauen und mitcommitten        |
| `--no-push`     | nur lokal committen + taggen, kein Deployment     |
| `--dry-run`     | nur Vorschau (= `npm run release:preview`)        |
| `--skip-checks` | Typecheck + Tests überspringen                    |
| `--skip-build`  | lokalen Build überspringen                        |

**6. Deployment verfolgen.** Im Vercel-Dashboard unter *Deployments*. Nach erfolgreichem Build ist die neue Version live, der Changelog unter `/docs/changelog`.

**7. Bei Problemen: Rollback.** Im Vercel-Dashboard beim vorherigen Production-Deployment *Instant Rollback* wählen. Danach den Fehler per PR beheben und ein neues Patch-Release erstellen.

## Changelog erstellen

Skript: `scripts/generate-changelog.mjs`. Es liest die **gemergten Pull Requests auf `main`**, erhöht die Version in `package.json` und schreibt einen neuen Eintrag oben in `content/docs/(getting-started)/changelog.mdx`.

### Ablauf

```bash
git checkout main && git pull       # PR-Merges müssen lokal vorhanden sein
npm run changelog:preview           # Vorschau, schreibt nichts
npm run changelog                   # fragt nach patch / minor / major / skip
```

Danach Eintrag prüfen, ggf. von Hand nachbessern und committen:

```bash
git add package.json "content/docs/(getting-started)/changelog.mdx"
git commit -m "chore(release): vX.Y.Z"
```

Anschließend normal bauen (`npm run build`). Der Changelog ist eine MDX-Doc-Seite und kommt über Contentlayer in den Build.

### Optionen

| Flag                     | Wirkung                                              |
| ------------------------ | ---------------------------------------------------- |
| `--dry-run`              | nur Vorschau (= `npm run changelog:preview`)         |
| `--patch` / `--minor` / `--major` | Version ohne Rückfrage erhöhen              |
| `--all`                  | alle PRs neu einlesen, Cursor ignorieren             |
| `--limit 5`              | maximal 5 PRs übernehmen                             |
| `--branch <name>`        | anderen Branch statt `main` auswerten                |

Flags an npm durchreichen: `npm run changelog -- --minor`

### Was übernommen wird

- Nur Merge-Commits der Form `Merge pull request #<nr> from …`. **Direkte Commits auf `main` und `Merge branch …`-Commits erscheinen nicht.**
- Titel = zweite Zeile der Merge-Nachricht (PR-Titel auf GitHub).
- Darunter alle Commit-Betreffzeilen aus dem PR. Saubere Commit-Messages (`feat:`, `fix:` …) ergeben einen sauberen Changelog.
- Datum des Eintrags = Datum des neuesten PR-Merges.

### Cursor: `.changelog-cursor`

Das Skript merkt sich den zuletzt verarbeiteten Merge-Commit in `.changelog-cursor` (in `.gitignore`, also **nur lokal**). Beim nächsten Lauf werden nur neuere PRs berücksichtigt.

> ⚠️ **Fehlt die Datei** (neuer Clone, anderer Rechner), nimmt das Skript **alle** PRs seit Projektbeginn (aktuell 38). Vorher den Cursor auf den letzten bereits dokumentierten PR setzen:
>
> ```bash
> git log main --merges --format="%h %ad %s" --date=short | grep "pull request"
> git rev-parse <hash> > .changelog-cursor
> ```

### Version

`package.json` nutzt SemVer (`1.0.3`). Ältere Einträge im Changelog verwenden noch Datums-Versionen (`v2026.02.20`). Neue Einträge haben das Format `## v1.0.4 — 9 December, 2026`.

## Prüfen vor dem Build

```bash
npm run typecheck   # contentlayer build + tsc --noEmit
npm run lint
npm run test        # Vitest
```

## Standalone-Ausgabe deployen (ohne Vercel)

Nur relevant für Self-Hosting. Für Vercel siehe [Release auf Vercel](#release-auf-vercel).

Wegen `output: "standalone"` kann der Build ohne `node_modules` laufen. `public/` und `.next/static/` müssen mitkopiert werden:

```bash
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
PORT=3000 node .next/standalone/server.js
```

Alternativ auf dem Server wie im Workflow `.github/workflows/deploy-prod.yml`: `npm i -f && npm run build`, danach per `pm2` starten.

## Häufige Fehler

| Fehler                                              | Lösung                                         |
| --------------------------------------------------- | ---------------------------------------------- |
| `Module not found: @/.contentlayer/generated`       | `npm run build:content` ausführen              |
| Contentlayer-Warnung „Couldn't determine the document type“ | Datei liegt in `content/`, ist aber kein Doc/Block, dann verschieben oder ignorieren |
| Token-Änderungen fehlen im Build                    | `npm run tokens:build` vor dem Build           |
| Alte Werte bei `NEXT_PUBLIC_*`                      | Neu bauen, nicht nur neu starten               |
