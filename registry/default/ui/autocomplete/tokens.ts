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

/**
 * Per-size input class fragments — consumed via `tokens(autocompleteInputSizes, size)`.
 * The `clear` fragment offsets the clear button to stay inset with the input padding.
 */
export const autocompleteInputSizes = {
  sm: {
    height: 'h-(--autocomplete-input-height-sm)',
    px:     'px-(--autocomplete-input-px-sm)',
    text:   'text-(length:--autocomplete-input-text-sm)',
    radius: 'rounded-(--autocomplete-radius)',
    clear:  '[&~[data-slot=autocomplete-clear]]:end-1.75',
  },
  md: {
    height: 'h-(--autocomplete-input-height-md)',
    px:     'px-(--autocomplete-input-px-md)',
    text:   'text-(length:--autocomplete-input-text-md)',
    radius: 'rounded-(--autocomplete-radius)',
    clear:  '[&~[data-slot=autocomplete-clear]]:end-2',
  },
  lg: {
    height: 'h-(--autocomplete-input-height-lg)',
    px:     'px-(--autocomplete-input-px-lg)',
    text:   'text-(length:--autocomplete-input-text-lg)',
    radius: 'rounded-(--autocomplete-radius)',
    clear:  '[&~[data-slot=autocomplete-clear]]:end-2.5',
  },
} satisfies Record<string, Record<string, string>>
