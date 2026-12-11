# Design Token System

A 3-tier DTCG-first token pipeline for `toui.dev`. The JSON files are the **single source of truth** — they drive both CSS output and Figma import.

## Architecture

```
tokens/
├── base/           # Tier 1 — raw values (palette, brand, motion, typography)
├── semantic/       # Tier 2 — semantic aliases (colors, scale, radii, spacing)
├── components/     # Tier 3 — per-component tokens
├── themes/default/ # light.json + dark.json overrides
└── output/         # AUTO-GENERATED — do not edit
    ├── tokens.css        → :root {} + .dark {} CSS vars
    ├── tokens.theme.css  → @theme inline {} for Tailwind v4
    └── figma.json        → Token Studio import
```

## Theming Principle

Based on **shadcn/ui default theme**. The same CSS variable names are used, so any shadcn-compatible theme preset drops in directly.

| Semantic var          | Light                   | Dark                    |
|-----------------------|-------------------------|-------------------------|
| `--background`        | `oklch(1 0 0)`          | `oklch(0.145 0 0)`      |
| `--foreground`        | `oklch(0.145 0 0)`      | `oklch(0.985 0 0)`      |
| `--primary`           | `oklch(0.205 0 0)`      | `oklch(0.985 0 0)`      |
| `--primary-foreground`| `oklch(0.985 0 0)`      | `oklch(0.205 0 0)`      |
| `--secondary`         | `oklch(0.97 0 0)`       | `oklch(0.269 0 0)`      |
| `--muted`             | `oklch(0.97 0 0)`       | `oklch(0.269 0 0)`      |
| `--accent`            | `oklch(0.97 0 0)`       | `oklch(0.269 0 0)`      |
| `--destructive`       | `oklch(0.577 0.245 27)` | `oklch(0.396 0.141 26)` |
| `--border`            | `oklch(0.922 0 0)`      | `oklch(1 0 0 / 10%)`    |
| `--radius`            | `0.625rem`              | —                       |

To apply a different shadcn theme preset, edit `tokens/semantic/colors.json` and `tokens/semantic/radii.json`, then run `npm run tokens:build`.

## Build

```bash
npm run tokens:build   # regenerates tokens/output/*.css + figma.json
```

Powered by **Style Dictionary v5** (`sd.config.mjs`). The pipeline auto-scans all files in `tokens/components/` — adding a new `.json` file there is all that is needed.

## Import Order (globals.css)

```css
@import "../tokens/output/tokens.theme.css";  /* MUST be before tailwindcss */
@import "tailwindcss";
@import "../tokens/output/tokens.css";
```

`tokens.theme.css` must come first so Tailwind v4 `@theme inline` resolves before the utility layer is built.

## Component Token Pattern

Each component has three files:

### 1. `tokens/components/<name>.json` — DTCG source

```json
{
  "button": {
    "height": {
      "sm": { "$type": "dimension", "$value": "var(--components-height-sm)" },
      "md": { "$type": "dimension", "$value": "var(--components-height-md)" },
      "lg": { "$type": "dimension", "$value": "var(--components-height-lg)" }
    }
  }
}
```

Generates: `--button-height-sm`, `--button-height-md`, `--button-height-lg` in `:root`.

### 2. `registry/default/ui/<name>/tokens.ts` — CSS var name constants

```ts
export const BUTTON_VARS = {
  height: { sm: '--button-height-sm', md: '--button-height-md', lg: '--button-height-lg' },
} as const

export const buttonSizes = {
  sm: { root: `h-[var(--button-height-sm)] px-[var(--button-px-sm)] text-[var(--button-text-sm)]` },
  md: { root: `h-[var(--button-height-md)] px-[var(--button-px-md)] text-[var(--button-text-md)]` },
  lg: { root: `h-[var(--button-height-lg)] px-[var(--button-px-lg)] text-[var(--button-text-lg)]` },
}
```

### 3. `registry/default/ui/<name>/variants.ts` — CVA using the token maps

```ts
import { buttonSizes } from './tokens'
import { tokens } from '@/lib/utils'

const buttonVariants = cva('...base...', {
  variants: {
    size: {
      sm: tokens(buttonSizes, 'sm'),
      md: tokens(buttonSizes, 'md'),
      lg: tokens(buttonSizes, 'lg'),
    }
  }
})
```

### `tokens()` helper

```ts
// lib/utils.ts
export const tokens = (
  tokenMap: Record<string, Record<string, string>>,
  key: string
): string => Object.values(tokenMap[key]).join(' ')
```

Joins all class strings from a size map entry into a single CVA-compatible string.

## Semantic Scale

The `--component-*` vars provide a consistent cross-component sizing scale:

| Scale var                  | Value    | Usage                       |
|----------------------------|----------|-----------------------------|
| `--components-height-sm`    | `2rem`   | Small inputs, buttons       |
| `--components-height-md`    | `2.5rem` | Default inputs, buttons     |
| `--components-height-lg`    | `3rem`   | Large inputs, buttons       |
| `--components-px-sm`        | `0.75rem`| Small horizontal padding    |
| `--components-px-md`        | `1rem`   | Default horizontal padding  |
| `--components-px-lg`        | `1.25rem`| Large horizontal padding    |
| `--components-radius-xs`    | `calc(var(--radius) * 0.5)` | Tight radius |
| `--components-radius-md`    | `calc(var(--radius) * 1.25)` | Default radius |
| `--components-text-sm`      | `0.875rem` | Default component text    |

## Migration Status

| Status | Meaning |
|--------|---------|
| **VTJ** | `variants.ts` + `tokens.ts` + JSON — fully migrated |
| **TJ**  | `tokens.ts` + JSON — no CVA variants (structural component) |
| **VT**  | `variants.ts` + `tokens.ts` — uses semantic scale, no bespoke JSON needed |

Fully migrated (VTJ): accordion, alert, avatar, badge, breadcrumb, button, button-group, checkbox, command, input, label, radio-group, select, separator, slider, switch, tabs, textarea, toggle

TJ only: card, combobox, dialog, menu, menubar, meter, navbar, navigation-menu, number-field, popover, progress, sheet, sidebar, skeleton, spinner, toast, toggle-group, tooltip

VT only: context-menu, field, input-group

## Figma Workflow

Run `npm run tokens:build` → import `tokens/output/figma.json` into Figma via the **Token Studio** plugin. The JSON is pre-formatted for Token Studio's expected structure.
