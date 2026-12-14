# Design Token System

A 3-tier DTCG token pipeline for `toui.dev`. The JSON files in `tokens/` are the single source of truth. Style Dictionary (`sd.config.mjs`) turns them into CSS, CSS Modules and a Figma export.

Roadmap and open work: `PLAN-TOKENS-V2.md`. Analysis and numbers: `REPORT-TOKEN-SYSTEM.md`.

## Layout

```
tokens/
├── base/           Tier 1: raw values (palette, brand, motion)
├── semantic/       Tier 2: meaning (colors, scale, radii, spacing, typography, shadows, borders, effects)
├── components/     Tier 3: one <name>.json per component
├── themes/         [data-theme='x'] overrides (blue, green, orange, rose)
└── output/         GENERATED, do not edit
    ├── tokens.css          :root + .dark  (base + semantic)
    ├── tokens.theme.css    @theme / @theme inline for Tailwind v4
    ├── themes/<name>.css   one file per theme
    └── figma.json          Token Studio import

registry/default/ui/<name>/
├── tokens.module.css   GENERATED from tokens/components/<name>.json
├── variants.ts         CVA, consumes --c-<name>-* only
├── <name>.module.css   optional: colours and states (@layer components)
└── base.tsx            the component
```

## Public and private component tokens

Every component token exists twice:

| Name | Set by | Read by |
| --- | --- | --- |
| `--<name>-<token>` (public) | themes, sections, context rules, `className="[--button-bg:…]"` | `tokens.module.css` only |
| `--c-<name>-<token>` (private) | `tokens.module.css` on `.root` | the component (`variants.ts`, `<name>.module.css`) |

```css
/* registry/default/ui/button/tokens.module.css (generated) */
@layer component-tokens {
  .root {
    --c-button-height-md: var(--button-height-md, var(--components-height-md));
  }
}
```

The public token is never defined on the component, only read. So a value set on any ancestor (theme on `<html>`, a sidebar, a parent component) inherits down and wins over the JSON default. The private token is recomputed on every element that carries `styles.root`.

Rules (enforced by `pnpm tokens:check`):
- Components use `--c-*` only, never the public name.
- Every element that reads `--c-*` carries `styles.root` (via `variants.ts`).
- No `composes` in CSS Modules (it creates empty rules in DevTools).
- Every `var(--x)` without a fallback must be defined somewhere (project, Tailwind, Base UI runtime vars, sonner).
- Every `--c-*` token must have a consumer (`--strict`).

## Styling split

- **Layout and sizes**: Tailwind classes with token values, e.g. `h-(--c-button-height-md) px-(--c-button-px-md)`.
- **Colours and states**: `<name>.module.css` in `@layer components`, e.g. `.solid:hover { background: var(--c-button-bg-hover) }`.

Beware of `tailwind-merge`: a font-size class like `text-(length:--x)` removes an earlier `leading-*`. Put `leading-*` after the size class.

## Sizes

Size steps are `2xs xs sm md lg xl 2xl`. The middle size is always `md` (there is no `default` size, neither in JSON nor in CVA). The shared scale lives in `tokens/semantic/scale.json`:

| Scale var | Default | Note |
| --- | --- | --- |
| `--components-height-{sm,md,lg}` | `2rem`, `2.25rem`, `2.5rem` | |
| `--components-px-{sm,md,lg}` | `0.75rem`, `1rem`, `1.25rem` | |
| `--components-text-{sm,md}` | `var(--text-xs)`, `var(--text-sm)` | |
| `--components-radius-{sm,md}` | `var(--radius-sm)`, `var(--radius-md)` | |

Component JSON points at the scale (`"$value": "var(--components-height-md)"`), so a theme that changes the scale changes every component.

## Cascade layers

Declared once in `styles/globals.css`:

```css
@layer theme, base, tokens, component-tokens, theme-overrides, components, utilities;
```

- `tokens`: `tokens/output/tokens.css` (beats Tailwind's own theme defaults).
- `component-tokens`: the generated `.root` blocks.
- `theme-overrides`: theme files, so a theme always beats component defaults.
- `components`, `utilities`: last, so Tailwind classes in `className` still win.

Tailwind base tokens (`--color-*` palette, `--shadow-*`, `--ease-*`, `--animate-*`, `--leading-*`, `--aspect-*`, `--perspective-*`, …) and their DTCG counterparts stay, even when unused. They are public API.

## Themes

`tokens/themes/<name>.json`:

```jsonc
{
  "primary": { "$type": "color", "$value": "oklch(…)", "$extensions": { "mode": { "dark": "oklch(…)" } } },
  "components-px-md": { "$type": "dimension", "$value": "calc(var(--spacing) * 5)" },
  "comp": {
    "input": { "px": { "sm": { "$type": "dimension", "$value": "…" } } }   // → --input-px-sm
  },
  "context": {
    "card": { "comp": { "button": { "radius": { "$value": "0.75rem" } } } } // → inside [data-slot='card']
  }
}
```

Top-level keys override semantic variables, `comp.<name>.<token>` sets public component tokens, and `context.<slot>.comp…` scopes them to a parent component. Colours are written in oklch. The Themeroller (`/themeroller`) edits these files.

## Commands

```bash
pnpm tokens:all            # build + inject + previews + strict check (run after every token change)
pnpm tokens:check          # checker only
pnpm new:component <name>  # scaffold JSON, tokens.module.css, variants.ts, base.tsx, <name>.module.css
pnpm regression:baseline   # capture computed styles of all component docs (light, dark, orange, forced states)
pnpm regression:check      # capture again and diff against the baseline
```

## Figma

`pnpm tokens:build` writes `tokens/output/figma.json`. Import it with the Token Studio plugin.
