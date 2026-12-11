/**
 * Autocomplete Component Tokens — Tier 3
 *
 * CSS variable names compiled from tokens/components/autocomplete.json.
 * Tailwind v4 CSS variable shorthand: utility-(--var) → property: var(--var)
 */

export const AUTOCOMPLETE_VARS = {
  inputHeight:    { sm: '--autocomplete-input-height-sm', md: '--autocomplete-input-height-md', lg: '--autocomplete-input-height-lg' },
  inputPx:        { sm: '--autocomplete-input-px-sm',     md: '--autocomplete-input-px-md',     lg: '--autocomplete-input-px-lg' },
  inputText:      { sm: '--autocomplete-input-text-sm',   md: '--autocomplete-input-text-md',   lg: '--autocomplete-input-text-lg' },
  radius:         '--autocomplete-radius',
  popupPy:        '--autocomplete-popup-py',
  popupMaxHeight: '--autocomplete-popup-max-height',
  listGap:        '--autocomplete-list-gap',
  itemPx:         '--autocomplete-item-px',
  itemPy:         '--autocomplete-item-py',
  itemGap:        '--autocomplete-item-gap',
  sectionPx:      '--autocomplete-section-px',
  sectionPy:      '--autocomplete-section-py',
} as const
