/**
 * Style Dictionary v5 — Design Token Pipeline
 *
 * 3-Tier Architecture:
 *   Tier 1  tokens/base/**       → :root  (palette vars, brand vars, motion)
 *   Tier 2  tokens/semantic/**   → :root + .dark + @theme inline + @theme
 *   Tier 3  tokens/components/** → .root  (component defaults, per-component CSS Module,
 *                                  theme-overrideable — see Cascade Layers below)
 *   Meta    tokens/themes/**     → placeholder (dark via $extensions.mode.dark)
 *
 * Output:
 *   tokens/output/tokens.css              → imported by styles/globals.css
 *   tokens/output/figma.json              → import via Token Studio plugin into Figma
 *   registry/default/ui/<name>/tokens.module.css → imported by <name>/variants.ts (styles.root)
 *
 * CSS Block routing by filePath:
 *   base/palette      → :root palette vars  + @theme inline --color-X: var(--X)
 *   base/brand        → :root brand vars    + @theme inline (font.sans → --font-sans)
 *   base/motion       → :root
 *   semantic/colors   → :root + .dark + @theme inline color mappings
 *   semantic/scale    → component.* → @theme  |  section.* → @theme inline  |  container.* → @theme
 *   semantic/radii    → base → :root as --radius  |  scale.* → @theme inline as --radius-*
 *   semantic/typography → @theme
 *   semantic/shadows  → :root
 *   semantic/spacing  → @theme inline
 *   semantic/effects  → @theme
 *   components/**     → .root (scoped to a CSS Module, see css/token-system/component-module)
 *   themes/**         → skip (dark handled via $extensions)
 *
 * Cascade Layers ─────────────────────────────────────────────────────────────
 * Component defaults live in `.root` (a locally-scoped CSS Module class per
 * component, e.g. registry/default/ui/input/tokens.module.css). Theme overrides
 * live in `[data-theme='x'] [data-slot='y']` (global selectors in
 * tokens/output/themes/*.css). A plain specificity fight between a single class
 * (0-1-0) and a two-attribute selector (0-2-0) is winnable on paper, but is
 * fragile — bundler-controlled CSS Module injection order isn't guaranteed
 * relative to globals.css, and it's easy for a future selector change to flip
 * the outcome silently. Both are instead wrapped in named `@layer`s
 * (`component-tokens` declared before `theme-overrides` once, in
 * styles/globals.css) so theme overrides always win regardless of selector
 * specificity or physical source order — that's the entire point of cascade
 * layers. See the `component-module` and `theme-override` formats below.
 */

import StyleDictionary from "style-dictionary";

// ─── Transform: passthrough — preserves var(), oklch(), calc(), --alpha() ───

StyleDictionary.registerTransform({
  name: "value/passthrough",
  type: "value",
  filter: () => true,
  transform: (token) => token.$value ?? token.value,
});

StyleDictionary.registerTransformGroup({
  name: "css/semantic",
  transforms: ["name/kebab", "value/passthrough"],
});

// ─── CSS Block Router ─────────────────────────────────────────────────────────

/**
 * Returns the CSS block(s) a token belongs to.
 *
 * 'root'         → :root { }
 * 'root-dark'    → :root { } + .dark { } (from $extensions.mode.dark)
 * 'color'        → :root + .dark + @theme inline (--color-X: var(--X) mapping)
 * 'palette'      → :root + @theme inline (--color-X: var(--X), stripping no prefix since palette is flat)
 * 'theme-inline' → @theme inline { }
 * 'theme'        → @theme { }
 * 'both'         → :root + @theme { } (identical value in both)
 * 'skip'         → omit from output
 */
function getBlock(token) {
  const fp = token.filePath ?? "";
  const path = token.path;

  // ── Tier 1: Base ───────────────────────────────────────────────────────────

  if (fp.includes("base/palette")) return "palette";

  if (fp.includes("base/brand")) {
    // font.* → :root (cascadeable, so themes can override --font-sans)
    if (path[0] === "font") return "root";
    // brand.* → :root only (themes override these)
    return "root";
  }

  if (fp.includes("base/motion")) return "root";

  // ── Tier 2: Semantic ───────────────────────────────────────────────────────

  if (fp.includes("semantic/colors")) return "color";

  if (fp.includes("semantic/scale")) {
    if (path[0] === "component") return "root-and-theme"; // → :root + @theme
    if (path[0] === "section") return "theme-inline"; // → @theme inline
    if (path[0] === "container") return "both"; // → :root + @theme
    return "theme";
  }

  if (fp.includes("semantic/radii")) {
    // 'radius' base token → :root only
    if (path.length === 1 && path[0] === "radius") return "root";
    // 'radius-sm', 'radius-md', … → :root (for var() chains) + @theme inline (for utilities)
    return "root-and-theme-inline";
  }

  if (fp.includes("semantic/typography")) return "theme";
  if (fp.includes("semantic/shadows")) return "root";
  if (fp.includes("semantic/spacing")) return "theme-inline";
  if (fp.includes("semantic/effects")) return "theme";

  // ── Tier 3: Components ─────────────────────────────────────────────────────

  if (fp.includes("/components/")) return "component-scope";

  // ── Meta: Themes ───────────────────────────────────────────────────────────

  if (fp.includes("/themes/")) return "skip";

  return "root";
}

// ─── Component Module Format ───────────────────────────────────────────────────
// Outputs a `.root { }` block for a single component, wrapped in the
// `component-tokens` cascade layer, as a CSS Module (tokens.module.css).
// Used by the per-component build loop below. Consumed via
// `import styles from "./tokens.module.css"` in the component's variants.ts
// (styles.root appended to the root cva's base class string).

StyleDictionary.registerFormat({
  name: "css/token-system/component-module",
  format: ({ dictionary, options }) => {
    const compName = options.componentName;
    const vars = dictionary.allTokens.map(
      (t) => `    --${t.name}: ${t.$value ?? t.value};`,
    );

    return [
      `/* ${compName} tokens — AUTO-GENERATED, do not edit`,
      `   Source: tokens/components/${compName}.json`,
      `   Run: npm run tokens:build */`,
      "",
      `@layer component-tokens {`,
      `  .root {`,
      ...vars,
      `  }`,
      `}`,
      "",
    ].join("\n");
  },
});

// ─── CSS Format ───────────────────────────────────────────────────────────────
// Split into two output files:
//   tokens.css       → :root {} + .dark {}  (pure CSS custom properties)
//   tokens.theme.css → @theme inline {} + @theme {} (Tailwind v4 theme layer)
//
// This separation ensures Tailwind's @reference and utility generation work
// correctly regardless of import order in globals.css.

StyleDictionary.registerFormat({
  name: "css/token-system/vars",
  format: ({ dictionary }) => {
    const rootVars = [];
    const darkVars = [];

    for (const token of dictionary.allTokens) {
      const cssName = `--${token.name}`;
      const value = token.$value ?? token.value;
      const darkValue = token.original?.$extensions?.mode?.dark;
      const block = getBlock(token);

      switch (block) {
        case "palette":
        case "root":
          rootVars.push(`  ${cssName}: ${value};`);
          break;
        case "color":
        case "root-dark":
          rootVars.push(`  ${cssName}: ${value};`);
          if (darkValue) darkVars.push(`  ${cssName}: ${darkValue};`);
          break;
        case "both":
        case "root-and-theme":
        case "root-and-theme-inline":
          rootVars.push(`  ${cssName}: ${value};`);
          break;
        default:
          break;
      }
    }

    return [
      "/* ============================================================",
      "   Design Token System — AUTO-GENERATED, DO NOT EDIT",
      "   Source: tokens/base, tokens/semantic, tokens/components",
      "   Run:    npm run tokens:build",
      "   ============================================================ */",
      "",
      "/* Tier 1 + 2 + 3: CSS Custom Properties (light mode defaults) */",
      ":root {",
      ...rootVars,
      "}",
      "",
      "/* Tier 2: Dark mode overrides */",
      ".dark {",
      ...darkVars,
      "}",
      "",
    ].join("\n");
  },
});

StyleDictionary.registerFormat({
  name: "css/token-system/theme",
  format: ({ dictionary }) => {
    const themeInlineVars = [];
    const themeVars = [];
    const semanticColorNames = [];
    const paletteColorNames = [];

    for (const token of dictionary.allTokens) {
      const cssName = `--${token.name}`;
      const value = token.$value ?? token.value;
      const block = getBlock(token);

      switch (block) {
        case "palette":
          paletteColorNames.push(token.name);
          break;
        case "color":
          semanticColorNames.push(token.name);
          break;
        case "both":
        case "root-and-theme":
          themeVars.push(`  ${cssName}: ${value};`);
          break;
        case "root-and-theme-inline":
          themeInlineVars.push(`  ${cssName}: ${value};`);
          break;
        case "theme-inline":
          themeInlineVars.push(`  ${cssName}: ${value};`);
          break;
        case "theme":
          themeVars.push(`  ${cssName}: ${value};`);
          break;
        default:
          break;
      }
    }

    const paletteMappings = paletteColorNames.map(
      (name) => `  --color-${name}: var(--${name});`,
    );
    const semanticMappings = semanticColorNames.map(
      (name) => `  --color-${name}: var(--${name});`,
    );

    return [
      "/* ============================================================",
      "   Tailwind v4 Theme Layer — AUTO-GENERATED, DO NOT EDIT",
      '   Import this file BEFORE @import "tailwindcss" in globals.css',
      "   ============================================================ */",
      "",
      "@theme inline {",
      "  /* Palette -> Tailwind color utilities (bg-red-500, text-blue-300) */",
      ...paletteMappings,
      "  /* Semantic -> Tailwind color utilities (bg-primary, text-foreground) */",
      ...semanticMappings,
      "}",
      "",
      "@theme {",
      ...themeVars,
      "}",
      "",
    ].join("\n");
  },
});

// ─── Theme Override Format ────────────────────────────────────────────────────
// Outputs [data-theme='x'] { } + [data-theme='x'].dark { } + [data-theme='x'] body { }
// for font tokens that need a direct font-family override on body, all wrapped
// in the `theme-overrides` cascade layer (declared after `component-tokens` in
// styles/globals.css) so these always win over a component's .root defaults —
// see the Cascade Layers note at the top of this file.

StyleDictionary.registerFormat({
  name: "css/token-system/theme-override",
  format: ({ dictionary, options }) => {
    const themeName = options.themeName;
    const selector = `[data-theme='${themeName}']`;
    const description = options.description ?? "";

    const lightVars = [];
    const darkVars = [];
    const fontVars = [];
    // Map of compName → { light: [], dark: [] }
    const compVars = new Map();

    for (const token of dictionary.allTokens) {
      const cssName = `--${token.name}`;
      const value = token.$value ?? token.value;
      const darkValue = token.original?.$extensions?.mode?.dark;
      const isFont = token.name.startsWith("font-");

      // Any nested token (path.length > 1) is scoped to [data-slot=path[0]] —
      // e.g. badge.height.sm → [data-slot='badge']. No hardcoded allowlist:
      // every component picks this up automatically as soon as its theme
      // override JSON nests values under the component's own key. Flat
      // semantic tokens like 'card', 'sidebar-background' (path.length === 1)
      // stay global.
      const compName = !isFont && token.path.length > 1 ? token.path[0] : undefined;

      if (isFont) {
        fontVars.push(`    ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`    ${cssName}: ${darkValue};`);
      } else if (compName) {
        if (!compVars.has(compName))
          compVars.set(compName, { light: [], dark: [] });
        compVars.get(compName).light.push(`    ${cssName}: ${value};`);
        if (darkValue)
          compVars.get(compName).dark.push(`    ${cssName}: ${darkValue};`);
      } else {
        lightVars.push(`    ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`    ${cssName}: ${darkValue};`);
      }
    }

    const header = description
      ? `/* ── ${description} ${"─".repeat(Math.max(0, 60 - description.length))}*/\n\n`
      : "";

    const lines = [header, `@layer theme-overrides {`];

    // Global theme vars
    if (lightVars.length || fontVars.length) {
      lines.push(`  ${selector} {`);
      lines.push(...lightVars);
      if (fontVars.length) lines.push(...fontVars);
      lines.push(`  }`);
      lines.push("");
    }

    // Font override on body
    if (fontVars.length) {
      lines.push(`  ${selector} body {`);
      lines.push(...fontVars);
      for (const token of dictionary.allTokens) {
        if (token.name.startsWith("font-")) {
          lines.push(`    font-family: ${token.$value ?? token.value};`);
        }
      }
      lines.push(`  }`);
      lines.push("");
    }

    // Component-scoped overrides
    for (const [compName, { light, dark }] of compVars) {
      if (light.length) {
        lines.push(`  ${selector} [data-slot='${compName}'] {`);
        lines.push(...light);
        lines.push(`  }`);
        lines.push("");
      }
      if (dark.length) {
        lines.push(`  ${selector}.dark [data-slot='${compName}'] {`);
        lines.push(...dark);
        lines.push(`  }`);
        lines.push("");
      }
    }

    // Global dark overrides
    if (darkVars.length) {
      lines.push(`  ${selector}.dark {`);
      lines.push(...darkVars);
      lines.push(`  }`);
      lines.push("");
    }

    lines.push(`}`, "");

    return lines.join("\n");
  },
});
// Outputs a Token Studio-compatible JSON for Figma Variables import.
// Converts OKLCH → HEX (Figma doesn't support OKLCH).
// Import into Figma via: Token Studio plugin → Load from File.

StyleDictionary.registerFormat({
  name: "json/figma-variables",
  format: ({ dictionary }) => {
    const output = {
      $schema: "https://schemas.tokens.studio/2024-11/tokens.json",
      $metadata: {
        tokenSetOrder: [
          "base/palette",
          "base/brand",
          "semantic/colors",
          "semantic/scale",
          "semantic/radii",
          "components/badge",
        ],
      },
      global: {},
    };

    for (const token of dictionary.allTokens) {
      const fp = token.filePath ?? "";
      const value = token.$value ?? token.value;
      const type = token.$type ?? token.type;
      const block = getBlock(token);

      if (block === "skip") continue;

      // Build a clean name: strip leading path segments that match the file dir
      const name = token.name;

      output.global[name] = {
        $type: type ?? "other",
        $value: value,
        ...(token.original?.$extensions?.mode?.dark
          ? {
              $extensions: {
                mode: { dark: token.original.$extensions.mode.dark },
              },
            }
          : {}),
        ...(token.$description ? { $description: token.$description } : {}),
      };
    }

    return JSON.stringify(output, null, 2);
  },
});

// ─── Style Dictionary Instance ────────────────────────────────────────────────

const sd = new StyleDictionary({
  // Source ONLY from new 3-tier structure.
  // Old flat tokens/*.json are kept as backup but excluded.
  source: [
    "tokens/base/**/*.json",
    "tokens/semantic/**/*.json",
    "tokens/components/**/*.json",
    // themes/** excluded — processed separately per theme below
  ],
  platforms: {
    css: {
      transformGroup: "css/semantic",
      buildPath: "tokens/output/",
      files: [
        {
          destination: "tokens.css",
          format: "css/token-system/vars",
        },
        {
          destination: "tokens.theme.css",
          format: "css/token-system/theme",
        },
      ],
    },
    figma: {
      transformGroup: "css/semantic",
      buildPath: "tokens/output/",
      files: [
        {
          destination: "figma.json",
          format: "json/figma-variables",
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();

// ─── Theme Builds ─────────────────────────────────────────────────────────────
// One SD instance per theme — sources only from tokens/themes/<name>.json
// Outputs tokens/output/themes/<name>.css with [data-theme='<name>'] selectors.

const THEMES = [
  { name: "rose", description: "Rose Theme — soft · friendly · rounded" },
  { name: "blue", description: "Blue Theme — sharp · minimal · precise" },
  { name: "green", description: "Green Theme — spacious · open · natural" },
  { name: "orange", description: "Orange Theme — playful · pill · energetic" },
];

for (const theme of THEMES) {
  const themeSd = new StyleDictionary({
    source: [`tokens/themes/${theme.name}.json`],
    platforms: {
      css: {
        transformGroup: "css/semantic",
        buildPath: "tokens/output/themes/",
        files: [
          {
            destination: `${theme.name}.css`,
            format: "css/token-system/theme-override",
            options: { themeName: theme.name, description: theme.description },
          },
        ],
      },
    },
  });
  await themeSd.buildAllPlatforms();
}

// ─── Per-Component Builds ─────────────────────────────────────────────────────
// One SD instance per component — outputs tokens.module.css (a `.root { }`
// CSS Module, see css/token-system/component-module above) into each
// component folder. Consumed directly via
// `import styles from "./tokens.module.css"` in that component's variants.ts.

import { readdirSync } from "fs";

const COMPONENTS = readdirSync("tokens/components")
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(".json", ""));

for (const comp of COMPONENTS) {
  const compSd = new StyleDictionary({
    source: [`tokens/components/${comp}.json`],
    platforms: {
      css: {
        transformGroup: "css/semantic",
        buildPath: `registry/default/ui/${comp}/`,
        files: [
          {
            destination: "tokens.module.css",
            format: "css/token-system/component-module",
            options: { componentName: comp },
          },
        ],
      },
    },
  });
  await compSd.buildAllPlatforms();
}
