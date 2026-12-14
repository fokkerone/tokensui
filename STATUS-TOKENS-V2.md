# Stand Tokens v2

Stand: 13.12.2026, Branch `feat/tokens-v2`.
Plan und Begründungen: `PLAN-TOKENS-V2.md`. Auswahl-Werkzeug: `PLAN-THEMEROLLER-SELECT.md`.

## Kurzfassung

- **Fertig:** Phase 0 (Regressions-Check), Phase 1 (Aufräumen, Punkte 1–9), aus Phase 2 die Prüfregeln und die Unterteile (`$parts`).
- **Pilot (Phase 3) technisch fertig:** button, input, input-group, card, menu haben keine festen Farbklassen mehr, Regression 0. Abgenommen am 13.12.2026: Namensregel und Styling-Weg tragen.
- **Rollout (Phase 4) fertig, 13.12.2026:** alle 56 Komponenten (plus neu `float`) folgen Regel 2.4. 0 feste Farbklassen, 0 Token-Klassen in Tailwind-Syntax; der Checker meldet beides jetzt als Fehler. Regression nach jedem Schub: 0 Unterschiede auf 91 Seiten.
- 55 Komponenten haben eine Token-Datei; `checkbox-group` ist reine Komposition (keine Farben, keine Tokens). Namensregel (14.12.2026, Entscheidung A ohne Alias): 51 Token umbenannt (`scripts/rename-tokens.mjs`), die alten Namen funktionieren nicht mehr. 17 der 106 waren ein Checker-Fehler (radio-group.json hat den Präfix `radio`). Die Grammatik kennt jetzt zusätzlich die CSS-Eigenschaften `p`, `offset`, `indent`, `thickness`, `length`, `ring-offset`, `shadow-color`, `placeholder-fg`, `text-transform`, `ratio`, den Zustand `readonly` und verkettete Zustände (`bg-open-hover`).

## Erledigt

| Was | Commit |
| --- | --- |
| Phase 0: Regressions-Check mit Vergleichsstand | `98c03c85` |
| Phase 1.1–1.8: tote Tokens verdrahtet, tote Varianten und `tokens.ts` gelöscht, `--radix-*` ersetzt, alte Token-Dateien entfernt, Größe `default` → `md`, `TOKENS.md` neu | `a8356f8f` … `50ab243d` |
| Phase 1.9: Base-UI-Zustände statt Radix `data-state` (Radio, Checkbox, Tabs, Field, Context Menu) | `c857ef16`, abgenommen |
| Checker: undefinierte `var()` sind Fehler (fand 2 echte Fehler) | `657e660d` |
| Checker: Zähler für Namensregel und feste Farbklassen | `bc88af8e` |
| Phase 2.3: `$parts` in 12 Komponenten, `styles.root` an allen Unterteilen, Themeroller ordnet Unterteile über JSON zu | `ac210e24` |
| Phase 5: `$contexts` (input-group → button), im Themeroller bearbeitbar | `15c63125` |
| Pilot `button`: Fokus-/Invalid-Ring, Disabled-Deckkraft, Varianten link/icon/dashed | `569359f4` |
| Pilot `input`: Ring, Disabled, Parts `addon` und `wrapper`, doppelte cva aus `base.tsx` entfernt | `fef4e939`, `c88882a0` |
| Pilot `input-group`: Höhe, Radius, Hintergrund, Ring, Disabled, Part `addon` | `0ad996d5` |
| Pilot `card`: Parts `heading`, `toolbar`, Titel-Zeilenhöhe/-Laufweite, Accent-Abstand | `1d1193e1` |
| Pilot `menu`: Popup, Item-Zustände (inkl. destructive), Gruppen-Label, Separator, Shortcut | `5db22d7e`, `c88882a0` |

## Offen

### Phase 2: Regeln und Werkzeuge
- [x] 2.4 Einheitlicher Styling-Weg, entschieden 13.12.2026: alles, was über Komponenten-Tokens überschreibbar ist, in `<name>.module.css`; reine Tailwind-Klassen ohne Token bleiben Tailwind. Ring und Schatten gemeinsam im Modul (Regel: `PLAN-TOKENS-V2.md`, 2.4).
- [x] Pilot-Komponenten nachgezogen (`3f7fc26c` … `4ef4c308`).
- [x] Checker: feste Farbklassen und Token-Klassen in Tailwind-Syntax sind Fehler (`a6293c99`).
- [x] `scripts/new-component.mjs` folgt der Regel (`29a5c56a`).
- [x] Werkzeuge: `scripts/colors-to-tokens.mjs` (feste Farbe → Token im JSON, dunkler Wert aus `dark:`) und `scripts/tokens-to-module.mjs` (Token-Klasse → Regel im Modul, von Tailwind selbst kompiliert, Kaskade bleibt erhalten).
- [x] Jede `*.module.css` und jede generierte `tokens.module.css` wiederholt die Layer-Reihenfolge aus `globals.css` (`f3e96967`). Grund: der Bundler lädt Modul-CSS teils vor `globals.css` (Tooltip im Layout), dann landete `components` unter `base`.
- [x] `$contexts` im Generator (`sd.config.mjs`), gehört zu Phase 5.

### Phase 3: Pilot (mit deiner Abnahme je Komponente)
- [x] `button` (abgenommen 13.12.2026)
- [x] `input` + `input-group` (abgenommen 13.12.2026)
- [x] `card` (abgenommen 13.12.2026)
- [x] `menu` (abgenommen 13.12.2026)
- [x] Gemeinsame Entscheidung: Namensregel und Styling-Weg tragen (13.12.2026: ja).
- [ ] Offen: alte Namen außerhalb der Grammatik umbenennen (mit Alias) oder Grammatik erweitern (`PLAN-TOKENS-V2.md`, „Ergebnis Pilot“, Punkt 3).

### Phase 4: Rollout
- [x] Alle übrigen Komponenten, je Komponente ein Commit, Regression 0 (13.12.2026).
- [x] Komponenten ohne Token-JSON: context-menu, field, form, toolbar, phone-input, preview-card, fieldset haben jetzt eine; `checkbox-group` ist „nur Komposition“.
- [x] Feste Farbklassen und Token-Klassen im Checker als Fehler.
- [x] Namensregel im Checker als Fehler (14.12.2026), 0 Verstöße, Regression 0.

#### Befunde beim Rollout (Verhalten, nicht nur Code)
- **Folge von Regel 2.4:** eine schlichte `className`-Utility von außen (z. B. `bg-transparent`) schlägt jetzt die Zustands-Styles der Komponente (`data-active`, `hover` …), weil diese im Modul-Layer liegen. Vorher gewann je nach Tailwind-Sortierung mal die eine, mal die andere. Wer einen Zustand überschreiben will, schreibt den Zustand mit (`data-active:bg-…`). Betroffen war nur die Docs-Seite (Preview/Code-Tabs, `2e2c7374`).
- **Badge:** `text-[--badge-text-light,var(--badge-bg)]` war ungültiges CSS, die Textfarbe von light/outline/ghost war nie die Tönung. Nicht mitgenommen (Regression 0). Wenn gewünscht: `color: var(--badge-text-light, var(--badge-bg))` im Modul.
- **phone-input:** `style-vega:` … `style-mira:` sind in diesem Projekt nicht definiert und erzeugen kein CSS.
- **Docs-Tabs:** die Unterstrich-Klassen nutzen Radix-Syntax (`data-[state=active]`) und greifen bei Base UI nie.
- **navigation-menu:** ein Link mit `navigationMenuTriggerStyle()` braucht die Link-Regeln vor den Trigger-Regeln (Reihenfolge in `variants.ts`).

### Phase 5: Kompositionen (Kontext-Tokens)
- [ ] `$contexts` im Eltern-JSON, Generator schreibt `.root :where([data-slot=…])`.
- [ ] Globale `--icon-size` / `--icon-fg`.
- [ ] Erste Kontexte: input-group, button, menu-item/select-item/command-item, card, alert, sidebar, field, tabs-trigger.
- [ ] Theme-Ausnahme `orange` (`--button-radius` in Card) in den Kontext-Block umziehen.

### Phase 6: Themeroller
- [ ] **Auswahl-Werkzeug** (neu, siehe `PLAN-THEMEROLLER-SELECT.md`).
- [ ] Inspector gruppiert nach Teil → Variante → Zustand, Abschnitt „Kontext“.
- [ ] Zustands-Vorschau (Hover/Active/Focus/Disabled erzwingen).
- [ ] Graph: Kontext-Kanten in eigener Farbe.
- [ ] Scope-Badge berücksichtigt Kontexte.

### Offene Entscheidungen
- [x] Layer `theme-overrides` behalten — entschieden 13.12.2026: ja.
- [ ] Reihenfolge: zuerst Auswahl-Werkzeug oder zuerst Pilot?

## Komponenten

Spalten:
- **Namen außerhalb Grammatik:** Token-Namen, die nicht `--{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]` folgen.
- **Farb-Modul:** Es gibt `<name>.module.css` für Farben und Zustände (v2-Weg).
- **Feste Farbklassen:** Klassen wie `bg-primary`, die ein Theme nicht pro Komponente ändern kann.
- **Stand „fast fertig“** heißt nur: keine messbaren Restpunkte. Fertig ist eine Komponente erst nach Abnahme im Themeroller.

| Komponente | Token-JSON | Tokens | Namen außerhalb Grammatik | `$parts` | Farb-Modul | feste Farbklassen | Stand |
| --- | :-: | --: | --: | --- | :-: | --: | --- |
| `accordion` | ja | 4 | – | – | – | 5 | teilweise (Farben) |
| `alert` | ja | 19 | – | icon | – | 44 | teilweise (Farben) |
| `alert-dialog` | ja | 4 | – | – | – | 6 | teilweise (Farben) |
| `aspect-ratio` | ja | 1 | 1 | – | – | – | teilweise (Namen) |
| `autocomplete` | ja | 21 | – | input, popup, list, item | ja | 22 | teilweise (Farben) |
| `avatar` | ja | 22 | 3 | badge, status | – | 6 | teilweise (Namen, Farben) |
| `badge` | ja | 39 | 9 | – | ja | 2 | teilweise (Namen, Farben) |
| `breadcrumb` | ja | 3 | – | separator | – | 3 | teilweise (Farben) |
| `button` | ja | 112 | 16 | – | ja | – | Pilot, Abnahme fehlt (Namen) |
| `button-group` | ja | 1 | – | – | ja | – | fast fertig (Abnahme fehlt) |
| `card` | ja | 26 | 2 | header, title, description, content, footer, heading, toolbar | – | – | Pilot, Abnahme fehlt (Namen) |
| `carousel` | ja | 3 | 1 | – | – | – | teilweise (Namen) |
| `checkbox` | ja | 8 | – | – | – | 18 | teilweise (Farben) |
| `checkbox-group` | – | – | – | – | – | – | offen: kein Token-JSON |
| `collapsible` | ja | 2 | – | – | – | – | fast fertig (Abnahme fehlt) |
| `combobox` | ja | 13 | – | chips, chip, item | – | 22 | teilweise (Farben) |
| `command` | ja | 4 | 1 | – | – | 10 | teilweise (Namen, Farben) |
| `context-menu` | – | – | – | – | – | 27 | offen: kein Token-JSON |
| `dialog` | ja | 5 | – | – | – | 2 | teilweise (Farben) |
| `field` | – | – | – | – | – | 10 | offen: kein Token-JSON |
| `fieldset` | – | – | – | – | – | 1 | offen: kein Token-JSON |
| `form` | – | – | – | – | – | 6 | bleibt Radix, nur Komposition |
| `hover-card` | ja | 5 | 2 | – | – | 1 | teilweise (Namen, Farben) |
| `input` | ja | 44 | 2 | addon, wrapper | ja | – | Pilot, Abnahme fehlt (Namen) |
| `input-group` | ja | 21 | – | addon | – | – | Pilot, Abnahme fehlt |
| `item` | ja | 7 | – | – | – | 7 | teilweise (Farben) |
| `label` | ja | 1 | – | – | – | 1 | teilweise (Farben) |
| `menu` | ja | 40 | 1 | item, separator, popup, group-label, shortcut | – | – | Pilot, Abnahme fehlt (Namen) |
| `menubar` | ja | 5 | – | item | – | 27 | teilweise (Farben) |
| `meter` | ja | 2 | – | – | – | 2 | teilweise (Farben) |
| `navbar` | ja | 6 | – | – | – | 2 | teilweise (Farben) |
| `navigation-menu` | ja | 8 | 1 | trigger, link | – | 25 | teilweise (Namen, Farben) |
| `number-field` | ja | 12 | – | – | – | 14 | teilweise (Farben) |
| `phone-input` | – | – | – | – | – | 5 | offen: kein Token-JSON |
| `popover` | ja | 4 | – | – | – | 4 | teilweise (Farben) |
| `preview-card` | – | – | – | – | – | 5 | offen: kein Token-JSON |
| `progress` | ja | 6 | 2 | – | – | 6 | teilweise (Namen, Farben) |
| `radio-group` | ja | – | – | – | – | 14 | offen: JSON ist leer |
| `resizeable` | ja | 5 | 4 | – | – | 3 | teilweise (Namen, Farben) |
| `scroll-area` | ja | 3 | 1 | thumb | – | 2 | teilweise (Namen, Farben) |
| `select` | ja | 10 | – | – | – | 20 | teilweise (Farben) |
| `separator` | ja | 3 | 3 | – | – | 8 | teilweise (Namen, Farben) |
| `sheet` | ja | 3 | – | – | – | 5 | teilweise (Farben) |
| `sidebar` | ja | 11 | 3 | – | – | 54 | teilweise (Namen, Farben) |
| `skeleton` | ja | 1 | – | – | – | 1 | teilweise (Farben) |
| `slider` | ja | 4 | – | thumb | – | 5 | teilweise (Farben) |
| `spinner` | ja | 5 | – | – | – | – | fast fertig (Abnahme fehlt) |
| `switch` | ja | 8 | – | – | – | 28 | teilweise (Farben) |
| `tabs` | ja | 44 | 9 | list | – | 20 | teilweise (Namen, Farben) |
| `textarea` | ja | 11 | – | – | – | 10 | teilweise (Farben) |
| `toast` | ja | 7 | 3 | – | – | 8 | teilweise (Namen, Farben) |
| `toggle` | ja | 20 | – | – | – | 10 | teilweise (Farben) |
| `toggle-group` | ja | 2 | – | – | – | – | fast fertig (Abnahme fehlt) |
| `toolbar` | – | – | – | – | – | 6 | offen: kein Token-JSON |
| `tooltip` | ja | 7 | 1 | – | – | 6 | teilweise (Namen, Farben) |
| `tree` | ja | 7 | 2 | – | – | 12 | teilweise (Namen, Farben) |

Zahlen neu messen: `node scripts/token-status.mjs` (gleiche Regeln wie der Checker).
