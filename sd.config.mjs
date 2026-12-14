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

// ALL components use the "public token" model (see TOKENS.md):
//   .root defines  --c-x: var(--x, <default>)   (computed, used by the component)
//   --x is public and never defined here, so ANY ancestor can set it
//   (theme, section, context) and it inherits down to the component.
// Components consume ONLY --c-<name>-<token>; themes/contexts set --<name>-<token>.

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
  if (fp.includes("semantic/borders")) return "root";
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

// `$contexts` holds tokens a component passes to its children; they are written by the
// component-module format below, not as regular tokens of the component.
StyleDictionary.registerParser({
  name: "strip-contexts",
  pattern: /\.json$/,
  parser: ({ contents }) =>
    JSON.parse(contents, (key, value) => (key === "$contexts" ? undefined : value)),
});

/** `{ height: { xs: { $value } } }` → [['height-xs', token], …] */
function flattenTokens(group, prefix = []) {
  return Object.entries(group).flatMap(([key, val]) => {
    if (key.startsWith("$") || !val || typeof val !== "object") return [];
    return "$value" in val
      ? [[[...prefix, key].join("-"), val]]
      : flattenTokens(val, [...prefix, key]);
  });
}

/** CSS Module text for one component: own tokens on `.root`, `$contexts` on its children */
function componentModule(compName, allTokens, contextGroups) {
  // Own tokens referenced from another own token resolve to the private --c- value
  const own = new Set(allTokens.map((t) => t.name));
  const resolveOwn = (value) =>
    String(value).replace(/var\(--([\w-]+)(?=[,)])/g, (m, n) =>
      own.has(n) ? `var(--c-${n}` : m,
    );
  // A value that already wraps its own public var (`var(--x, fb)`) would become self-referential
  const unwrapSelf = (t, value) => {
    const m = String(value).match(
      new RegExp(`^var\\(--${t.name}\\s*,\\s*([\\s\\S]*)\\)$`),
    );
    return m ? m[1] : value;
  };
  const line = (t, value) =>
    `    --c-${t.name}: var(--${t.name}, ${resolveOwn(unwrapSelf(t, value))});`;
  const vars = allTokens.map((t) => line(t, t.$value ?? t.value));
  // $extensions.mode.dark → :global(.dark) .root override
  const darkVars = allTokens
    .filter((t) => t.original?.$extensions?.mode?.dark)
    .map((t) => line(t, t.original.$extensions.mode.dark));
  // $contexts: what this component passes to child components. Set on `.root` and inherited, so it
  // reaches the child even when its data-slot is replaced (asChild triggers). The value is a public
  // token of this component, e.g. --input-group-button-height-xs.
  const contexts = Object.entries(contextGroups ?? {}).map(([child, group]) => {
    const tokens = flattenTokens(group);
    const ctxLine = (key, value) =>
      `    --${child}-${key}: var(--${compName}-${child}-${key}, ${resolveOwn(value)});`;
    return {
      child,
      light: tokens.map(([key, t]) => ctxLine(key, t.$value)),
      dark: tokens
        .filter(([, t]) => t.$extensions?.mode?.dark)
        .map(([key, t]) => ctxLine(key, t.$extensions.mode.dark)),
    };
  });
  const contextLines = contexts.flatMap(({ child, light, dark }) => [
    ``,
    `  /* ${child} in ${compName} */`,
    `  .root {`,
    ...light,
    `  }`,
    ...(dark.length
      ? [``, `  :global(.dark) .root {`, ...dark, `  }`]
      : []),
  ]);

  return [
    `/* ${compName} tokens — AUTO-GENERATED, do not edit`,
    `   Source: tokens/components/${compName}.json`,
    `   Run: npm run tokens:build */`,
    "",
    "/* Layer order (same as styles/globals.css): repeated here because the bundler may load this file before globals.css. */",
    "@layer theme, base, tokens, component-tokens, theme-overrides, components, utilities;",
    "",
    `@layer component-tokens {`,
    `  .root {`,
    ...vars,
    `  }`,
    ...(darkVars.length
      ? [``, `  :global(.dark) .root {`, ...darkVars, `  }`]
      : []),
    ...contextLines,
    `}`,
    "",
  ].join("\n");
}

StyleDictionary.registerFormat({
  name: "css/token-system/component-module",
  format: ({ dictionary, options }) =>
    componentModule(options.componentName, dictionary.allTokens, options.contexts),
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
    const radiusVars = [];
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
          radiusVars.push(`  ${cssName}: ${value};`);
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
      "  /* Radii -> replace Tailwind's default --radius-* so rounded-* follows --radius */",
      ...radiusVars,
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
    // Map of slot → { light: [], dark: [] } for context.<slot>.comp.<name>.<token>
    const contextVars = new Map();

    for (const token of dictionary.allTokens) {
      const value = token.$value ?? token.value;
      const darkValue = token.original?.$extensions?.mode?.dark;
      const isFont = token.name.startsWith("font-");

      // Theme schema: component tokens live under the `comp.<name>` key
      //   comp.<name>.<token>                 → --<name>-<token>
      //   context.<slot>.comp.<name>.<token>  → --<name>-<token> inside [data-slot=<slot>]
      // Everything else nested (legacy) stays scoped to [data-slot=path[0]].
      const isComp = token.path[0] === "comp" && token.path.length > 2;
      const compName = isComp
        ? token.path[1]
        : !isFont && token.path.length > 1 && token.path[0] !== "context"
          ? token.path[0]
          : undefined;
      const cssName = isComp ? `--${token.path.slice(1).join("-")}` : `--${token.name}`;

      if (token.path[0] === "context" && token.path.length > 3 && token.path[2] === "comp") {
        const slot = token.path[1];
        const ctxName = `--${token.path.slice(3).join("-")}`;
        if (!contextVars.has(slot)) contextVars.set(slot, { light: [], dark: [] });
        contextVars.get(slot).light.push(`    ${ctxName}: ${value};`);
        if (darkValue) contextVars.get(slot).dark.push(`    ${ctxName}: ${darkValue};`);
        continue;
      }

      if (isFont) {
        fontVars.push(`    ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`    ${cssName}: ${darkValue};`);
      } else if (compName) {
        // Component tokens are public and inherit, so they sit on the theme root
        lightVars.push(`    ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`    ${cssName}: ${darkValue};`);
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

    // Context overrides: a component token reset for everything inside a slot
    for (const [slot, { light, dark }] of contextVars) {
      lines.push(`  ${selector} [data-slot='${slot}'] {`, ...light, `  }`, "");
      if (dark.length)
        lines.push(`  ${selector}.dark [data-slot='${slot}'] {`, ...dark, `  }`, "");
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
  parsers: ["strip-contexts"],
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

import { readdirSync, readFileSync, writeFileSync } from "fs";

const COMPONENTS = readdirSync("tokens/components")
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(".json", ""));

for (const comp of COMPONENTS) {
  const contexts = JSON.parse(readFileSync(`tokens/components/${comp}.json`, "utf8"))[comp]?.$contexts;
  const compSd = new StyleDictionary({
    parsers: ["strip-contexts"],
    source: [`tokens/components/${comp}.json`],
    platforms: {
      css: {
          transformGroup: "css/semantic",
        buildPath: `registry/default/ui/${comp}/`,
        files: [
          {
            destination: "tokens.module.css",
            format: "css/token-system/component-module",
            options: {
              componentName: comp,
              contexts,
            },
          },
        ],
      },
    },
  });
  await compSd.buildAllPlatforms();
  // Style Dictionary skips files without tokens; a component may only pass contexts to children
  if (contexts && (await compSd.getPlatformTokens("css")).allTokens.length === 0) {
    writeFileSync(`registry/default/ui/${comp}/tokens.module.css`, componentModule(comp, [], contexts));
  }
}
