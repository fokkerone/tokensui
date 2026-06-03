/**
 * Alert Component Tokens — Tier 3
 */

export const ALERT_VARS = {
  px:       { sm: '--alert-px-sm',       md: '--alert-px-md',       lg: '--alert-px-lg' },
  py:       { sm: '--alert-py-sm',       md: '--alert-py-md',       lg: '--alert-py-lg' },
  gap:      { sm: '--alert-gap-sm',      md: '--alert-gap-md',      lg: '--alert-gap-lg' },
  text:     { sm: '--alert-text-sm',     md: '--alert-text-md',     lg: '--alert-text-lg' },
  iconSize: { sm: '--alert-icon-size-sm',md: '--alert-icon-size-md',lg: '--alert-icon-size-lg' },
  radius:   { sm: '--alert-radius-sm',   md: '--alert-radius-md',   lg: '--alert-radius-lg' },
  bg:     '--alert-bg',
  text_col: '--alert-text',
  border:   '--alert-border',
} as const

export const alertSizes = {
  sm: {
    px:       'px-(--alert-px-sm)',
    py:       'py-(--alert-py-sm)',
    gap:      'gap-(--alert-gap-sm)',
    text:     'text-(length:--alert-text-sm)',
    iconSize: '[&>[data-slot=alert-icon]>svg]:size-(--alert-icon-size-sm)',
    radius:   'rounded-(--alert-radius-sm)',
  },
  md: {
    px:       'px-(--alert-px-md)',
    py:       'py-(--alert-py-md)',
    gap:      'gap-(--alert-gap-md)',
    text:     'text-(length:--alert-text-md)',
    iconSize: '[&>[data-slot=alert-icon]>svg]:size-(--alert-icon-size-md)',
    radius:   'rounded-(--alert-radius-md)',
  },
  lg: {
    px:       'px-(--alert-px-lg)',
    py:       'py-(--alert-py-lg)',
    gap:      'gap-(--alert-gap-lg)',
    text:     'text-(length:--alert-text-lg)',
    iconSize: '[&>[data-slot=alert-icon]>svg]:size-(--alert-icon-size-lg)',
    radius:   'rounded-(--alert-radius-lg)',
  },
} satisfies Record<string, Record<string, string>>

// ── Colour slot setters ───────────────────────────────────────────────────────

export const alertColors = {
  secondary:   { bg: '[--alert-bg:var(--color-secondary)]',    text: '[--alert-text:var(--color-secondary-foreground)]',    border: '[--alert-border:var(--color-border)]' },
  primary:     { bg: '[--alert-bg:var(--color-primary)]',      text: '[--alert-text:var(--color-primary-foreground)]',      border: '[--alert-border:var(--color-primary)]' },
  destructive: { bg: '[--alert-bg:var(--color-destructive)]',  text: '[--alert-text:var(--color-destructive-foreground)]',  border: '[--alert-border:var(--color-destructive)]' },
  success:     { bg: '[--alert-bg:var(--color-success)]',      text: '[--alert-text:var(--color-success-foreground)]',      border: '[--alert-border:var(--color-success)]' },
  info:        { bg: '[--alert-bg:var(--color-info)]',         text: '[--alert-text:var(--color-info-foreground)]',         border: '[--alert-border:var(--color-info)]' },
  warning:     { bg: '[--alert-bg:var(--color-warning)]',      text: '[--alert-text:var(--color-warning-foreground)]',      border: '[--alert-border:var(--color-warning)]' },
  mono:        { bg: '[--alert-bg:var(--color-foreground)]',   text: '[--alert-text:var(--color-background)]',              border: '[--alert-border:var(--color-foreground)]' },
} satisfies Record<string, Record<string, string>>
