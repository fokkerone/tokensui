# Plan: Component-Tokens v2 (Erweiterung, Sub-Komponenten, Kompositionen, Aufräumen)

Stand: 12.12.2026. Grundlage: Bestandsaufnahme in `REPORT-TOKEN-SYSTEM.md`.

Leitregel für alle Phasen: **Die Default-Werte neuer Tokens entsprechen exakt den heutigen harten Klassen.** Dann ist die Regression für jede Phase „0 Unterschiede“, und jede Abweichung ist ein Fehler, keine Geschmacksfrage.

---

## Phase 0: Regressions-Harness (Voraussetzung für alles)

Es gibt schon `tests/regression/preset.spec.ts`. Es speichert pro Seite die berechneten Styles der ersten Instanz je `data-slot` und einen Screenshot unter `.regression/{data,shots}/$PHASE`.

Erweitern:

- [ ] Seitenliste aus `content/docs/(components)/*` ableiten statt 14 fest eingetragener Seiten.
- [ ] Alle Instanzen erfassen, Schlüssel `slot#index`, nicht nur die erste.
- [ ] Property-Liste ergänzen: `width`, `min-width`, `max-width`, `margin-*`, `padding-right/bottom`, `border-*-color/width` für alle Seiten, `line-height`, `opacity`, `outline-*`.
- [ ] Zustände erfassen: `:hover`, `:focus-visible`, `:active` und `[data-disabled]`. Chrome erzwingt Pseudo-Klassen über CDP (`CSS.forcePseudoState`).
- [ ] Themes erfassen: `default` plus ein Theme mit Komponenten-Overrides (`orange`).
- [ ] `scripts/regression-diff.mjs`: vergleicht `before` mit `after` und gibt pro Seite, Slot und Property die Differenz aus. Pixel-Diff der Screenshots mit `pixelmatch` (ist über Playwright schon vorhanden).
- [ ] npm-Skripte: `regression:baseline` (PHASE=before) und `regression:check` (PHASE=after + Diff, Exit 1 bei Differenz).

Ergebnis: Ein Befehl sagt, ob eine Token-Änderung irgendwo sichtbar etwas verändert.

## Phase 1: Aufräumen (darf nichts sichtbar ändern)

| # | Was | Umfang | Regression |
| --- | --- | --- | --- |
| 1 | ✅ Ungenutzte `*Radix`-CVA-Varianten löschen; weitere tote Varianten (collapsible, navigation-menu, switch, tooltip, hover-card) gelöscht; `card`, `select`, `command`, `avatar-status` an ihre bis dahin wirkungslosen Tokens angeschlossen (Token-Werte = bisheriges Aussehen) | Einzige sichtbare Änderung: `AvatarStatus variant="away"` ist gelb statt grau |
| 2 | ✅ `tokens.ts` je Komponente löschen (45 Dateien, 45 `*-tokens`-Registry-Einträge, Gerüst-Skript, Doku-Diagramm) | 28 veraltete Namen, nur `tooltip/variants.ts` importiert eine; ersetzen durch generierte `lib/component-tokens-data.ts` (existiert) | 0 |
| 3 | ✅ Radix-Reste in Klassen (context-menu, popover; auch `--radix-*-available-height` → `--available-height`): `origin-(--radix-popover-content-transform-origin)` u. ä. → Base-UI-`--transform-origin` | nach `git grep -- --radix-` | Animation-Origin wird **richtig**, gewollte Änderung |
| 4 | ~~Tote globale Variablen entfernen~~ **Entscheidung: Tailwind-Basis-Tokens werden NICHT gelöscht** (Palette, `--line-height-*`, `--shadow*`, `--easing-*`, `--animation-*`, `--perspective-*`, `--aspect-*`, Skalen). Nur nachweislich tote Projekt-Variablen ohne Tailwind-Bezug kommen weg. ✅ **Ergebnis:** nach Abzug von 292 Tailwind-Namensraum- und 46 DTCG-Entsprechungs-Variablen bleiben 8 (`--brand-primary*`, Skalen-Randstufen `2xs`/`2xl`); beide sind dokumentierte öffentliche API → **nichts gelöscht** | – | 0 |
| 5 | ✅ Theme-Leichen: `--sidebar-background` (alle 4 Themes, wird nie gelesen) entfernt. `--components-height-2xs` ist inzwischen in der Skala definiert und bleibt | 4 Einträge | 0 |
| 6 | ✅ Alte Root-JSONs `tokens/*.json` (8 Dateien, von SD ausgeschlossen, `palette`/`motion` identisch mit `tokens/base`) löschen, `app/api/tokens/download/route.ts` auf `tokens/base` + `tokens/semantic` umstellen | 8 Dateien | Download-Route manuell prüfen |
| 7 | ✅ Größe `default` → `md` in Tokens (`item`) und CVA (`item`, `sidebar`-Menübutton, `alert-dialog`, `code`, `github-button`, `data-grid-table`) inkl. `data-[size=…]`-Selektoren und API-Doku. Nicht betroffen: `button.default` (Farbvariante), `sidebar.width.default` (Modus), `aspect-ratio.default` (Fallback). Ursprünglich: Größen-Vokabular vereinheitlichen: `default/sm/xs` (item, card) und `sm/md/lg` gemischt; `size` vs `height` vs `text` | nur JSON-Namen + Verbrauch | 0 |
| 8 | ✅ `TOKENS.md`, `TOKENS-PLAN.md` zusammenführen und auf Ist-Stand bringen (`TOKENS-PLAN.md` gelöscht, offene Punkte stehen hier) | Doku | – |
| 9 | ✅ Radix-Zustands-Selektoren `data-[state=open|closed|checked|…]` in Base-UI-Komponenten auf Base-UI-Attribute (`data-open`, `data-closed`, `data-checked`, …) umstellen. Je Komponente prüfen, ob das Attribut wirklich von Base UI kommt oder selbst gesetzt wird (stepper, table, data-grid) | ~40 Stellen in 20 Dateien | **sichtbar** (Animationen/Zustände greifen dann), mit User abnehmen |
|   | **Ergebnis:** umgestellt in `checkbox` (Minus-Icon bei indeterminate), `radio-group` (gewählt = Primärfarbe, vorher unsichtbar), `tabs` (aktiv: Schatten, `line` = Primärtext), `field` (Choice-Card), `context-menu` (Popup-Animationen, offener Sub-Trigger). Nur tote Duplikate entfernt: `accordion`, `switch`. Bleiben: `accordion-menu`, `dropdown-menu`, `filters`, `data-grid-*` (Radix), `table`, `stepper`, `sidebar` (eigenes `data-state`) | | abgenommen |

Nach jedem Punkt: `pnpm tokens:all`, `tsc`, `regression:check`.

## Phase 2: Taxonomie und Generator

### 2.1 Namens-Grammatik (fest, vom Checker geprüft)

```
--{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]
```

| Baustein | Erlaubte Werte |
| --- | --- |
| part | `data-slot` ohne Komponenten-Präfix (`card-header` → `header`) |
| variant | Werte der CVA-Variante `variant` (`default`, `outline`, `ghost`, …) |
| property | `height`, `width`, `min-width`, `max-width`, `px`, `py`, `mx`, `my`, `gap`, `radius`, `border-width`, `border`, `bg`, `fg`, `muted-fg`, `ring`, `shadow`, `text`, `weight`, `leading`, `tracking`, `icon-size`, `opacity`, `duration` |
| state | `hover`, `active`, `focus`, `disabled`, `selected`, `open`, `invalid` |
| size | `xs`, `sm`, `md`, `lg`, `xl` (kein `default` mehr) |

Bedeutung der vom User genannten Begriffe in dieser Grammatik:

- **Höhe / Breite** → `height`, `width`, `min-width`, `max-width`
- **Padding** → `px`, `py` (bei Bedarf `pt`/`pb`, nur wo asymmetrisch)
- **Margin** → `mx`/`my`, **nur für innere Versätze** (Icon-Ausrichtung, Abstand Titel→Beschreibung). Komponenten bekommen keinen äußeren Margin, das ist Sache des Layouts.
- **Border** → `border-width` (Maß) und `border` (Farbe)
- **Hover / Active** → Zustand am Farb-Token: `bg-hover`, `fg-active`, `border-focus`
- **Muted** → Rolle für Sekundärtext und gedämpfte Flächen: `muted-fg`, Variante `muted`
- **Font-Size / Weight** → `text`, `weight` (+ `leading`)

### 2.2 Wo die Erweiterung sinnvoll ist (Matrix nach Klasse)

| Klasse | Komponenten | Tokens |
| --- | --- | --- |
| Controls | button, toggle, toggle-group, input, textarea, select-trigger, number-field, combobox, autocomplete, tabs-trigger | height·px·gap·text·weight·radius·border-width je Size; bg·fg·border je Variante × hover/active/focus/disabled; ring; icon-size |
| Auswahl-Controls | checkbox, radio, switch, slider | size·radius·border-width; bg·border je checked/unchecked × hover/disabled; thumb-* als Part |
| Surfaces | card, dialog, sheet, popover, hover-card, tooltip, alert, toast, menu/select/command-Popup | bg·fg·border·border-width·radius·shadow·px·py·gap·width/max-width |
| Listen-Items | menu-item, select-item, command-item, item, tree-item, sidebar-menu-button, navigation-menu-link | height·px·py·gap·radius·text; bg·fg × hover/active(selected)/disabled; icon-size; shortcut-fg |
| Text-Parts | title, description, label, legend | text·weight·leading·fg/muted-fg·my |
| Indikatoren | badge, avatar, progress, meter, spinner, skeleton, separator | size·radius·bg·fg; indicator-bg |
| Nur Layout | aspect-ratio, collapsible, resizeable, scroll-area, carousel, button-group | keine Erweiterung, höchstens gap/handle-* |

Erwartetes Volumen: heute 527 Tokens. Die 701 harten Farbklassen, 395 harten Maße und 156 harten Typo-Klassen ergeben realistisch **+800 bis +1000 Tokens**. Das Themeroller-UI muss deshalb nach Part → Variante → Zustand gruppieren (Phase 6).

### 2.3 Sub-Komponenten (Parts) ✅

**Umgesetzt (abweichend vom Entwurf unten):** `$parts` ist eine Liste von Part-Namen im Eltern-JSON, z. B. `"$parts": ["header", "title"]`. Die Tokens bleiben flach (`header-px`), damit sich keine öffentliche Variable umbenennt. Weicht der Slot vom Token-Präfix ab, gilt die Objektform `{ "fallback": "text" }` (Slot `avatar-fallback` → Tokens `avatar-text-*`). Eingetragen in 12 Komponenten: card, alert, autocomplete, avatar, breadcrumb, combobox, menu, menubar, navigation-menu, scroll-area, slider, tabs. `styles.root` nachgerüstet an alert-icon, breadcrumb-separator, combobox-item/-chip, menu-item/-separator (Regression: 0 Unterschiede). Checker prüft beide Regeln als Fehler. Themeroller: `lib/token-catalog.ts` setzt `part` am Token, `family()` und `partForSlot()` nutzen es zuerst; die Präfix-Heuristik bleibt nur als Rückfall für Slots ohne Part.

Ursprünglicher Entwurf:


- JSON: Parts als verschachtelte Gruppe mit Marker, damit der Generator Part und Property sicher trennt:
  ```json
  "card": { "radius": {…}, "$parts": { "header": { "px": {…} }, "title": { "text": {…}, "weight": {…} } } }
  ```
- **Jedes Part-Element bekommt `styles.root`** (heute nur bei autocomplete, select, popover konsequent). Gründe:
  1. Portale (Popup von Menu, Select, Popover, Dialog) hängen nicht unter dem Root-Element und erben die `--c-*` sonst nicht.
  2. Ein öffentliches Token, das auf einem Part gesetzt wird (`[data-slot=card-header] { --card-px: 2rem }`), wirkt nur, wenn `--c-*` dort neu berechnet wird.
- Checker-Regel neu: Jeder Part in `$parts` muss einen gleichnamigen `data-slot` in `base.tsx` haben, und jedes Element mit `data-slot` und Token-Verbrauch muss `styles.root` tragen.
- Themeroller: `partForSlot` liest die Parts aus dem JSON statt aus Präfix-Heuristik.

### 2.4 Styling-Weg vereinheitlichen

Heute zwei Wege: 5 Komponenten mit `<name>.module.css` (button, badge, input, button-group, autocomplete), ~40 nur mit Tailwind-Arbitrary-Werten.

Regel ab v2 (**entschieden 13.12.2026**, ersetzt die frühere Regel und das Pilot-Ergebnis Punkt 1):
- **Alles, was über Komponenten-Tokens überschreibbar ist** (jede Nutzung von `--c-*`, egal ob Farbe, Zustand, Maß oder Layout) → `<name>.module.css` in `@layer components`. Keine `-(--c-*)`-Werte mehr in Tailwind-Klassen.
- **Alles, was mit normalen Tailwind-Klassen gestylt ist** (kein Token, z. B. `flex`, `items-center`, `truncate`, `sr-only`) → bleibt Tailwind.
- Fokus-Ring und Schatten: Tailwind setzt beide gemeinsam als `box-shadow` (`--tw-ring-shadow` + `--tw-shadow`). Sobald einer der beiden ein Token ist, gehören **beide** ins Modul und werden dort zusammengesetzt (`box-shadow: var(--c-…-shadow), 0 0 0 3px var(--c-…-ring)`); am Element dann keine `ring-*`/`shadow-*`-Klassen. Sonst überschreibt der eine den anderen (gesehen bei `button-dashed-shadow`).
- Folge: Die Pilot-Komponenten nutzen `--c-*` noch in Tailwind-Klassen (button 8, input/input-group 25, card 28, menu 74; alle Komponenten 524 Stellen) und werden nachgezogen. Der Checker bekommt eine Info-Metrik „`(--c-*)` in Klassen“, die nach Phase 4 Fehler wird.
- Das Gerüst `scripts/new-component.mjs` erzeugt beides schon so.

### 2.5 Generator- und Checker-Erweiterungen

- [x] **Neue Fehler-Regel: `var(--x)` auf eine nirgends definierte Variable** (fand Tippfehler `--offset-y` in toast, totes `--clock-shadow`) (in JSON, Modulen, Klassen). Hätte den `--component-*`/`--components-*`-Fehler sofort gezeigt.
- [x] Info-Metrik (kein Fehler, kein `--strict`-Abbruch): harte semantische Farbklasse (`bg-primary`, `text-muted-foreground`, …) in einer Komponente, die ein Token-JSON hat. Zähler als Fortschrittsmetrik (Start: 507 in Komponenten mit Token-JSON).
- [x] Grammatik-Prüfung der Token-Namen (2.1), vorerst als Info-Metrik (Start: 76 von 496 Namen außerhalb). Wird Fehler, sobald Phase 4 durch ist.
- [x] `$parts`: `sd.config.mjs` braucht keine Änderung (Liste wird ignoriert, Ausgabe identisch); Auswertung in Checker und Themeroller.
- [x] `$contexts` (Phase 5) in `sd.config.mjs` auswerten.

**Umsetzung (13.12.2026):** alle Komponenten umgestellt, Werkzeuge `scripts/colors-to-tokens.mjs` und `scripts/tokens-to-module.mjs`. Die Modul-Regeln kompiliert Tailwind selbst, deshalb bleiben Werte identisch; Ring und Schatten setzen weiter die `--tw-*`-Variablen, damit sie sich kombinieren. Klassen, die einer Token-Klasse vorher unterlagen, wandern mit; Klassen für fremde Komponenten (`<Button className=…>`) bekommen einen verdoppelten Selektor.

## Phase 3: Pilot (je eine Komponente pro Klasse)

`button` (Control, hat schon das meiste), `input` + `input-group` (Control + Komposition), `card` (Surface mit Parts), `menu` (Popup + Listen-Items, Portal).

Pro Komponente:
1. Harte Klassen inventarisieren.
2. Tokens mit identischen Defaults ins JSON aufnehmen.
3. Klassen auf `--c-*` bzw. Modul-CSS umstellen.
4. `tokens:all`, `tsc`, `regression:check` = 0.
5. Im Themeroller testen: Part-Chip, Zustände, Graph.

Abnahme Pilot: Danach entscheiden wir gemeinsam, ob Grammatik und Weg so tragen, bevor 40 Komponenten folgen.

**Ergebnis Pilot (13.12.2026):** alle fünf ohne feste Farbklassen, Regression 0 (plus Vorher/Nachher-Messung offener Menüs, Fokus, Invalid, Disabled, Hell/Dunkel).

Erkenntnisse und offene Entscheidungen:
1. **Styling-Weg (2.4):** Modul-CSS nur, wo es Wiederholung spart (Varianten × Größen in button/input). Zustände bleiben Tailwind mit `-(--c-*)` (`focus-visible:ring-(--c-…)`, `has-[…]:border-(--c-…)`), weil Tailwind den Ring über `--tw-ring-shadow` mit `shadow-*` kombiniert: ein `box-shadow` im Modul wird vom Fokus-Ring ersetzt (gesehen bei `button-dashed-shadow`). ~~Vorschlag: so als Regel festschreiben.~~ **Verworfen 13.12.2026**, neue Regel siehe 2.4: alles Token-Überschreibbare ins Modul, Ring und Schatten dort gemeinsam.
2. **Zustand `highlighted`** (Base UI, Menü-Items) ist kein Grammatik-Zustand. Abgebildet als `hover` (Zeiger *und* Tastatur), `focus` bleibt `:focus`. **Entschieden 13.12.2026: so lassen.**
3. **Alte Namen außerhalb der Grammatik** nicht umbenannt (öffentliche Tokens, Themes könnten sie setzen): button 16 (`letter-spacing-*`, `px-icon-*`, `icon-only-*`, `text-transform`), input 2 (`bg-readonly`, `placeholder`), card 2 (`accent-p`, `content-p`), menu 1 (`content-padding`). Ausnahme: `menu-icon-size` → `menu-item-icon-size` (nirgends gesetzt). Entscheidung: umbenennen mit Alias oder Grammatik erweitern (`p`, `padding`, `letter-spacing`, `placeholder`).
4. **Bewusste Änderung:** input in Dark Mode, gleichzeitig fokussiert und invalid: vorher gewann Invalid (nur Dark, Nebeneffekt von `dark:`), jetzt wie in Hell der Fokus-Rahmen.
5. **Doppelte Definitionen:** `input/base.tsx` hatte eigene Kopien von `inputGroupVariants`/`inputWrapperVariants`, die von `variants.ts` abwichen. Jetzt nur noch `variants.ts` (Inhalt der genutzten Fassung).
6. **Kontexte:** `kbd` hat kein Token-JSON, daher noch kein Kontext input-group → kbd (`[&>kbd]:rounded-[calc(var(--radius)-5px)]` bleibt). Icons laufen bis zur globalen `--icon-size`-Familie über Part-Tokens (`addon-icon-size`).
7. **Themeroller:** Popups sind in der Vorschau geschlossen, deshalb zeigt menu „0 of 40 used“. Braucht die Zustands-Vorschau aus Phase 6 (Popup offen erzwingen).
8. Checker: `styles.root` wird jetzt auch unter anderem Importnamen erkannt (`tokenStyles.root`).

## Phase 4: Rollout nach Klassen

Reihenfolge nach Anzahl harter Werte und Sichtbarkeit: sidebar, menubar, navigation-menu, select, combobox, context-menu, command, alert, switch, tabs, autocomplete, checkbox, radio-group, field, item, sheet, dialog, popover, tooltip, toast, … (Liste aus `REPORT-TOKEN-SYSTEM.md`, Abschnitt 2). Je Komponente ein Commit, je Commit Regression 0.

Komponenten ohne Token-JSON (context-menu, field, fieldset, form, input-group, phone-input, preview-card, toolbar, checkbox-group) bekommen eins oder werden bewusst als „nur Komposition“ markiert (z. B. context-menu nutzt menu-Tokens).

## Phase 5: Kompositionen (Kontext-Tokens)

**Problem:** Icon im Input, Avatar im Button, Button in InputGroup, Badge im Menu-Item. Das Kind soll im Kontext anders aussehen, und das muss ein Theme ändern können.

**Mechanismus:** Das Modell öffentlich → privat erlaubt das schon. Das Kind liest `--avatar-size-md`, also kann jeder Vorfahr den Wert setzen. Es fehlt nur eine geordnete Quelle dafür.

1. Der **Eltern-JSON** deklariert, was er an Kinder weitergibt:
   ```json
   "input-group": {
     "$contexts": {
       "avatar": { "size-md": { "$value": "1.25rem" } },
       "button": { "height-md": { "$value": "calc(var(--c-input-group-height) - 0.5rem)" }, "radius": { "$value": "var(--radius-sm)" } },
       "icon":   { "size": { "$value": "1rem" }, "fg": { "$value": "var(--muted-foreground)" } }
     }
   }
   ```
2. Der Generator schreibt in `input-group/tokens.module.css`:
   ```css
   @layer component-tokens {
     .root :where([data-slot='avatar']) {
       --avatar-size-md: var(--input-group-avatar-size-md, 1.25rem);
     }
   }
   ```
   - Der Kontextwert ist selbst ein **öffentliches Token des Eltern** (`--input-group-avatar-size-md`), also im Themeroller unter „input-group → Kontext → avatar“ editierbar und per Theme setzbar.
   - `:where()` hält die Spezifität bei 0. Eine Instanz-Klasse `[--avatar-size-md:2rem]` (Layer `utilities`) gewinnt weiterhin.
   - Gesetzt wird auf dem **Kind**, nicht auf dem Eltern-Root, damit es nicht in fremde Tiefen leckt (z. B. Avatar in einem Popover, das in der InputGroup geöffnet wird). Wo nötig mit Kind-Kombinator (`> :where(...)`).
3. **Icons** sind keine Komponenten. Neue globale Familie `--icon-size` und `--icon-fg`, verbraucht von einer Basisregel `svg:not([class*='size-'])` in den Komponenten, die Icons enthalten. Jede Komponente setzt `--icon-size` aus ihrem eigenen `icon-size-{size}`. Ein Kontext kann es überschreiben. Ersetzt die heute 150 `[&_svg]`- und `[&_[data-slot=…]]`-Selektoren schrittweise.
4. **Größen-Vererbung** (Button `sm` in InputGroup `sm`): vorerst explizit über `$contexts`. Eine automatische Größen-Kaskade (`data-size` erben) ist ein späterer Schritt (siehe Bericht).
5. Theme-JSON bekommt einen Block `contexts`. Der heutige Einzelfall `[data-theme='orange'] [data-slot='card'] { --button-radius }` wird dorthin migriert.

**Umsetzung (13.12.2026), Pilot `input-group` → `button`:**
1. ✅ Generator: `$contexts` im Komponenten-JSON → zweiter `.root`-Block in `<eltern>/tokens.module.css`, der `--<kind>-<token>: var(--<eltern>-<kind>-<token>, <default>)` setzt, Dark über `$extensions.mode.dark`. **Abweichung vom Plan:** gesetzt auf dem Eltern-Root und vererbt, nicht per `:where([data-slot='<kind>'])`. Grund: Als `asChild`-Trigger trägt der Button `data-slot="dropdown-menu-trigger"` und wäre sonst nicht erreichbar. Ein Parser in `sd.config.mjs` blendet `$contexts` für Style Dictionary aus; Komponenten nur mit Kontexten (input-group) schreibt die Schleife selbst.
2. ✅ Katalog: Kontext-Tokens als öffentliche Tokens des Eltern mit Feld `context`; Prüfer: Kind muss existieren und das Token muss ein öffentliches Token des Kindes sein.
3. ✅ `input-group.json` neu (nur `$contexts.button`), `InputGroupButton` gibt `size` an den Button weiter, die harten Klassen (`h-6`, `px-1.5`, `rounded-[calc(var(--radius)-3px)]`, `size-3.5` …) werden durch die Kontext-Defaults ersetzt. Regression: `xs` und Dropdown-Trigger 0. Bewusste Änderung: `size="sm"` hatte keine Klassen und lief als `md`-Button (36px); jetzt echter `sm`-Button (32px), wie im Original von shadcn. Unsichtbar: Icon-Buttons haben `min-width`/`gap`/`font-weight` des Buttons statt der `md`-Werte (nur ein Icon, kein Text).
4. ✅ Inspector: Abschnitt „button in input-group“ zeigt und bearbeitet die Kontext-Tokens; beim Eltern ein eigener Abschnitt „Contexts“.

Erste Kontexte (nach heutiger Nutzung im Code):

| Eltern | Kinder |
| --- | --- |
| input-group | icon, avatar, button, kbd, spinner |
| button | icon, avatar, badge, spinner, kbd |
| menu-item / select-item / command-item | icon, avatar, badge, shortcut |
| card | button, avatar |
| alert | icon, button |
| sidebar | button, input, badge |
| field | label, description, input |
| tabs-trigger | icon, badge |

## Phase 6: Themeroller

- [ ] **Auswahl-Werkzeug** für Elemente und Komponenten in Komponenten, Plan in `PLAN-THEMEROLLER-SELECT.md`. Gesamtstand: `STATUS-TOKENS-V2.md`.

- [ ] Inspector gruppiert: Part → Variante → Zustand; neue Sektion „Kontext“ pro Komponente.
- [ ] Zustands-Vorschau: Umschalter Hover/Active/Focus/Disabled, der in der Vorschau `data-force-state` setzt (Modul-CSS liest `:hover, [data-force-state=hover]`).
- [ ] Graph: Kontext-Kanten (input-group → avatar-size-md) in eigener Farbe.
- [ ] Scope-Badge berücksichtigt Kontexte.

## Reihenfolge und Commits

0 → 1 (je Punkt ein Commit) → 2 → 3 (Abnahme mit dir) → 4 (je Komponente ein Commit) → 5 → 6.
Nach jedem Commit: `pnpm tokens:all`, `tsc`, `pnpm regression:check`.

## Offene Entscheidungen

1. ~~Größe `default` abschaffen?~~ **Entschieden:** `default` entfällt als Größe, in Tokens **und** in CVA heißt die mittlere Größe immer `md`.
2. `$parts`/`$contexts` als Marker im JSON oder eigene Dateien `tokens/contexts/*.json`? (Empfehlung: im Eltern-JSON, dann liegt alles zu einer Komponente an einer Stelle.)
3. ~~Palette-Farben behalten?~~ **Entschieden:** Alle Tailwind-Basis-Tokens bleiben.
4. Layer `theme-overrides` behalten? Nach Phase 5 braucht ihn nur noch der Kontext-Block der Themes. **Entschieden 13.12.2026: behalten.**
