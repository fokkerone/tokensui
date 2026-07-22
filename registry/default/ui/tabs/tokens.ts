/**
 * Tabs Component Tokens — Tier 3
 */

export const TABS_VARS = {
  px: {
    xs: "--tabs-px-xs",
    sm: "--tabs-px-sm",
    md: "--tabs-px-md",
    lg: "--tabs-px-lg",
  },
  py: {
    xs: "--tabs-py-xs",
    sm: "--tabs-py-sm",
    md: "--tabs-py-md",
    lg: "--tabs-py-lg",
  },
  gap: {
    xs: "--tabs-gap-xs",
    sm: "--tabs-gap-sm",
    md: "--tabs-gap-md",
    lg: "--tabs-gap-lg",
  },

  iconSize: {
    xs: "--tabs-icon-size-xs",
    sm: "--tabs-icon-size-sm",
    md: "--tabs-icon-size-md",
    lg: "--tabs-icon-size-lg",
  },
  listP: {
    xs: "--tabs-list-p-xs",
    sm: "--tabs-list-p-sm",
    md: "--tabs-list-p-md",
    lg: "--tabs-list-p-lg",
  },
  radius: "--tabs-radius",
} as const;

export const tabsTriggerSizes = {
  xs: {
    px: "px-(--tabs-px-xs)",
    py: "py-(--tabs-py-xs)",
    gap: "gap-(--tabs-gap-xs)",
    text: `text-(length:--tabs-text-xs)`,
    icon: "[&_svg]:size-(--tabs-icon-size-xs)",
  },
  sm: {
    px: "px-(--tabs-px-sm)",
    py: "py-(--tabs-py-sm)",
    gap: "gap-(--tabs-gap-sm)",
    text: `text-(length:--tabs-text-sm)`,
    icon: "[&_svg]:size-(--tabs-icon-size-sm)",
  },
  md: {
    px: "px-(--tabs-px-md)",
    py: "py-(--tabs-py-md)",
    gap: "gap-(--tabs-gap-md)",
    text: `text-(length:--tabs-text-md)`,
    icon: "[&_svg]:size-(--tabs-icon-size-md)",
  },
  lg: {
    px: "px-(--tabs-px-lg)",
    py: "py-(--tabs-py-lg)",
    gap: "gap-(--tabs-gap-lg)",
    text: `text-(length:--tabs-text-lg)`,
    icon: "[&_svg]:size-(--tabs-icon-size-lg)",
  },
} satisfies Record<string, Record<string, string>>;

export const tabsListVariants = {
  xs: {
    px: "px-(--tabs-px-xs)",
    py: "py-(--tabs-py-xs)",
    gap: "gap-(--tabs-gap-xs)",
    text: `text-(length:--tabs-text-xs)`,
    icon: "[&_svg]:size-(--tabs-icon-size-xs)",
  },
  sm: {
    px: "px-(--tabs-px-sm)",
    py: "py-(--tabs-py-sm)",
    gap: "gap-(--tabs-gap-sm)",
    text: `text-(length:--tabs-text-sm)`,
    icon: "[&_svg]:size-(--tabs-icon-size-sm)",
  },
  md: {
    px: "px-(--tabs-px-md)",
    py: "py-(--tabs-py-md)",
    gap: "gap-(--tabs-gap-md)",
    text: `text-(length:--tabs-text-md)`,
    icon: "[&_svg]:size-(--tabs-icon-size-md)",
  },
  lg: {
    px: "px-(--tabs-px-lg)",
    py: "py-(--tabs-py-lg)",
    gap: "gap-(--tabs-gap-lg)",
    text: `text-(length:--tabs-text-lg)`,
    icon: "[&_svg]:size-(--tabs-icon-size-lg)",
  },
} satisfies Record<string, Record<string, string>>;
