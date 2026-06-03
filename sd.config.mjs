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

import StyleDictionary from 'style-dictionary'

// ─── Transform: passthrough — preserves var(), oklch(), calc(), --alpha() ───

StyleDictionary.registerTransform({
  name: 'value/passthrough',
  type: 'value',
  filter: () => true,
  transform: (token) => token.$value ?? token.value,
})

StyleDictionary.registerTransformGroup({
  name: 'css/semantic',
  transforms: ['name/kebab', 'value/passthrough'],
})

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
  const fp = token.filePath ?? ''
  const path = token.path

  // ── Tier 1: Base ───────────────────────────────────────────────────────────

  if (fp.includes('base/palette')) return 'palette'

  if (fp.includes('base/brand')) {
    // font.* → @theme inline (--font-sans etc.)
    if (path[0] === 'font') return 'theme-inline'
    // brand.* → :root only (themes override these)
    return 'root'
  }

  if (fp.includes('base/motion')) return 'root'

  // ── Tier 2: Semantic ───────────────────────────────────────────────────────

  if (fp.includes('semantic/colors')) return 'color'

  if (fp.includes('semantic/scale')) {
    if (path[0] === 'component') return 'root-and-theme'  // → :root + @theme
    if (path[0] === 'section')   return 'theme-inline'    // → @theme inline
    if (path[0] === 'container') return 'both'            // → :root + @theme
    return 'theme'
  }

  if (fp.includes('semantic/radii')) {
    // 'radius' base token → :root only
    if (path.length === 1 && path[0] === 'radius') return 'root'
    // 'radius-sm', 'radius-md', … → :root (for var() chains) + @theme inline (for utilities)
    return 'root-and-theme-inline'
  }

  if (fp.includes('semantic/typography')) return 'theme'
  if (fp.includes('semantic/shadows'))    return 'root'
  if (fp.includes('semantic/spacing'))    return 'theme-inline'
  if (fp.includes('semantic/effects'))    return 'theme'

  // ── Tier 3: Components ─────────────────────────────────────────────────────

  if (fp.includes('/components/')) return 'root'

  // ── Meta: Themes ───────────────────────────────────────────────────────────

  if (fp.includes('/themes/')) return 'skip'

  return 'root'
}

// ─── CSS Format ───────────────────────────────────────────────────────────────
// Split into two output files:
//   tokens.css       → :root {} + .dark {}  (pure CSS custom properties)
//   tokens.theme.css → @theme inline {} + @theme {} (Tailwind v4 theme layer)
//
// This separation ensures Tailwind's @reference and utility generation work
// correctly regardless of import order in globals.css.

StyleDictionary.registerFormat({
  name: 'css/token-system/vars',
  format: ({ dictionary }) => {
    const rootVars = []
    const darkVars = []

    for (const token of dictionary.allTokens) {
      const cssName   = `--${token.name}`
      const value     = token.$value ?? token.value
      const darkValue = token.original?.$extensions?.mode?.dark
      const block     = getBlock(token)

      switch (block) {
        case 'palette':
        case 'root':
          rootVars.push(`  ${cssName}: ${value};`)
          break
        case 'color':
        case 'root-dark':
          rootVars.push(`  ${cssName}: ${value};`)
          if (darkValue) darkVars.push(`  ${cssName}: ${darkValue};`)
          break
        case 'both':
        case 'root-and-theme':
        case 'root-and-theme-inline':
          rootVars.push(`  ${cssName}: ${value};`)
          break
        default:
          break
      }
    }

    return [
      '/* ============================================================',
      '   Design Token System — AUTO-GENERATED, DO NOT EDIT',
      '   Source: tokens/base, tokens/semantic, tokens/components',
      '   Run:    npm run tokens:build',
      '   ============================================================ */',
      '',
      '/* Tier 1 + 2 + 3: CSS Custom Properties (light mode defaults) */',
      ':root {',
      ...rootVars,
      '}',
      '',
      '/* Tier 2: Dark mode overrides */',
      '.dark {',
      ...darkVars,
      '}',
      '',
    ].join('\n')
  },
})

StyleDictionary.registerFormat({
  name: 'css/token-system/theme',
  format: ({ dictionary }) => {
    const themeInlineVars = []
    const themeVars       = []
    const semanticColorNames = []
    const paletteColorNames  = []

    for (const token of dictionary.allTokens) {
      const cssName = `--${token.name}`
      const value   = token.$value ?? token.value
      const block   = getBlock(token)

      switch (block) {
        case 'palette':
          paletteColorNames.push(token.name)
          break
        case 'color':
          semanticColorNames.push(token.name)
          break
        case 'both':
        case 'root-and-theme':
          themeVars.push(`  ${cssName}: ${value};`)
          break
        case 'root-and-theme-inline':
          themeInlineVars.push(`  ${cssName}: ${value};`)
          break
        case 'theme-inline':
          themeInlineVars.push(`  ${cssName}: ${value};`)
          break
        case 'theme':
          themeVars.push(`  ${cssName}: ${value};`)
          break
        default:
          break
      }
    }

    const paletteMappings = paletteColorNames.map(
      (name) => `  --color-${name}: var(--${name});`
    )
    const semanticMappings = semanticColorNames.map(
      (name) => `  --color-${name}: var(--${name});`
    )

    return [
      '/* ============================================================',
      '   Tailwind v4 Theme Layer — AUTO-GENERATED, DO NOT EDIT',
      '   Import this file BEFORE @import "tailwindcss" in globals.css',
      '   ============================================================ */',
      '',
      '@theme inline {',
      '  /* Palette -> Tailwind color utilities (bg-red-500, text-blue-300) */',
      ...paletteMappings,
      '  /* Semantic -> Tailwind color utilities (bg-primary, text-foreground) */',
      ...semanticMappings,
      '  /* Font families */',
      ...themeInlineVars,
      '}',
      '',
      '@theme {',
      ...themeVars,
      '}',
      '',
    ].join('\n')
  },
})

// ─── Figma Variables JSON Format ─────────────────────────────────────────────
// Outputs a Token Studio-compatible JSON for Figma Variables import.
// Converts OKLCH → HEX (Figma doesn't support OKLCH).
// Import into Figma via: Token Studio plugin → Load from File.

StyleDictionary.registerFormat({
  name: 'json/figma-variables',
  format: ({ dictionary }) => {
    const output = {
      $schema: 'https://schemas.tokens.studio/2024-11/tokens.json',
      $metadata: {
        tokenSetOrder: ['base/palette', 'base/brand', 'semantic/colors', 'semantic/scale', 'semantic/radii', 'components/badge'],
      },
      global: {},
    }

    for (const token of dictionary.allTokens) {
      const fp    = token.filePath ?? ''
      const value = token.$value ?? token.value
      const type  = token.$type ?? token.type
      const block = getBlock(token)

      if (block === 'skip') continue

      // Build a clean name: strip leading path segments that match the file dir
      const name = token.name

      output.global[name] = {
        $type:  type ?? 'other',
        $value: value,
        ...(token.original?.$extensions?.mode?.dark
          ? { $extensions: { mode: { dark: token.original.$extensions.mode.dark } } }
          : {}),
        ...(token.$description ? { $description: token.$description } : {}),
      }
    }

    return JSON.stringify(output, null, 2)
  },
})

// ─── Style Dictionary Instance ────────────────────────────────────────────────

const sd = new StyleDictionary({
  // Source ONLY from new 3-tier structure.
  // Old flat tokens/*.json are kept as backup but excluded.
  source: [
    'tokens/base/**/*.json',
    'tokens/semantic/**/*.json',
    'tokens/components/**/*.json',
    'tokens/themes/**/*.json',
  ],
  platforms: {
    css: {
      transformGroup: 'css/semantic',
      buildPath: 'tokens/output/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/token-system/vars',
        },
        {
          destination: 'tokens.theme.css',
          format: 'css/token-system/theme',
        },
      ],
    },
    figma: {
      transformGroup: 'css/semantic',
      buildPath: 'tokens/output/',
      files: [
        {
          destination: 'figma.json',
          format: 'json/figma-variables',
        },
      ],
    },
  },
})

await sd.buildAllPlatforms()
