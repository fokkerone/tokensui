/**
 * Style Dictionary v5 config for toui.dev
 *
 * DTCG-compliant tokens in tokens/*.json are transformed into
 * CSS that mirrors the custom property blocks in styles/globals.css.
 *
 * Output: tokens/output/tokens.css
 *   - :root { }          — light semantic tokens
 *   - .dark { }          — dark mode overrides (from $extensions.mode.dark)
 *   - @theme inline { }  — Tailwind v4 theme mappings + radius variants + spacing
 *   - @theme { }         — semantic component sizes + container tokens
 */

import StyleDictionary from 'style-dictionary';

// ─── Transform: pass all values through as raw CSS strings ─────────────────
// Needed because oklch(), calc(), and var() references can't be processed
// by Style Dictionary's built-in color/size transforms.
StyleDictionary.registerTransform({
  name: 'value/passthrough',
  type: 'value',
  filter: () => true,
  transform: (token) => token.$value ?? token.value,
});

StyleDictionary.registerTransformGroup({
  name: 'css/semantic',
  transforms: ['name/kebab', 'value/passthrough'],
});

// ─── Helpers ────────────────────────────────────────────────────────────────

/**
 * Determine which CSS block(s) a token belongs to based on its path and type.
 * Returns one of: 'color' | 'root' | 'theme-inline' | 'theme' | 'both'
 *
 * 'color'       → :root (light) + .dark (dark value) + @theme inline (--color-X mapping)
 * 'root'        → :root only
 * 'theme-inline'→ @theme inline only
 * 'theme'       → @theme only
 * 'both'        → :root + @theme
 */
function getBlock(token) {
  const path = token.path; // e.g. ['background'] or ['size', 'xl']
  const type = token.$type ?? token.type;

  if (type === 'color') return 'color';

  // spacing.s-* → @theme inline
  if (path[0] === 'spacing') return 'theme-inline';

  // size.xl / size.lg / size.md → :root
  if (path[0] === 'size') return 'root';

  // --radius (base) → :root
  if (path[0] === 'radius' && path.length === 1) return 'root';

  // --radius-sm / radius-md / … → @theme inline
  if (path.length === 1 && path[0].startsWith('radius-')) return 'theme-inline';

  // font.sans → @theme inline  (--font-sans)
  if (path[0] === 'font') return 'theme-inline';

  // semantic.size.* / semantic.padding.* → @theme
  if (path[0] === 'semantic') return 'theme';

  // container.8xl / container.9xl → :root + @theme
  if (path[0] === 'container') return 'both';

  return 'root';
}

// ─── Format: generates the four CSS blocks ──────────────────────────────────

StyleDictionary.registerFormat({
  name: 'css/semantic-tokens',
  format: ({ dictionary }) => {
    const rootVars = [];
    const darkVars = [];
    const themeInlineVars = [];
    const themeVars = [];
    const colorNames = []; // tracks color token names for auto --color-X mappings

    for (const token of dictionary.allTokens) {
      const cssName = `--${token.name}`;
      // SD v5 keeps DTCG tokens in $value; non-DTCG tokens use value
      const value = token.$value ?? token.value;
      const darkValue = token.original?.$extensions?.mode?.dark;
      const block = getBlock(token);

      switch (block) {
        case 'color':
          rootVars.push(`  ${cssName}: ${value};`);
          if (darkValue) darkVars.push(`  ${cssName}: ${darkValue};`);
          colorNames.push(token.name);
          break;

        case 'root':
          rootVars.push(`  ${cssName}: ${value};`);
          break;

        case 'theme-inline':
          themeInlineVars.push(`  ${cssName}: ${value};`);
          break;

        case 'theme':
          themeVars.push(`  ${cssName}: ${value};`);
          break;

        case 'both':
          rootVars.push(`  ${cssName}: ${value};`);
          themeVars.push(`  ${cssName}: ${value};`);
          break;
      }
    }

    // Auto-generate --color-X: var(--X) for every color token
    // (these power Tailwind's color utilities like bg-background, text-foreground, …)
    const colorMappings = colorNames.map(
      (name) => `  --color-${name}: var(--${name});`,
    );

    return [
      ':root {',
      ...rootVars,
      '}',
      '',
      '.dark {',
      ...darkVars,
      '}',
      '',
      '@theme inline {',
      "  --font-sans: 'Inter Variable', sans-serif;",
      ...colorMappings,
      ...themeInlineVars,
      '}',
      '',
      '@theme {',
      ...themeVars,
      '}',
      '',
    ].join('\n');
  },
});

// ─── Style Dictionary instance ───────────────────────────────────────────────

const sd = new StyleDictionary({
  source: ['tokens/*.json'],
  platforms: {
    css: {
      transformGroup: 'css/semantic',
      buildPath: 'tokens/output/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/semantic-tokens',
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();
