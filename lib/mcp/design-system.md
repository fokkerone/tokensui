# Token UI design system

Token UI is a React component library (Base UI primitives, shadcn-style registry) whose look is driven entirely by CSS custom properties generated from DTCG JSON tokens. Colours are written in oklch.

## Token tiers

1. **Base** (`tokens/base/*.json`): raw palette (`--red-500`, `--zinc-100`, …), brand and motion values.
2. **Semantic** (`tokens/semantic/*.json`): roles such as `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted-foreground`, `--border`, `--ring`, `--sidebar-*`, plus the shared scales `--components-height-{2xs…xl}`, `--components-px-*`, `--components-gap-*`, `--components-radius-*`, `--components-text-*`. Each colour has a light value and a dark value (`$extensions.mode.dark`). These are the global shadcn/Tailwind basics and are never removed.
3. **Component** (`tokens/components/<name>.json`): one public token per design decision of a component, e.g. `--button-height-md`, `--button-default-bg-hover`, `--card-header-px`. Defaults point at semantic tokens or scales.

## Naming grammar (enforced by the checker)

```
--{comp}[-{part}][-{variant}]-{property}[-{state}…][-{size}]
```

| Segment | Values |
| --- | --- |
| part | the element's `data-slot` without the component prefix (`card-header` → `header`), listed in `$parts` |
| variant | an option of the component's CVA `variant` (`default`, `outline`, `ghost`, …) |
| property | `height`, `width`, `min-width`, `max-width`, `min-height`, `max-height`, `size`, `thickness`, `length`, `p`, `px`, `py`, `pt`, `pb`, `ps`, `pe`, `mx`, `my`, `mt`, `mb`, `gap`, `offset`, `indent`, `radius`, `border-width`, `border` (colour), `bg`, `fg`, `muted-fg`, `placeholder-fg`, `ring`, `ring-offset`, `shadow`, `shadow-color`, `text` (font size), `weight`, `leading`, `tracking`, `text-transform`, `icon-size`, `opacity`, `duration`, `ratio` |
| state | `hover`, `active`, `focus`, `disabled`, `readonly`, `selected`, `open`, `invalid`, `checked` (may chain: `bg-open-hover`) |
| size | `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl` |

Examples: `--button-outline-border-hover`, `--input-height-sm`, `--sidebar-menu-button-primary-bg-active`, `--avatar-size-md`.

Base UI's `highlighted` state (menu items, keyboard or pointer) maps to `hover`.

## Public and private tokens

Every component has a generated `tokens.module.css` in `@layer component-tokens`:

```css
.root {
  --c-button-height-md: var(--button-height-md, var(--components-height-md));
}
```

- `--button-height-md` is the **public** token. It is never defined by default; you set it to override.
- `--c-button-height-md` is the **private** token the component reads. Do not set `--c-*` yourself.
- Every element that reads tokens carries `styles.root`, so overrides also reach portalled popups.

## Overriding tokens

```css
/* everywhere */
:root { --button-radius: 9999px; }

/* inside one area */
[data-slot='card'] { --button-radius: 0.75rem; }
```

```tsx
// one instance (Tailwind arbitrary property)
<Button className="[--button-radius:0]">Square</Button>
```

Prefer a public component token over a Tailwind class that fights the component's styles.

## Cascade layers

```
@layer theme, base, tokens, component-tokens, theme-overrides, components, utilities;
```

- `tokens`: global `:root` / `.dark` values.
- `component-tokens`: the `.root` defaults above.
- `theme-overrides`: `[data-theme='x']` blocks, which always beat component defaults.
- `components`: the component CSS modules.
- `utilities`: Tailwind classes, which win over everything else.

## Styling rule (2.4)

- Everything that reads a component token (`--c-*`), whether colour, state, size or layout, lives in `<name>.module.css` inside `@layer components`. Do not put `-(--c-*)` values in Tailwind classes.
- Plain layout without tokens (`flex`, `items-center`, `truncate`, `sr-only`) stays as Tailwind classes.
- Focus ring and shadow share `box-shadow`. When either one is a token, both are composed in the module.

## Parts and contexts

- `$parts` in a component JSON lists the sub-elements (`"$parts": ["header", "title"]`). Their tokens stay flat (`--card-header-px`).
- `$contexts` lets a parent restyle a child component: `input-group` → `button` creates the public token `--input-group-button-height-md`, which sets `--button-height-md` on the group's root.

## Themes

- A theme is `tokens/themes/<name>.json` and is compiled to `tokens/output/themes/<name>.css`, scoped to `[data-theme='<name>']` (dark mode: `[data-theme='<name>'].dark`).
- Top-level keys override semantic tokens and scales (`primary`, `radius`, `components-height-md`, …).
- `comp` overrides component tokens: `"comp": { "button": { "radius": { "$value": "9999px" } } }` → `--button-radius`.
- `context` overrides inside a slot: `"context": { "card": { "comp": { "button": { … } } } }` → `[data-theme='x'] [data-slot='card'] { --button-radius: … }`.
- Dark values go in `$extensions.mode.dark`.
- Built-in themes: default, blue, green, orange, rose. Apply one with `<html data-theme="rose">`.

## Installation

Components install through the shadcn CLI from the `@toui` registry:

```bash
npx shadcn@latest add @toui/<component>-base
```

Each install brings `base.tsx`, `variants.ts`, `tokens.module.css` and `<name>.module.css`. The project needs the global token layer (`tokens.css`, `tokens.theme.css` and the layer order above) in its `globals.css`.
