/**
 * Style Dictionary v5 — Design Token Pipeline
 *
 * 3-Tier Architecture:
 *   Tier 1  tokens/base/**       → :root  (palette vars, brand vars, motion)
 *   Tier 2  tokens/semantic/**   → :root + .dark + @theme inline + @theme
 *   Tier 3  tokens/components/** → :root  (component defaults, theme-overrideable)
 *   Meta    tokens/themes/**     → placeholder (dark via $extensions.mode.dark)
 *
 * Output:
 *   tokens/output/tokens.css      → imported by styles/globals.css
 *   tokens/output/figma.json      → import via Token Studio plugin into Figma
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
 *   components/**     → :root
 *   themes/**         → skip (dark handled via $extensions)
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

// ─── Component Scope Format ───────────────────────────────────────────────────
// Outputs one [data-slot='X'] { } block for a single component.
// Used by the per-component build loop below.

StyleDictionary.registerFormat({
  name: "css/token-system/component-scope",
  format: ({ dictionary, options }) => {
    const compName = options.componentName;
    const vars = dictionary.allTokens.map(
      (t) => `  --${t.name}: ${t.$value ?? t.value};`,
    );

    return [
      `/* ${compName} tokens — AUTO-GENERATED, do not edit`,
      `   Source: tokens/components/${compName}.json`,
      `   Run: npm run tokens:build */`,
      "",
      `:root {`,
      ...vars,
      "}",
      "",
    ].join("\n");
  },
});

// ─── Component Index Format ───────────────────────────────────────────────────
// Generates tokens/output/components.css as an @import index pointing to
// each component's individual tokens.css in its UI folder.

StyleDictionary.registerFormat({
  name: "css/token-system/component-index",
  format: ({ options }) => {
    const components = options.components;
    const imports = components.map(
      (c) => `@import "../../registry/default/ui/${c}/tokens.css";`,
    );
    return [
      "/* Component Token Index — AUTO-GENERATED, do not edit",
      "   Run: npm run tokens:build */",
      "",
      ...imports,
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
// for font tokens that need a direct font-family override on body.

StyleDictionary.registerFormat({
  name: "css/token-system/theme-override",
  format: ({ dictionary, options }) => {
    const themeName = options.themeName;
    const selector = `[data-theme='${themeName}']`;
    const description = options.description ?? "";

    // Known component names — token overrides starting with these
    // are scoped to [data-slot='X'] instead of the theme root selector.
    const COMPONENT_NAMES = [
      "accordion",
      "alert",
      "avatar",
      "badge",
      "breadcrumb",
      "button-group",
      "button",
      "card",
      "checkbox",
      "combobox",
      "command",
      "dialog",
      "input",
      "label",
      "menu",
      "menubar",
      "meter",
      "navbar",
      "navigation-menu",
      "number-field",
      "popover",
      "progress",
      "radio-group",
      "select",
      "separator",
      "sheet",
      "sidebar",
      "skeleton",
      "slider",
      "spinner",
      "switch",
      "tabs",
      "textarea",
      "toast",
      "toggle-group",
      "toggle",
      "tooltip",
    ];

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

      // Detect component scope: path[0] must be a known component name
      // AND path must have >1 segment (e.g. badge.height.sm → scoped)
      // Flat semantic tokens like 'card', 'sidebar-background' have path.length === 1
      const compName =
        token.path.length > 1
          ? COMPONENT_NAMES.find((c) => token.path[0] === c)
          : undefined;

      if (isFont) {
        fontVars.push(`  ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`  ${cssName}: ${darkValue};`);
      } else if (compName) {
        if (!compVars.has(compName))
          compVars.set(compName, { light: [], dark: [] });
        compVars.get(compName).light.push(`  ${cssName}: ${value};`);
        if (darkValue)
          compVars.get(compName).dark.push(`  ${cssName}: ${darkValue};`);
      } else {
        lightVars.push(`  ${cssName}: ${value};`);
        if (darkValue) darkVars.push(`  ${cssName}: ${darkValue};`);
      }
    }

    const header = description
      ? `/* ── ${description} ${"─".repeat(Math.max(0, 60 - description.length))}*/\n\n`
      : "";

    const lines = [header];

    // Global theme vars
    if (lightVars.length || fontVars.length) {
      lines.push(`${selector} {`);
      lines.push(...lightVars);
      if (fontVars.length) lines.push(...fontVars);
      lines.push("}");
      lines.push("");
    }

    // Font override on body
    if (fontVars.length) {
      lines.push(`${selector} body {`);
      lines.push(...fontVars);
      for (const token of dictionary.allTokens) {
        if (token.name.startsWith("font-")) {
          lines.push(`  font-family: ${token.$value ?? token.value};`);
        }
      }
      lines.push("}");
      lines.push("");
    }

    // Component-scoped overrides
    for (const [compName, { light, dark }] of compVars) {
      if (light.length) {
        lines.push(`${selector} [data-slot='${compName}'] {`);
        lines.push(...light);
        lines.push("}");
        lines.push("");
      }
      if (dark.length) {
        lines.push(`${selector}.dark [data-slot='${compName}'] {`);
        lines.push(...dark);
        lines.push("}");
        lines.push("");
      }
    }

    // Global dark overrides
    if (darkVars.length) {
      lines.push(`${selector}.dark {`);
      lines.push(...darkVars);
      lines.push("}");
      lines.push("");
    }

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
// One SD instance per component — outputs tokens.css into each component folder.
// tokens/output/components.css is an @import index pointing to these files.

import { readdirSync, readFileSync, existsSync } from "fs";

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
            destination: "tokens.css",
            format: "css/token-system/component-scope",
            options: { componentName: comp },
          },
        ],
      },
    },
  });
  await compSd.buildAllPlatforms();
}

// ─── Inject vars into module CSS ─────────────────────────────────────────────
// Reads each generated tokens.css and writes the CSS vars directly into the
// component's .module.css under the root class selector.
//
// Why: CSS Modules requires "pure" selectors (must contain a local class/id).
// The [data-slot='X'] selector in tokens.css is global/impure, causing a build
// error when @import-ed inside a .module.css. Injecting vars under .root fixes
// this while keeping tokens.css for base.tsx users and global access.
//
// Themes still work: theme overrides use [data-theme='X'] [data-slot='comp']
// (specificity 0-2-0) which beats the .root class (0-1-0) in the cascade.

const TOKENS_START = "/* [tokens:start] */";
const TOKENS_END = "/* [tokens:end] */";

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

for (const comp of COMPONENTS) {
  const moduleCssPath = `registry/default/ui/${comp}/${comp}.module.css`;
  const tokensCssPath = `registry/default/ui/${comp}/tokens.css`;

  if (!existsSync(moduleCssPath) || !existsSync(tokensCssPath)) continue;

  // Extract var declarations from [data-slot='comp'] { ... }
  const tokensCss = readFileSync(tokensCssPath, "utf-8");
  const match = tokensCss.match(/\[data-slot='[^']+'\]\s*\{([\s\S]*?)\}/);
  if (!match) continue;

  const varLines = match[1]
    .split("\n")
    .filter((l) => l.trim().startsWith("--"))
    .map((l) => `  ${l.trim()}`)
    .join("\n");

  const injected = `  ${TOKENS_START}\n${varLines}\n  ${TOKENS_END}`;

  let css = readFileSync(moduleCssPath, "utf-8");

  // Remove any leftover @import "./tokens.css"
  css = css.replace(/@import\s+['"]\.\/tokens\.css['"];\s*\n?/g, "");

  if (css.includes(TOKENS_START)) {
    // Replace the existing injected block (idempotent on re-runs)
    const re = new RegExp(
      `[ \t]*${escapeRegex(TOKENS_START)}[\\s\\S]*?${escapeRegex(TOKENS_END)}`,
      "g",
    );
    css = css.replace(re, injected);
  } else {
    // First time: inject inside the first class selector opening brace
    css = css.replace(/(\.[a-zA-Z][a-zA-Z0-9_-]*\s*\{)/, `$1\n${injected}\n`);
  }

  writeFileSync(moduleCssPath, css);
  console.log(`css\n✔︎ Module CSS vars injected → ${moduleCssPath}`);
}

// ─── Component Index ──────────────────────────────────────────────────────────
// Generate tokens/output/components.css as an @import index.

import { writeFileSync } from "fs";

const imports = COMPONENTS.map(
  (c) => `@import "../../registry/default/ui/${c}/tokens.css";`,
);
const indexContent = [
  "/* Component Token Index — AUTO-GENERATED, do not edit",
  "   Run: npm run tokens:build */",
  "",
  ...imports,
  "",
].join("\n");

writeFileSync("tokens/output/components.css", indexContent);
console.log("css\n✔︎ tokens/output/components.css (index)");
