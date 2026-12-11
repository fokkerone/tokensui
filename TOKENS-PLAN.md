# Token-Plan: wie Token UI wirklich Token UI wird

Status: Entwurf zur Freigabe. Es ist noch nichts umgesetzt.

## 1. Befund (was wir schon haben und was schiefgeht)

**Gut und behalten:**
- 3 Ebenen als JSON (`tokens/base`, `tokens/semantic`, `tokens/components`) plus Themes, Style Dictionary erzeugt das CSS.
- Semantic wird als Tailwind-Klasse nutzbar (`bg-primary`, `@theme inline`).
- Dark kommt aus `$extensions.mode.dark`.
- Komponenten-Defaults verweisen auf Semantic (`--button-height-md: var(--components-height-md)`).
- Der Slot-Ansatz von Badge (`variant` setzt `--badge-bg`/`--badge-text`, `appearance` verbraucht sie) ist der beste Ansatz im Code, wurde aber nur bei Badge umgesetzt.

**Das Kernproblem:** Die Component-Tokens stehen seit `3443c920` in `.root { --button-height-md: ... }` des CSS Modules, also **auf dem Element selbst**.
Eine Custom Property, die auf dem Element selbst gesetzt ist, schlägt immer jeden geerbten Wert. Dabei ist egal, wie hoch die Specificity oder die Layer-Priorität des Vorfahren ist.
Deshalb kann ein Theme auf `<html data-theme>` oder ein Kontext wie `[data-slot=input]` die Tokens nicht überschreiben.
Der aktuelle Workaround: Das Theme zielt per `[data-theme='x'] [data-slot='input']` direkt auf das Element, in einem späten Cascade-Layer (`theme-overrides`).
Das funktioniert nur bei Komponenten mit `data-slot`, ist an Selektoren gekoppelt und lässt sich nicht für Kontexte (Avatar in Input) oder Bereiche (Sidebar mit anderer Dichte) nutzen.

Weitere Lücken:
- **Farben und Borders sind nicht tokenisiert.** Button hat nur Größen-Tokens. Farben stehen als Klassen im Code (`bg-primary hover:bg-primary/90`), Border-Breite gar nicht. Ein Theme kann das nicht ändern.
- 6 Komponenten haben ein `tokens.module.css`, das nie importiert wird. Meter und Number-Field laden das alte globale `tokens.css`. Drei Komponenten haben keine JSON-Quelle.
- Doppelte Alt-Dateien in `tokens/` (`palette.json`, `shadows.json`, `spacing.json`, `sizes.json`, `typography.json`, `effects.json`, `motion.json`, `breakpoints.json`) neben `base/` und `semantic/`.
- Themes mischen Semantic-Overrides und Komponenten-Overrides ohne klare Trennung.

## 2. Antwort auf die Reihenfolge

Weder „theme → base → semantic“ noch „base → semantic → theme“ als eigene Kette. Sondern:

```
base            Rohwerte (Palette, Skala, Fonts)
  ↓ verweist
semantic        Bedeutung (--primary, --alert, --alert-fg, --radius, --border-width)
  ↓ überschrieben von
mode            light | dark | high-contrast   (ändert nur semantic-Werte)
theme           [data-theme=x]                  (ändert semantic-Werte + Component-Knöpfe)
  ↓ gelesen von
component       --button-height-md, --button-border-width-sm  (Fallback = semantic)
  ↓ überschrieben von
context         [data-slot=input] { --avatar-size-md: … }
instance        className / style
```

Regel: **Ein Theme überschreibt Semantic-Werte, nie Komponenten-Code.** Komponenten verweisen per `var()` auf Semantic und ändern sich dadurch automatisch mit. Nur was Semantic nicht ausdrücken kann, wird ein Component-Token, das das Theme gezielt setzt.

Mode und Theme setzen dieselben Variablen. Das Theme gewinnt über die Reihenfolge der Layer (`@layer base, semantic, mode, theme`), und ein Theme liefert seine Dark-Werte selbst mit (`[data-theme=x].dark`).

## 3. Kern-Entscheidung: öffentliche und private Component-Tokens

Das löst das `module.css`-Problem, ohne Layer oder Specificity-Tricks:

```css
/* button/tokens.module.css — Defaults, nur Fallbacks */
.root {
  --_button-height-md:   var(--button-height-md,   var(--components-height-md));
  --_button-border-width: var(--button-border-width, var(--border-width));
  --_button-bg:          var(--button-bg,          var(--primary));
  --_button-fg:          var(--button-fg,          var(--primary-foreground));
}
```

Die Komponente benutzt **nur** die privaten `--_button-*` (`h-(--_button-height-md)`).
Überschrieben wird **nur** das öffentliche `--button-*`, und zwar **an beliebiger Stelle der Kette**:

| Ebene | Beispiel |
| --- | --- |
| Theme | `[data-theme=orange] { --button-border-width: 2px }` |
| Bereich | `.sidebar { --button-height-md: 2rem }` |
| Kontext (Nesting) | `[data-slot=input] { --avatar-size-md: 1.25rem }` |
| Instanz | `<Button className="[--button-bg:var(--alert)]">` |

Warum das geht: Das öffentliche Token wird von keinem `.root` definiert, sondern nur gelesen. Der Wert kommt also per Vererbung von irgendeinem Vorfahren oder vom Element selbst. Das private Token wird immer neu berechnet.

- **Verweis oder calc?** Beides, im Fallback: `var(--button-px-md, calc(var(--components-px-md) * var(--density, 1)))`. Verweis ist der Standard, `calc` nur für Knöpfe wie `--density` oder `--border-scale`.
- **Cascade Layers** brauchen wir dafür nicht mehr. Der Layer `theme-overrides` und alle `[data-slot]`-Selektoren in Themes entfallen. Beibehalten wird nur `@layer base, semantic, mode, theme`, damit die Quellreihenfolge egal ist.
- **Tailwind-Klassen** (`className="h-12"`) gewinnen weiterhin über alles, weil sie reale Properties setzen. Sie bleiben der Notausgang, nicht der Normalfall.

## 4. Welche Tokens eine Komponente bekommt

Jede Komponente bekommt dieselben Token-Familien, damit Themes sie vorhersagbar finden:

| Familie | Beispiel | Zweck |
| --- | --- | --- |
| Größe pro Size | `--button-height-{xs..xl}`, `--button-px-*`, `--button-gap-*`, `--button-text-*`, `--button-icon-size-*` | haben wir schon |
| **Border pro Size** | `--button-border-width-{sm..}` | Button `sm` mit Border `xs` statt `sm` |
| Form | `--button-radius`, `--button-radius-{size}` | Pillen-Theme |
| **Farb-Slots** | `--button-bg`, `--button-fg`, `--button-border`, `--button-bg-hover` | statt `bg-primary` im Code |
| Zustände | `--button-ring`, `--button-disabled-opacity` | |
| Schatten und Motion | `--button-shadow`, `--button-duration` | |
| Kind-Elemente | `--input-addon-bg`, `--input-avatar-size` | Nesting |

**Variante = Slot setzen, Aussehen = Slot lesen** (Badge-Muster, jetzt für alle):

```ts
variant: { default: '[--_bg:var(--_button-bg)] …' }   // Variante wählt den Slot
// Basis: bg-(--_button-bg) text-(--_button-fg) border-(--_button-border)
```

Semantic-Farben wie `alert` / `alert-fg` bleiben als Tailwind-Klassen (`bg-alert text-alert-fg`). Komponenten verweisen im Fallback darauf (`--alert-bg` → `var(--alert)`).

## 5. Theme-Ebene ohne Code

Ein Theme ist eine JSON-Datei mit zwei klar getrennten Blöcken, aus denen die CSS-Datei entsteht:

```json
{
  "semantic": { "primary": {}, "radius": {}, "border-width": {}, "density": {} },
  "components": { "button": { "border-width-sm": "var(--border-xs)" }, "avatar": { "size-md": "1.5rem" } }
}
```

Die globalen **Knöpfe** (wirken in allen Komponenten): `--radius`, `--border-width`, `--density` (Faktor auf px und gap), `--font-sans`, `--shadow-strength`, `--motion-speed`.
Damit ändert ein Theme „eckig/rund“, „kompakt/luftig“, „flach/mit Schatten“ ohne eine Zeile Komponenten-Code.

Ausgabe: `tokens/output/themes/<name>.css` mit `[data-theme='name'] { … }`. Kontext-Regeln liegen **einmal** in `tokens/context.json` (z. B. Avatar in Input, Button in Input-Group) und sind für alle Themes gleich.

## 6. Umsetzung in Phasen

Jede Phase ist einzeln lauffähig; Typecheck und Build nach jeder.

1. **Pipeline (`sd.config.mjs`):** `.root` erzeugt `--_x: var(--x, fallback)`; `variants`/`tokens.ts` lesen nur `--_x`. Layer `theme-overrides` und `[data-slot]`-Ausgabe entfernen. Mit Button als Pilot, dann alle 37 verdrahteten Komponenten (Suchen/Ersetzen im Generator, keine Handarbeit).
2. **Pilot Button + Badge + Input:** Farb-Slots und Border-Tokens ergänzen (Abschnitt 4). Orange-Theme darauf umstellen. Prüfen, ob Avatar-in-Input per Kontext-Regel funktioniert.
3. **Themes:** JSON-Schema mit `semantic` / `components`, Knöpfe `--density`, `--border-width` einführen, `context.json` anlegen. Alle 4 Themes migrieren.
4. **Mode:** `high-contrast` als dritten Mode neben light/dark ergänzen (`[data-contrast=high]`, ändert nur Semantic).
5. **Aufräumen:** 8 doppelte Root-JSONs löschen; Meter und Number-Field auf Module umstellen; 6 unverdrahtete `tokens.module.css` anbinden; Context-Menu, Field, Input-Group bekommen JSON.
6. **Rest-Komponenten:** die flachen `.tsx` ohne Token-Workflow Welle für Welle migrieren (Reihenfolge nach Nutzung: Card, Dialog, Select, Tabs, …).
7. **Doku und Wiki:** `TOKENS.md` neu schreiben, Wiki-Seite je Komponente zeigt öffentliche Tokens, `/tokens`-Editor schreibt in die Theme-JSON.

## 7. Risiken und offene Entscheidungen

- **Breaking für Registry-Nutzer:** Wer `--button-height-md` bisher per `[data-slot]` überschrieben hat, muss nichts ändern (öffentliche Namen bleiben), aber das generierte CSS ändert sich. Als Minor-Release mit Changelog-Eintrag.
- **Mehr Variablen:** ~15–25 pro Komponente. Kostet kaum Performance, vergrößert aber das CSS leicht. Mitigation: nur Tokens erzeugen, die im JSON stehen.
- **Entscheidung 1:** `--density` als einfacher Faktor, oder getrennte Skalen für px und gap?
- **Entscheidung 2:** Soll `className`-Override über `[--button-bg:…]` offiziell dokumentiert werden (empfohlen)?
- **Entscheidung 3:** Farb-Slots für alle Komponenten oder zuerst nur für Button, Badge, Alert, Input?
