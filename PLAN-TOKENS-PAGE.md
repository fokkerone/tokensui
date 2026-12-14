# Plan: Token-Liste `/tokens` editierbar

Stand: 13.12.2026. Wunsch des Nutzers, umgesetzt nach Phase 5.

## Wunsch

- Die Liste unter `/tokens` soll Bearbeiten erlauben. Heute ist sie von den Themes und Komponenten-Tokens entkoppelt; das soll sich ändern.
- Tabellenkopf sortierbar.
- Filter über der Liste: Text, Art (Typ), Komponente.

## Antworten des Nutzers

- **Eine Basis.** Basis-Tokens, Komponenten, Themes und Modi hängen an derselben Quelle wie der Themeroller.
- **Speichern wie im Themeroller.** Single Source of Truth: derselbe Store (`lib/themeroller/store.ts`), dasselbe aktive Theme, dieselbe Undo-Historie, derselbe Export.
- **Fokus:** allgemeines Token-Setup (Base, Semantic, Modi) als Liste. **Graph/Diagramm entfernen.**

## Umsetzung

1. Katalog: derselbe wie im Themeroller (`loadCatalog()` aus `page.tsx` herausgezogen), eine Zeile pro Token (Base, Semantic, Component). Shipped Themes sind keine Zeilen, sondern Themes im Theme-Picker („From…“).
2. Kopfleiste: die Toolbar des Themerollers (Theme-Picker, Umbenennen, Neu/Duplizieren/From…, Undo/Redo, Speichermodus, Export/Import). Viewport und Zoom nur im Themeroller.
3. Liste (virtualisiert, ca. 1000 Zeilen). Spalten: Token · Tier · Komponente/Datei · Typ · Light · Dark. Alle Köpfe sortierbar (auf/ab).
4. Light und Dark sind direkt editierbar (gleiches Feld wie im Inspector: Swatch + ChromaKit-Editor, Pfeiltasten, Reset). Schreiben über `setEffective` → aktives Theme. Das Default-Theme bleibt schreibgeschützt; die erste Änderung legt wie im Themeroller „My theme“ an.
5. Filter über der Liste: Textsuche (Name und Wert), Tier (Alle/Base/Semantic/Component), Typ, Komponente, „nur geänderte“.
6. Entfernt: Diagramm (`token-diagram`, `lib/token-graph`), Set-Sidebar, Edit-Sheet, Umbenennen/Löschen (schrieb in die alte Standard-Ebene, nicht ins Theme), `POST /api/tokens` (No-op).

## Stand

- [x] Schritte 1–6 umgesetzt (`app/(studio)/tokens/token-list.tsx`). Geprüft im Browser: Filter, Sortierung, Bearbeiten im Default-Theme legt „My theme“ an, der Themeroller zeigt danach dasselbe Theme, Farb-Editor öffnet in der Zelle.
- Hinweis: Ein Wert nur für Light gilt laut Theme-CSS auch in Dark und erscheint deshalb in beiden Spalten als geändert.
- `GET /api/tokens/download` (Build-`tokens.css`) bleibt bestehen, wird aber von der Seite nicht mehr verlinkt.

## Korrektur (13.12.2026, Rückmeldung des Nutzers)

Zwei Punkte aus Schritt 6 waren **nicht** vom Nutzer gewünscht. Gewünscht war nur: Graph/Diagramm entfernen.

1. **Bearbeiten in der Sidebar fehlt.** Commit `4fe1f4c2` hat Edit-Sheet (`token-edit-sheet.tsx`), Detail-Panel (`token-detail-panel.tsx`) und Set-Sidebar (`token-sets-sidebar.tsx`) entfernt und durch Inline-Bearbeitung in den Zellen ersetzt. Niemand hat gesagt, dass das Bearbeiten nicht mehr in der Sidebar erfolgen soll.
   - [x] Wiederhergestellt (`app/(studio)/tokens/token-sidebar.tsx`): Klick auf den Token-Namen öffnet rechts die Sidebar mit Variable, Tier, Gruppe/Untergruppe, Typ (DTCG-Icon), Scope, Light/Dark-Feld (Farbeditor, Reset, Default-Wert), „References“ (Aliase, die der Wert nutzt) und „Used by“ (Tokens, die auf ihn zeigen), beide klickbar. Schreibt über `setEffective` ins aktive Theme. Schließen über X oder Esc.
   - Inline-Bearbeitung in den Zellen bleibt vorerst zusätzlich bestehen (Nutzer hat nur „ja“ zur Sidebar gesagt, nicht zum Entfernen der Inline-Felder).
2. **Icons für die Token-Typen fehlen.** Entfernt wurden `TypeBadge` und `TypePreview` aus `tokens-table.tsx` (die Spalte „Type“ zeigte danach nur noch Text).
   - [x] Wieder eingeführt, diesmal nach der DTCG-Spezifikation ([Design Tokens Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/)): `app/(studio)/tokens/type-icon.tsx`.

### Typ-Icons nach DTCG 2025.10

| Art | `$type` | Icon (lucide) |
|---|---|---|
| primitiv (§8) | `color` | Palette |
| | `dimension` | Ruler |
| | `fontFamily` | Type |
| | `fontWeight` | Bold |
| | `duration` | Timer |
| | `cubicBezier` | Spline |
| | `number` | Hash |
| zusammengesetzt (§9) | `strokeStyle` | SquareDashed |
| | `border` | Square |
| | `transition` | ArrowRightLeft |
| | `shadow` | Layers |
| | `gradient` | Blend |
| | `typography` | CaseSensitive |
| nicht in der Spec (Repo) | `string` | Quote |
| | `other` / unbekannt | Braces |
| Gruppe (§6, Objekt ohne `$value`) | – | Folder |
| Untergruppe (verschachtelte Gruppe; hier `part`/`context`) | – | FolderTree |

Primitive Typen sind blau, zusammengesetzte violett, eigene grau eingefärbt. Jedes Icon hat einen zugänglichen Namen, z. B. „Shadow (composite)“.
