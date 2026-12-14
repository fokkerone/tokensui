# Plan: comp-Schlüssel, Generator, Themeroller

Status: [x] fertig, [~] teilweise, [ ] offen

Schlüssel: `comp.<name>.<token>` im Theme → `--<name>-<token>` (öffentlich, erbt).
Komponenten lesen nur `--c-<name>-<token>` (privat, in `tokens.module.css` per `.root` berechnet).

1. [x] Theme-Schlüssel `comp.<name>.<token>` und `context.<slot>.comp.<name>.<token>` in `sd.config.mjs`.
2. [x] Alle Komponenten auf das öffentliche Modell (`--c-x: var(--x, default)`). `PUBLIC_COMPONENTS` entfernt, Theme-Ausgabe ohne `[data-slot]`-Hack. Eigene Token-Verweise werden auf `--c-` umgeschrieben.
3. [x] Automatisierung (`npm run tokens:all`, läuft in `predev` und `build`):
   - `sd.config.mjs` → `tokens.module.css` je Komponente + Themes + CSS
   - `scripts/inject-component-tokens.mjs` → Token-Tabellen in die Doku-Seiten
   - `scripts/check-component-tokens.mjs` (neu) → prüft, dass Komponenten nur `--c-*` nutzen, `tokens.module.css` eingebunden ist, jeder Token verbraucht wird. `npm run tokens:fix` schreibt `--x` → `--c-x` um.
4. [x] Komponenten verdrahten (Check in `tokens:all` ist bis dahin nicht blockierend, `|| true` dann entfernen), bis `npm run tokens:check -- --strict` grün ist (Liste = Ausgabe des Checks). Batches:
   - A Formular: alert, checkbox, radio-group, switch, select, combobox, textarea, slider, number-field, label, toggle, toggle-group, autocomplete
   - B Overlays/Layout: dialog, sheet, menu, menubar, navigation-menu, navbar, sidebar, tooltip, toast, breadcrumb
   - C Rest: avatar, tabs, progress, meter, separator, collapsible, button-group, tree-Reste
   Regel je Komponente: Defaults in der JSON so setzen, dass sich die Optik nicht ändert; Tailwind-Klassen durch `…-(--c-x)` ersetzen; `styles.root` auf das Wurzelelement.
5. [x] Runtime-Schicht (`lib/themeroller/`): Token-Katalog aus den JSON-Dateien, Theme-State (Standard / Theme / Komponenten), `<style id=toui-theme>` mit `[data-theme=custom]`, localStorage + Session-weit.
6. [x] Fullscreen-UI `/themeroller` (eigene Route-Gruppe ohne Header/Footer, Tab zur Token-Tabelle, Vorschau mit dynamischen Komponenten, rechtes Panel) – mit ui-ux-pro-max.
7. [x] Export/Import von Themes (JSON im Theme-Format `comp.<name>.<token>`), CSS-Export.
