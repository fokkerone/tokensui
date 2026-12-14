import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./avatar.module.css";

const AvatarRootVariants = cva(`relative flex shrink-0 ${styles.root}`, {
  variants: {
    appearance: {
      default: "",
      light: "",
      outline: "",
      ghost: local.rootAppearanceGhost,
    },
    disabled: {
      true: "opacity-50 pointer-events-none",
    },
    size: {
      xs: local.rootSizeXs,
      sm: local.rootSizeSm,
      md: local.rootSizeMd,
      lg: local.rootSizeLg,
      xl: local.rootSizeXl,
    },
  },
  compoundVariants: [],
  defaultVariants: {
    appearance: "default",
    size: "md",
  },
});

const AvatarImageVariants = cva(
  `aspect-square h-full w-full object-cover ${local.image2}`,
  {
    variants: {
      shape: {
        circle: local.imageShapeCircle,
        square: local.imageShapeSquare,
        rounded: local.imageShapeRounded,
      },
    },
    compoundVariants: [{ shape: "circle", className: "" }],
    defaultVariants: {
      shape: "circle",
    },
  },
);

const AvatarFallbackVariants = cva(
  `flex h-full w-full items-center justify-center border ${styles.root} ${local.fallback}`,
  {
    variants: {
      shape: {
        circle: local.fallbackShapeCircle,
        square: local.fallbackShapeSquare,
        rounded: local.fallbackShapeRounded,
      },
      size: {
        xs: local.fallbackSizeXs,
        sm: local.fallbackSizeSm,
        md: local.fallbackSizeMd,
        lg: local.fallbackSizeLg,
        xl: local.fallbackSizeXl,
      },
    },
    compoundVariants: [],
    defaultVariants: {
      shape: "circle",
      size: "xs",
    },
  },
);

/* positioned by Float (placement prop in base.tsx); size and shape only */
const AvatarBadgeVariants = cva(`flex items-center justify-center ${styles.root}`, {
  variants: {
    size: {
      xs: local.badgeSizeXs,
      sm: local.badgeSizeSm,
      md: local.badgeSizeMd,
      lg: local.badgeSizeLg,
      xl: local.badgeSizeXl,
    },

    shape: {
      circle: "",
      square: "",
      rounded: "",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

const AvatarStatusVariants = cva(`rounded-full ${styles.root} ${local.status}`, {
  variants: {
    size: {
      sm: local.statusSizeSm,
      md: local.statusSizeMd,
      lg: local.statusSizeLg,
      xl: local.statusSizeXl,
    },
    variant: {
      online: local.statusOnline,
      offline: local.statusOffline,
      busy: local.statusBusy,
      away: local.statusAway,
    },
  },
  defaultVariants: {
    size: "md",
    variant: "offline",
  },
});

export {
  AvatarRootVariants,
  AvatarBadgeVariants,
  AvatarImageVariants,
  AvatarFallbackVariants,
  AvatarStatusVariants,
};
