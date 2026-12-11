# Plan: Card-Tokens, Scope, Sub-Komponenten, Links, Originalwerte

Status: [x] fertig, [~] teilweise, [ ] offen

1. [x] Card-Tokens (Teil-Tokens je Part: root, header, title, description, content, footer), in `variants.ts`/`base.tsx`/`radix.tsx` verdrahtet, Optik unverändert.
2. [ ] Scope im Themeroller: jedes Token zeigt „Component“ (nur diese Komponente) oder „Global“ (wirkt auf N Komponenten). Hinweis im Editor-Fenster, Gruppe „Global tokens used“ erklärt das.
3. [ ] Sub-Komponenten: Klick auf ein `data-slot`-Element in der Vorschau wählt den Part. Inspector zeigt Part-Chips (All, header, title, …) und filtert. Graph filtert über die Familie.
4. [ ] Link-Auswahl aktualisiert sich nicht richtig (Eingabe/Editor übernimmt den neuen `var(--…)`-Wert nicht sofort) – Ursache finden und beheben.
5. [ ] Originalwerte per Klick übernehmen (Feld, Editor-Fenster, Graph-Knoten).
6. [ ] Check (`tsc`, `tokens:all`, Browser), danach committen, wenn gewünscht.
