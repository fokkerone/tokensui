# Stand Tokens v2

Stand: 12.12.2026, Branch `feat/tokens-v2`, letzter Commit `ac210e24`.
Plan und Begründungen: `PLAN-TOKENS-V2.md`. Auswahl-Werkzeug: `PLAN-THEMEROLLER-SELECT.md`.

## Kurzfassung

- **Fertig:** Phase 0 (Regressions-Check), Phase 1 (Aufräumen, Punkte 1–9), aus Phase 2 die Prüfregeln und die Unterteile (`$parts`).
- **Noch keine Komponente ist komplett auf v2.** Der Pilot (Phase 3) hat noch nicht begonnen.
- 47 von 56 Komponenten haben eine Token-Datei. 67 Token-Namen passen nicht zur Namensregel, 578 feste Farbklassen stecken noch in den Komponenten.

## Erledigt

| Was | Commit |
| --- | --- |
| Phase 0: Regressions-Check mit Vergleichsstand | `98c03c85` |
| Phase 1.1–1.8: tote Tokens verdrahtet, tote Varianten und `tokens.ts` gelöscht, `--radix-*` ersetzt, alte Token-Dateien entfernt, Größe `default` → `md`, `TOKENS.md` neu | `a8356f8f` … `50ab243d` |
| Phase 1.9: Base-UI-Zustände statt Radix `data-state` (Radio, Checkbox, Tabs, Field, Context Menu) | `c857ef16`, abgenommen |
| Checker: undefinierte `var()` sind Fehler (fand 2 echte Fehler) | `657e660d` |
| Checker: Zähler für Namensregel und feste Farbklassen | `bc88af8e` |
| Phase 2.3: `$parts` in 12 Komponenten, `styles.root` an allen Unterteilen, Themeroller ordnet Unterteile über JSON zu | `ac210e24` |

## Offen

### Phase 2: Regeln und Werkzeuge
- [ ] 2.4 Einheitlicher Styling-Weg: Farben und Zustände in `<name>.module.css`, Layout per Tailwind. Wird im Pilot umgesetzt.
- [ ] `$contexts` im Generator (`sd.config.mjs`), gehört zu Phase 5.

### Phase 3: Pilot (mit deiner Abnahme je Komponente)
- [ ] `button`
- [ ] `input` + `input-group`
- [ ] `card`
- [ ] `menu`
- [ ] Gemeinsame Entscheidung: tragen Namensregel und Styling-Weg?

### Phase 4: Rollout
- [ ] Alle übrigen Komponenten (Tabelle unten), je Komponente ein Commit, Regression 0.
- [ ] Komponenten ohne Token-JSON: JSON anlegen oder als „nur Komposition“ markieren.
- [ ] Danach: Namensregel und feste Farbklassen werden im Checker von Info zu Fehler.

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
- [ ] Layer `theme-overrides` behalten (Empfehlung: ja).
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
| `button` | ja | 92 | 16 | – | ja | 15 | teilweise (Namen, Farben) |
| `button-group` | ja | 1 | – | – | ja | – | fast fertig (Abnahme fehlt) |
| `card` | ja | 21 | 2 | header, title, description, content, footer | – | – | teilweise (Namen) |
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
| `input` | ja | 18 | 2 | – | ja | 29 | teilweise (Namen, Farben) |
| `input-group` | – | – | – | – | – | 11 | offen: kein Token-JSON |
| `item` | ja | 7 | – | – | – | 7 | teilweise (Farben) |
| `label` | ja | 1 | – | – | – | 1 | teilweise (Farben) |
| `menu` | ja | 9 | 1 | item, separator | – | 28 | teilweise (Namen, Farben) |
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
