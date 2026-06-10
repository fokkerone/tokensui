# Feature Backlog

Geplante Features, geordnet nach Abhängigkeiten. Features mit `[BLOCKED]` sind erst umsetzbar wenn ihre Prerequisites erfüllt sind.

---

## Feature: Token Persistence & CSS Build Pipeline

**Status:** `[BLOCKED]` — Requires: User Management + Supabase Backend  
**Priorität:** Hoch  
**Modul:** `/tokens`

### Kontext

Aktuell werden Token-Overrides nur in `localStorage` gespeichert (`toui:token-overrides`). Die `/api/tokens` Route validiert Overrides ohne sie zu persistieren. CSS-Dateien werden nur über den CLI-Build (`npm run tokens:build`) regeneriert, nicht über die UI.

---

### User Stories

---

#### US-T01 — Token Overrides serverseitig speichern

> Als **eingeloggter Nutzer** möchte ich, dass meine Token-Änderungen serverseitig gespeichert werden, damit sie nach einem Browser-Refresh oder auf einem anderen Gerät erhalten bleiben.

**Acceptance Criteria:**
- Beim Speichern eines Tokens wird der Override in Supabase geschrieben (Tabelle `token_overrides`)
- Beim Laden der Tokens-Seite werden gespeicherte Overrides vom Server geladen und auf die Basis-Tokens angewendet
- localStorage bleibt als optimistischer Cache erhalten (offline-first)
- Ein Override enthält: `user_id`, `css_var`, `value`, `dark_value`, `new_css_var`, `deleted`, `updated_at`
- Gelöschte Tokens (`deleted: true`) werden beim Laden ausgeblendet

**Technical Notes:**
```sql
create table token_overrides (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users not null,
  css_var     text not null,
  set         text not null,       -- 'tailwind' | 'base' | 'semantic' | 'component' | 'theme'
  subset      text not null,       -- e.g. 'colors', 'badge'
  value       text,
  dark_value  text,
  new_css_var text,
  deleted     boolean default false,
  updated_at  timestamptz default now(),
  unique(user_id, css_var, set, subset)
);
-- RLS: user kann nur eigene Overrides lesen/schreiben
```
- `POST /api/tokens` → `upsert` in Supabase statt Echo
- `GET /tokens` (Server Component) → lädt Overrides aus Supabase per `user_id` und merged sie in `initialTokens`

---

#### US-T02 — Token Overrides zurücksetzen (Sync mit Server)

> Als **eingeloggter Nutzer** möchte ich einen Token auf seinen Ursprungswert zurücksetzen können, und sicherstellen dass dieser Reset auch serverseitig wirksam ist.

**Acceptance Criteria:**
- "Reset"-Aktion im Edit-Sheet löscht den Override in Supabase
- Token zeigt danach wieder seinen Basiswert aus den JSON-Dateien
- localStorage-Eintrag wird ebenfalls entfernt

---

#### US-T03 — "Generate CSS" Button in der Token-UI

> Als **eingeloggter Nutzer** möchte ich per Klick auf einen Button die CSS-Dateien mit meinen Token-Overrides neu generieren lassen, damit ich das Ergebnis direkt im Projekt verwenden kann.

**Acceptance Criteria:**
- Button "Generate CSS" / "Build" sichtbar in der `/tokens`-Seite (nur für eingeloggte Nutzer)
- Klick ruft `POST /api/tokens/build` auf und zeigt Lade-Zustand
- Bei Erfolg: Bestätigung mit Timestamp der letzten Generierung
- Bei Fehler: Fehlermeldung mit stderr-Output

**Technical Notes:**
- `POST /api/tokens/build` führt `sd.config.mjs` via `execFile` aus (Route existiert bereits)
- Der Build muss die Overrides aus Supabase einlesen, bevor er Style Dictionary aufruft, damit Overrides in den generierten CSS-Dateien enthalten sind
- Nur in lokaler Dev-Umgebung nutzbar (execFile nicht in Vercel Serverless); in Production → separater Build-Job oder Edge Function

---

#### US-T04 — Download tokens.css mit Overrides

> Als **eingeloggter Nutzer** möchte ich `tokens.css` herunterladen können, die meine gespeicherten Overrides enthält, nicht die Roh-Werte aus den JSON-Dateien.

**Acceptance Criteria:**
- `GET /api/tokens/download` lädt Overrides aus Supabase (statt nur rohe JSON-Imports)
- Overrides werden in die in-memory CSS-Generierung eingemischt bevor die Datei ausgeliefert wird
- Die generierte CSS enthält den korrekten Wert für jeden überschriebenen Token
- Für nicht-eingeloggte Nutzer: Download mit Roh-Werten (aktuelles Verhalten)

**Technical Notes:**
- `generateTokensCSS()` in `lib/generate-tokens-css.ts` muss eine `overrides` Map als Parameter akzeptieren
- Download-Route lädt Overrides per `user_id` aus Supabase und übergibt sie an `generateTokensCSS()`

---

#### US-T05 — Token Overrides im Team teilen (Workspaces)

> Als **Team-Mitglied** möchte ich Token-Overrides eines Projekts mit meinem Team teilen können, damit alle Teammitglieder mit denselben Token-Werten arbeiten.

**Acceptance Criteria:**
- Overrides können einem `workspace_id` (Projekt) zugeordnet werden, statt nur einem User
- Workspace-Mitglieder können Overrides des Workspaces lesen
- Schreib-Rechte konfigurierbar (Owner / Editor / Viewer)
- Eigene Overrides eines Users überschreiben Workspace-Overrides lokal (Override-Hierarchie: User > Workspace > Base)

**Technical Notes:**
- Erfordert Workspace/Organization-Datenmodell
- RLS-Policy: `workspace_id in (select workspace_id from workspace_members where user_id = auth.uid())`

---

### Abhängigkeiten

```
Supabase Setup
    └── User Management (auth.users)
            ├── US-T01 (Override-Speicherung)
            │       ├── US-T02 (Reset sync)
            │       └── US-T04 (Download mit Overrides)
            ├── US-T03 (Generate CSS Button)
            └── Workspaces/Organizations
                    └── US-T05 (Team Sharing)
```

---

### Out of Scope (vorerst)

- Real-time Sync zwischen mehreren offenen Browser-Tabs (Supabase Realtime)
- Token-Versionierung / History / Audit Log
- Branching von Token-Sets (Git-ähnlicher Workflow)
- Figma Sync (bidirektional über Token Studio API)
