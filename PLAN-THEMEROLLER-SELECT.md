# Themeroller: Auswahl-Werkzeug

Stand: 12.12.2026. Gehört zu Phase 6 in `PLAN-TOKENS-V2.md`, Status in `STATUS-TOKENS-V2.md`.

## Ziel

Im Canvas jedes einzelne Element einer Komponente direkt anklicken, mit Rahmen sehen, was gewählt ist, und dann **nur dessen Tokens** bearbeiten. Das gilt auch für Komponenten in anderen Komponenten (Avatar im Button, Button in der Input-Group), deren Kontext-Tokens hier auswählbar werden.

Vorbilder: Element-Auswahl der Browser-DevTools, React DevTools, Ebenen in Figma.

## Heute

- Klick in eine Vorschau wählt die Komponente und rät das Unterteil (`partForSlot`). Ein Hinweis „Part: header“ erscheint.
- Kein Rahmen, kein Hover, keine Ebenenansicht.
- Ein Klick ins Vorschau-Element löst zugleich dessen Verhalten aus (Menü öffnet, Checkbox schaltet um).
- Verschachtelte Komponenten werden nicht erkannt: Ein Klick auf den Avatar im Button wählt `button`.

## Verhalten

### 1. Zwei Modi: Bedienen und Auswählen

- Umschalter oben am Canvas: **Bedienen** (Hand) und **Auswählen** (Pfeil). Taste `V` = Auswählen, `Esc` = zurück zu Bedienen.
- Im Modus Auswählen fängt der Canvas Klicks ab, bevor die Komponente sie bekommt. Menüs öffnen nicht, Checkboxen schalten nicht um.
- Der Cursor zeigt den Modus (Fadenkreuz beim Auswählen).
- Grund: Sonst kann man z. B. einen Button nie auswählen, ohne ihn auszulösen.

### 2. Rahmen

- **Hover:** gestrichelter Rahmen 1 px in Primärfarbe um das Element unter dem Mauszeiger, dazu ein kleines Schild mit dem Namen, z. B. `avatar · in button`.
- **Auswahl:** durchgezogener Rahmen 2 px, Schild bleibt stehen.
- Rahmen liegen als eigene Ebene **über** dem Canvas. Sie verändern die Komponenten nicht und beeinflussen deshalb keine Tokens oder Maße.
- Rahmen folgen Größenänderungen (z. B. wenn ein Token die Höhe ändert) und berücksichtigen den Zoom.

### 3. Was ein Klick auswählt

- Das **innerste** Element mit `data-slot` unter dem Mauszeiger.
- `Alt`+Klick oder Taste `↑`: Elternelement. `↓`: erstes Kindelement. `←`/`→`: Geschwister.
- Über dem Inspector steht ein **Pfad**, jedes Glied klickbar:
  `button-group › button › avatar › avatar-fallback`

### 4. Ebenenbaum

- Im linken Panel lässt sich jede Komponente aufklappen und zeigt ihre Elemente mit `data-slot` als Baum (wie React DevTools).
- Hover im Baum zeigt den Rahmen im Canvas, Klick wählt aus. Gewählte Elemente im Canvas sind im Baum markiert und aufgeklappt.
- Verschachtelte Komponenten erscheinen mit eigenem Symbol, z. B. `avatar` unter `button`.
- Bedienbar mit Tastatur (Pfeiltasten, Enter).

### 5. Was der Inspector nach der Auswahl zeigt

| Ausgewählt | Inspector zeigt |
| --- | --- |
| Komponente selbst (`card`) | alle Tokens der Komponente (wie heute) |
| Unterteil (`card-header`) | nur Tokens dieses Unterteils (`header`), aus `$parts` |
| Element ohne eigene Tokens (`avatar-image`) | nächstes Unterteil oder die Komponente darüber, mit Hinweis |
| Komponente in Komponente (`avatar` in `button`) | zwei Abschnitte: **„avatar in button“** (Kontext-Tokens, gelten nur dort) und **„avatar überall“** (eigene Tokens, gelten global) |

Der Abschnitt „avatar in button“ braucht die Kontext-Tokens aus Phase 5 (`$contexts`). Bis dahin zeigt er: „Noch keine Kontext-Tokens für avatar in button“.

### 6. Popups

Menüs, Auswahllisten und Tooltips werden außerhalb der Vorschau ins Dokument gehängt. Im Auswahl-Modus gilt:
- Ein offenes Popup lässt sich auswählen. Die Zuordnung zur Komponente läuft über den Namen im `data-slot` (`menu-item` → `menu`).
- Zum Öffnen kurz in den Modus Bedienen wechseln, das Popup bleibt danach im Auswahl-Modus offen.

## Technik

- **Slot → Komponente:** längster Komponentenname aus dem Katalog, mit dem der `data-slot` beginnt (`avatar-fallback` → `avatar`, `input-group-addon` → `input-group`, nicht `input`).
- **Auswahl-Speicher:** erweitert `part-store.ts` zu `{ component, slotPath[], part, context }`. Das Element selbst wird über einen Pfad aus Slot-Namen und Positionen wiedergefunden, damit die Auswahl ein Neu-Rendern übersteht.
- **Rahmen-Ebene:** eine absolut positionierte Ebene im Canvas, Position aus `getBoundingClientRect()` geteilt durch den Zoom, aktualisiert per `ResizeObserver` und beim Scrollen.
- **Klicks abfangen:** Listener in der Capture-Phase auf dem Canvas (`pointerdown`, `click`), im Auswahl-Modus mit `preventDefault()` und `stopPropagation()`.
- Keine Änderung an den Komponenten selbst.

## Schritte (je ein Commit, mit Screenshots zur Abnahme)

1. ✅ Slot → Komponente und erweiterter Auswahl-Speicher, ohne sichtbare Änderung. Tests für die Zuordnung.
2. ✅ Modus-Umschalter, Hover-Rahmen mit Schild. Feste Werkzeugfarbe `oklch(0.55 0.19 255)` (Weiß darauf 4,9:1), unabhängig vom bearbeiteten Theme.
3. ✅ Klick-Auswahl, Auswahl-Rahmen, Pfad über dem Inspector, Tastatur `↑ ↓ ← →`, `Alt`+Klick.
4. ✅ Inspector filtert auf das gewählte Element, inklusive Komponente in Komponente (Abschnitt „überall“).
5. ✅ Ebenenbaum im linken Panel.
6. ✅ Popups.
7. Abschnitt „in Komponente“ mit Kontext-Tokens, sobald Phase 5 steht.

## Entscheidungen (13.12.2026)

- Werkzeug wird **vor dem Pilot** gebaut, damit es bei der Abnahme der Pilot-Komponenten hilft.
- Schritte 1–6 zuerst. Kontext-Tokens (Phase 5) **direkt danach**, am Beispiel `input-group` und `button`; bis dahin zeigt „X in Y“ einen Hinweis.
- Vorbild bleibt DevTools / React DevTools / Figma; der Plan passt so.

- Werkzeuge sitzen mittig in einer eigenen Kopfleiste über dem Canvas (statt schwebend).
- Token-Graph: Umschalter **Used / All**. „Used“ (Standard) zeigt nur die Tokens, die das gewählte Element (ohne Auswahl: die ganze Vorschau) verbraucht, samt Quellen. „All“ zeigt alles, verwendete Tokens pulsieren in der Werkzeugfarbe, ihre Verbindungen laufen animiert; bei reduzierter Bewegung statisch. Ermittelt aus den geladenen CSS-Regeln (`usage.ts`), Zustände wie `:hover` zählen mit.

- Popups (Schritt 6): Portale, die sich öffnen, während man in einer Vorschau arbeitet, bekommen `data-roller-popup="<vorschau>"`. Studio-eigene Popups (Inspector-Auswahl, Picker) bleiben unmarkiert und damit nicht wählbar. Im Auswahl-Modus fangen Listener auf `window` (Capture) alle Klicks ab, daher bleibt ein offenes Menü offen, auch bei Klicks in den Canvas. Rahmen für Popup-Elemente liegen fixiert über allem. Ohne Auswahl misst der Token-Graph Vorschau und offene Popups zusammen. Modale Menüs legen eine Sperrfläche über die Seite und schließen bei Klick oder Fokus außerhalb. Im Auswahl-Modus wird die Sperrfläche durchlässig, die Außen-Markierung am App-Root entfernt und der Fokuswechsel ins Studio abgefangen: das Menü bleibt offen, während Inspector und Graph bearbeitet werden. Esc schließt es.

## Nebenbei gefunden

- `alert-action` ist `absolute top-2 right-2`, der Alert selbst hat kein `relative`. Der Knopf landet am nächsten positionierten Vorfahren (im Themeroller: Canvas-Rand oben rechts). Besteht schon auf `main`. ✅ Behoben: Alert-Wurzel hat jetzt `relative` (Knopf sitzt oben rechts im Alert).
