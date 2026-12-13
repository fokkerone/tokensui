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
