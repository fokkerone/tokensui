/**
 * Item Component Tokens — Tier 3
 *
 * Item is a low-level list/menu-item building block. Only the shell spacing
 * (padding, gap) and corner radius are themeable; sub-part sizing (media, icon)
 * stays intrinsic to preserve the primitive's compact defaults.
 */

export const ITEM_VARS = {
  radius: '--item-radius',
  px: { default: '--c-item-px-default', xs: '--item-px-xs' },
  py: { default: '--c-item-py-default', xs: '--item-py-xs' },
  gap: { default: '--item-gap-default', xs: '--item-gap-xs' },
} as const
