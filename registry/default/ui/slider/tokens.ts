/**
 * Slider Component Tokens — Tier 3
 */

export const SLIDER_VARS = {
  trackHeight: '--slider-track-height',
  trackWidth:  '--slider-track-width',
  thumbSize:   '--slider-thumb-size',
  thumbBorder: '--slider-thumb-border',
} as const

// ── Class constants (no CVA for slider) ──────────────────────────────────────

export const sliderClasses = {
  root:  'relative flex w-full touch-none select-none items-center data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
  track: 'relative overflow-hidden rounded-full bg-accent data-[orientation=horizontal]:h-(--slider-track-height) data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--slider-track-width)',
  thumb: 'border-primary bg-background ring-ring/20 block size-(--slider-thumb-size) shrink-0 rounded-full border-[--slider-thumb-border] border shadow-sm transition-[color,box-shadow] outline-none hover:ring-4 data-[focused]:ring-4 data-[touched]:ring-4 data-[dragging]:ring-4 disabled:pointer-events-none disabled:opacity-50',
} as const
