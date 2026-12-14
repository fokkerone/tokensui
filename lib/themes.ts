/**
 * Theme registry — each theme bundles color + shape + spacing personality.
 *
 * Each entry maps to a `[data-theme="X"]` CSS block in
 * tokens/output/themes/<name>.css which overrides:
 *   • --primary / --ring / sidebar colors
 *   • --radius (cascades into all --radius-* and --components-radius-*)
 *   • --components-height-* / --components-px-* / --components-gap-*
 *
 * Dark mode is handled separately by next-themes via the `.dark` class.
 *
 * To add a new theme:
 *  1. Add an entry here
 *  2. Create tokens/output/themes/<name>.css
 *  3. Import the CSS file in styles/globals.css
 */

export interface ColorTheme {
  /** Key used as the data-theme attribute value */
  name: string
  /** Display label */
  label: string
  /** One-liner personality description */
  description: string
  /** Preview swatch — primary color in light mode */
  primary: string
  /** Preview swatch — primary color in dark mode */
  primaryDark: string
}

export const COLOR_THEMES: ColorTheme[] = [
  {
    name: 'default',
    label: 'Default',
    description: 'Balanced · neutral zinc',
    primary: 'oklch(0.205 0 0)',
    primaryDark: 'oklch(0.985 0 0)',
  },
  {
    name: 'rose',
    label: 'Rose',
    description: 'Soft · friendly · rounded',
    primary: 'oklch(0.645 0.246 16.439)',
    primaryDark: 'oklch(0.708 0.265 16.439)',
  },
  {
    name: 'blue',
    label: 'Blue',
    description: 'Sharp · minimal · precise',
    primary: 'oklch(0.546 0.245 262.881)',
    primaryDark: 'oklch(0.623 0.214 259.815)',
  },
  {
    name: 'green',
    label: 'Green',
    description: 'Spacious · open · natural',
    primary: 'oklch(0.627 0.194 149.214)',
    primaryDark: 'oklch(0.723 0.219 149.579)',
  },
  {
    name: 'orange',
    label: 'Orange',
    description: 'Playful · pill · energetic',
    primary: 'oklch(0.769 0.188 70.08)',
    primaryDark: 'oklch(0.828 0.189 84.429)',
  },
  {
    name: 'custom',
    label: 'Custom',
    description: 'Your theme from the Themeroller',
    primary: 'var(--primary)',
    primaryDark: 'var(--primary)',
  },
]

export const DEFAULT_COLOR_THEME = 'default'
export const COLOR_THEME_STORAGE_KEY = 'color-theme'

