# Bericht: Einschätzung des Token-Systems

Stand: 12.12.2026, Branch `feat/design-token-system`. Die Zahlen stammen aus Skripten über `tokens/`, `registry/default/ui/` und die erzeugte CSS. Methode siehe Abschnitt 7.

## 1. Kurzfazit

Die **Architektur ist gut und trägt**: DTCG-JSON als Quelle, drei Ebenen (Base → Semantic → Component), öffentliche und private Variablen, Cascade Layers, Generator, Checker, Themeroller mit Graph und Scope-Analyse. Das ist mehr, als die meisten shadcn-Ableger haben.

Das **Problem ist die Abdeckung, nicht das Modell**: Die Komponenten sind erst zu etwa einem Drittel tokenisiert. 530 genutzte `--c-*`-Tokens stehen 701 harten Farbklassen, 395 harten Maßen und 156 harten Typo-Klassen gegenüber. Zustände (hover, active, focus, disabled) sind fast nirgends tokenisiert. Ein Theme kann deshalb heute Größen und Radien fast überall ändern, Farben und Zustände aber nur bei Button, Badge, Card, Alert, Input und Tabs.

Dazu kommen **Konsistenzprobleme**, die ein Generator verhindern sollte, aber nicht verhindert: uneinheitliches Größen-Vokabular, zwei Styling-Wege, tote Dateien, und keine Prüfung auf undefinierte Variablen. Der Fehler `--component-*` statt `--components-*` hat zehn Komponenten still kaputt gemacht.

## 2. Ist-Stand in Zahlen

| Messgröße | Wert |
| --- | --- |
| Komponenten mit Token-JSON | 46 von 56 UI-Ordnern |
| Component-Tokens im JSON | 527 |
| Davon im Code verbraucht | alle (Checker: 0 Warnungen) |
| Globale Variablen (Base + Semantic) | 824, davon 211 nirgends gelesen |
| Harte semantische Farbklassen in Komponenten | 701 |
| Zustands-Varianten (`hover:`, `data-[…]:`, `aria-…:`) | 989 |
| Harte Maße (`h-9`, `px-3`, `gap-2`, …) | 395 |
| Harte Typografie (`text-sm`, `font-medium`) | 156 |
| Selektoren auf Kind-Slots (`[&_[data-slot=…]]`) | 150 (Kompositionen, heute hart) |

Abdeckung nach Kategorie (Anzahl Komponenten, die überhaupt Tokens dieser Art haben, von 46):

| Kategorie | Komponenten | Bewertung |
| --- | --- | --- |
| radius | 37 | gut |
| gap | 25 | gut |
| padding | 18 | mittel |
| width | 18 | mittel |
| height | 13 | Lücken bei Items, Triggern |
| font-size | 13 | Lücken |
| border | 13 | meist nur Farbe, selten Breite |
| bg / fg | 6 | **große Lücke** |
| shadow | 3 | Lücke |
| weight | 3 | Lücke |
| hover | 1 (button) | **fehlt fast ganz** |
| active / selected | 0 | **fehlt** |
| focus | 0 | **fehlt** (Ring überall hart) |
| disabled | 0 | **fehlt** |
| muted | 0 als Rolle | Sekundärtext überall `text-muted-foreground` hart |
| margin | 1 | richtig so, siehe Plan 2.1 |

Komponenten mit dem größten harten Anteil (Farben + Maße + Typo): sidebar (110), menubar (97), navigation-menu (66), command (60), input (59), alert (58), select (58), context-menu (57), combobox (50), switch (47), menu (40), field (37), tabs (37), autocomplete (36), input-group (36).

## 3. Was gut ist (beibehalten)

1. **Öffentlich/privat (`--x` → `--c-x`)**. Das öffentliche Token wird nie definiert, nur gelesen. Dadurch funktioniert jede Ebene ohne Spezifitätsrechnung: Theme, Bereich, Kontext und Instanz (`className="[--button-bg:…]"`). Das ist auch die Grundlage für Kompositionen. Es muss nichts Neues erfunden werden.
2. **Cascade Layers** (`theme, base, tokens, component-tokens, theme-overrides, components, utilities`). Tailwind-Klassen gewinnen immer, Themes schlagen Defaults. Die Reihenfolge ist richtig.
3. **DTCG-JSON als einzige Quelle** mit `$type`/`$description`. Damit ist ein Austausch mit Figma Variables oder Tokens Studio möglich.
4. **Generator und Checker als Pflichtschritt** (`predev`, `build`). Der Checker hat die Regel „Komponenten lesen nur `--c-*`“ durchgesetzt.
5. **Themeroller mit `scopeOf`**: Er zeigt, wie viele Komponenten ein Token betrifft. Das ist für Nutzer der wichtigste Hinweis und selten in anderen Tools.
6. **Semantic-Skala `--components-*`**: Ein Wert ändert Höhe, Padding oder Radius in allen Controls auf einmal.

## 4. Schwächen und Risiken

### 4.1 Korrektheit

- **Keine Prüfung auf undefinierte Variablen.** `var(--component-px-sm)` ergab leer, `px-(--c-item-px-default)` wurde 0, und niemand hat es bemerkt. Das ist die wichtigste fehlende Regel.
- **Radix-Reste in Klassen**: `origin-(--radix-popover-content-transform-origin)` in popover, hover-card, navigation-menu und context-menu (6 Stellen, Stand der Prüfung: nicht festgestellt, ob jede davon noch genutzt wird). Unter Base UI ist die Variable leer, Animationen starten deshalb aus der falschen Ecke.
- **`tokens.ts`-Dateien sind veraltet**: 28 Namen, die es nicht mehr gibt. Nur `tooltip` importiert eine. Sie täuschen eine Typsicherheit vor, die es nicht gibt.
- **Theme-Leichen**: `--sidebar-background` wird in allen vier Themes gesetzt und nie gelesen. `--components-height-2xs` wird gesetzt, existiert aber nicht.

### 4.2 Konsistenz

- **Größen-Vokabular**: `sm/md/lg` (button, input), `default/sm/xs` (item, card), `circle/square/rounded` (avatar-Radius). Property-Namen schwanken: `size` vs `height`, `text` vs `size` (card-title), `p` vs `px/py` (card-footer).
- **Zwei Styling-Wege**: 5 Komponenten mit eigener `module.css`, ~40 mit Tailwind-Arbitrary-Werten. Beide funktionieren, aber man muss für jede Komponente nachsehen, wo ein Token verbraucht wird.
- **Werte im JSON gemischt**: mal `var(--components-px-sm)`, mal `0.625rem`, mal `calc(var(--spacing) * 6)`. Feste rem-Werte reagieren auf keine globale Skala.
- **`styles.root` nur auf manchen Parts**: Portale (Popup-Inhalte) und Parts ohne die Klasse erben `--c-*` nicht zuverlässig, und Overrides auf Part-Ebene greifen dort nicht.

### 4.3 Altlasten

- 31 ungenutzte `*Radix`-CVA-Varianten in 9 Dateien.
- 8 alte Root-JSONs unter `tokens/*.json`, von Style Dictionary ausgeschlossen, aber noch von `app/api/tokens/download` importiert.
- ~70 doppelte oder tote globale Variablen (`--shadows-*` neben Tailwinds `--shadow-*`, `--line-height-*`, `--easing-*`, `--perspective-*`, `--aspect-*`, `--brand-primary*`, `--color-primary-{container,pop,muted}*`).
- Zwei Plan-Dokumente (`TOKENS.md`, `TOKENS-PLAN.md`) mit teils überholtem Stand. `TOKENS-PLAN.md` beschreibt `--_x` statt `--c-x` und Knöpfe (`--density`), die nicht umgesetzt sind.

### 4.4 Skalierung

- Mit der geplanten Erweiterung wachsen die Tokens von ~530 auf ~1400–1500. Ohne Gruppierung nach Part, Variante und Zustand wird der Inspector unbedienbar.
- Jede Komponente erzeugt ihre `.root`-Regel mit allen Variablen. Bei 1500 Variablen ist das unkritisch für die Performance (gemessen in anderen Systemen: Custom Properties kosten erst im Bereich von Zehntausenden pro Element spürbar), vergrößert das CSS aber um geschätzt 60–90 KB unkomprimiert.

## 5. Verbesserungen (konkret, im Plan enthalten)

| Verbesserung | Nutzen | Plan |
| --- | --- | --- |
| Regressions-Harness auf alle Seiten, alle Slots, Zustände | Jede Token-Änderung ist sofort prüfbar | Phase 0 |
| Checker: undefinierte `var()` = Fehler | Verhindert stille Fehler wie `--component-*` | 2.5 |
| Checker: harte Farbklassen zählen | Fortschritt messbar (heute 701) | 2.5 |
| Feste Namens-Grammatik | Themes und Themeroller finden Tokens vorhersagbar | 2.1 |
| `$parts` im JSON, `styles.root` auf jedem Part | Sub-Komponenten stylen, Portale funktionieren | 2.3 |
| Farben und Zustände in `module.css`, Maße in Tailwind | Ein Weg pro Belangtyp | 2.4 |
| `$contexts` im Eltern-JSON | Kompositionen per Theme änderbar | Phase 5 |
| Globale Icon-Tokens `--icon-size`/`--icon-fg` | Ersetzt 150 Slot-Selektoren schrittweise | Phase 5 |
| Zustands-Vorschau im Themeroller | Hover/Focus/Disabled ohne Maus testen | Phase 6 |

## 6. Zukunftsmöglichkeiten

1. **Globale Knöpfe** (aus `TOKENS-PLAN.md`, noch offen): `--density` als Faktor auf px/gap/height, `--border-width`, `--shadow-strength`, `--motion-speed`. Ein Theme „kompakt, eckig, flach“ wäre dann drei Zeilen. Das bringt mit wenig Aufwand den größten Nutzen für Theme-Autoren.
2. **Kontrast-Modus** `[data-contrast=high]` als dritter Modus neben light/dark. Er ändert nur Semantic-Tokens, und die Komponenten folgen automatisch, sobald sie tokenisiert sind.
3. **Größen-Kaskade**: Eltern setzen `--size-step` (oder `data-size`), Kinder ohne eigene `size`-Prop wählen ihre Größe danach. Dann passt ein Button in einer kleinen InputGroup automatisch, ohne einzelne Kontext-Regeln.
4. **`@property`-Registrierung** für Farb- und Längen-Tokens: Werte werden animierbar (weiche Hover-Übergänge auf Custom Properties), und ungültige Theme-Werte fallen auf den Default zurück statt die Property zu leeren.
5. **Typen aus dem JSON generieren**: `lib/component-tokens-data.ts` als typisierte Map (`ComponentToken<'button'>`). Damit wird eine Prop wie `<Button tokens={{ bg: … }}>` oder ein `tokens()`-Helfer typsicher. Ersetzt die handgepflegten `tokens.ts`.
6. **Figma-Sync**: Der DTCG-Export existiert (`tokens/output/figma.json`). Mit Tokens Studio oder der Figma-Variables-API ist ein Round-Trip möglich, inklusive Themes als Figma-Modes.
7. **Themeroller → PR**: Der Export schreibt eine Theme-JSON. Als nächster Schritt könnte er einen Branch mit geänderten `tokens/themes/*.json` erzeugen.
8. **Visuelle Tests in CI**: Phase 0 schafft den Harness. In CI liefe er gegen die Baseline aus `main`.
9. **Token-Nutzungs-Report im Wiki**: pro Komponente Tokens, Parts und Kontexte, generiert. Für Theme-Autoren die eigentliche Doku.

## 7. Was wir grundsätzlich anders machen könnten

Diese Alternativen sind größere Umbauten. Sie sind nicht nötig, um die Ziele zu erreichen, aber eine Überlegung wert.

### 7.1 Komponenten-CSS vollständig aus JSON generieren („Rezepte“)

Heute: JSON → Variablen, und von Hand geschriebene Klassen verbrauchen sie. Alternative: Das JSON beschreibt auch die **Zuordnung** (`part.variant.state.bg → background-color`), und der Generator schreibt die ganze `module.css`. Der Komponenten-Code nennt nur noch Klassennamen.

- Pro: Eine Quelle, keine Drift zwischen JSON und CSS, kein Checker für „Token definiert, aber nicht genutzt“ nötig. Themeroller kennt die Bedeutung jedes Tokens (welche Property, welcher Zustand).
- Contra: Hoher Umbau. Sonderfälle (Animationen, komplexe Selektoren) brauchen trotzdem Hand-CSS. Entfernt sich vom shadcn-Kopiermodell, weil Nutzer generiertes CSS bekommen.
- Einschätzung: **Lohnt sich für Farben und Zustände** (die Matrix ist regelmäßig), nicht für Layout. Kann in Phase 4 als Experiment an einer Komponente laufen.

### 7.2 Tailwind-Theme-Namespaces statt Arbitrary-Werten

Component-Tokens als `@theme`-Variablen (`--color-button-bg`) registrieren, dann schreibt man `bg-button-bg` statt `bg-(--c-button-default-bg)`.

- Pro: Kürzere Klassen, Autocomplete im Editor.
- Contra: `@theme`-Variablen liegen auf `:root`. Das öffentlich/privat-Modell und Overrides pro Kontext gingen verloren oder bräuchten Umwege. Tausende Utilities blähen das Tailwind-Theme auf.
- Einschätzung: **Nicht empfohlen.** Das jetzige Modell ist für Kontext-Overrides besser.

### 7.3 Style Dictionary voll nutzen oder ersetzen

`sd.config.mjs` nutzt Style Dictionary nur als Parser und schreibt die meisten Formate selbst. Entweder konsequent eigene Formate als SD-Formats registrieren (testbar, dokumentiert) oder SD durch ein ~300-Zeilen-Skript ersetzen, das genau das tut, was gebraucht wird.

- Einschätzung: Ersetzen spart eine schwere Abhängigkeit und macht den Generator verständlicher. Erst nach Phase 5, wenn die Anforderungen (Parts, Kontexte) feststehen.

### 7.4 Weniger Tokens, mehr Ableitung

Statt jede Variante × Zustand einzeln (`default-bg`, `default-bg-hover`, `default-bg-active`) nur die Grundfarbe tokenisieren und Zustände ableiten: `--c-button-bg-hover: color-mix(in oklch, var(--c-button-bg), var(--foreground) 8%)`.

- Pro: Etwa ein Drittel der Farb-Tokens weniger, Themes müssen nur die Grundfarbe setzen und Zustände passen automatisch.
- Contra: Weniger Kontrolle. Manche Designs wollen ein bewusst anderes Hover.
- Einschätzung: **Empfohlen als Default.** Der Zustand ist ein eigenes Token, sein Default ist aber die Ableitung. Wer will, überschreibt es. Das bremst das Wachstum (Abschnitt 4.4) deutlich.

### 7.5 Semantic-Rollen statt Komponenten-Farben

Material 3 und Radix Themes arbeiten mit Rollen (`surface`, `surface-container`, `on-surface`, `outline`, `state-layer`) statt mit Komponenten-Farben. Komponenten wählen nur eine Rolle.

- Pro: Sehr konsistente Themes mit wenigen Werten.
- Contra: Weniger Kontrolle pro Komponente, und das ist gerade das Verkaufsargument des Themerollers.
- Einschätzung: **Kombinieren**: Die Defaults der Component-Tokens zeigen auf Rollen (heute `--card`, `--popover`, `--muted`). Ein paar Rollen fehlen und sollten in die Semantic-Ebene: `--surface-hover`, `--surface-active`, `--state-disabled-opacity`, `--focus-ring`.

## 8. Empfohlene Reihenfolge

1. Phase 0 (Harness) und Phase 1 (Aufräumen): kleiner Aufwand, sofortiger Nutzen, kein Risiko.
2. Checker-Regel „undefinierte Variable“ vorziehen: eine Stunde, verhindert die nächste stille Panne.
3. Grammatik plus Ableitungs-Defaults (7.4) und neue Semantic-Rollen (7.5) festlegen, dann Pilot an vier Komponenten.
4. Nach dem Pilot gemeinsam entscheiden, ob 7.1 (Rezepte) für Farben und Zustände genutzt wird, bevor der Rollout beginnt. Sonst wird die Arbeit doppelt gemacht.
5. Rollout, Kontexte, Themeroller.

## Anhang: Methode

- Kategorie-Abdeckung: alle Blätter der `tokens/components/*.json` nach Namensmustern klassifiziert.
- Harte Werte: Regex über `variants.ts`, `base.tsx` und `<name>.module.css` jeder Komponente (semantische Farbklassen, Zustands-Präfixe, numerische Maß-Utilities, `text-*`/`font-*`).
- Ungenutzte Variablen: alle Definitionen in `tokens/output/tokens{,.theme}.css` gegen `var(--x)`, `(--x)` und Tailwind-Utility-Namen in `registry`, `app`, `components`, `lib`, `styles`, `content` und `tokens`. Palette-Farben zählen als ungenutzt, bleiben aber bewusst.
- Die Zahlen sind Näherungen (Regex). Sie geben die Größenordnung zuverlässig wieder, nicht jede Einzelstelle.
