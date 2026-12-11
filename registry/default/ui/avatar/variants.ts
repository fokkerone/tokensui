import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

const AvatarRootVariants = cva(`relative flex shrink-0 ${styles.root}`, {
  variants: {
    appearance: {
      default: "",
      light: "",
      outline: "",
      ghost: "border-transparent bg-transparent",
    },
    disabled: {
      true: "opacity-50 pointer-events-none",
    },
    size: {
      xs: "size-(--c-avatar-size-xs)",
      sm: "size-(--c-avatar-size-sm)",
      md: "size-(--c-avatar-size-md)",
      lg: "size-(--c-avatar-size-lg)",
      xl: "size-(--c-avatar-size-xl)",
    },
  },
  compoundVariants: [],
  defaultVariants: {
    appearance: "default",
    size: "md",
  },
});

const AvatarImageVariants = cva(
  `aspect-square h-full w-full object-cover rounded-(--c-avatar-radius-circle)`,
  {
    variants: {
      shape: {
        circle: "rounded-(--c-avatar-radius-circle)",
        square: "rounded-(--c-avatar-radius-square)",
        rounded: "rounded-(--c-avatar-radius-rounded)",
      },
    },
    compoundVariants: [{ shape: "circle", className: "" }],
    defaultVariants: {
      shape: "circle",
    },
  },
);

const AvatarFallbackVariants = cva(
  `flex h-full w-full items-center justify-center 
  border border-border 
  bg-accent text-accent-foreground`,
  {
    variants: {
      shape: {
        circle: "rounded-(--c-avatar-radius-circle)",
        square: "rounded-(--c-avatar-radius-square)",
        rounded: "rounded-(--c-avatar-radius-rounded)",
      },
      size: {
        xs: "text-(length:--c-avatar-text-xs)",
        sm: "text-(length:--c-avatar-text-sm)",
        md: "text-(length:--c-avatar-text-md)",
        lg: "text-(length:--c-avatar-text-lg)",
        xl: "text-(length:--c-avatar-text-xl)",
      },
    },
    compoundVariants: [],
    defaultVariants: {
      shape: "circle",
      size: "xs",
    },
  },
);

const AvatarBadgeVariants = cva(`absolute flex items-center justify-center ${styles.root}`, {
  variants: {
    size: {
      xs: "size-(--c-avatar-badge-size-xs)",
      sm: "size-(--c-avatar-badge-size-sm)",
      md: "size-(--c-avatar-badge-size-md)",
      lg: "size-(--c-avatar-badge-size-lg)",
      xl: "size-(--c-avatar-badge-size-xl)",
    },

    shape: {
      circle: "",
      square: "",
      rounded: "",
    },

    position: {
      bottomRight: "-bottom-0.5 -right-0.5",
      bottomLeft: "bottom-0 left-0 ",
      topRight: "top-0 right-1 ",
      topLeft: "top-0 left-0 ",
    },
  },
  compoundVariants: [
    {
      shape: "circle",
      position: "bottomRight",
      className: "-right-1 bottom-1",
    },
  ],
  defaultVariants: {
    size: "md",
    position: "bottomRight",
  },
});

const AvatarStatusVariants = cva(`rounded-full ring-background ${styles.root}`, {
  variants: {
    size: {
      sm: "size-(--c-avatar-status-size-sm)",
      md: "size-(--c-avatar-status-size-md)",
      lg: "size-(--c-avatar-status-size-lg)",
      xl: "size-(--c-avatar-status-size-xl)",
    },
    variant: {
      online: "bg-green-500 ring-2",
      offline: "bg-gray-400 ring-2",
      busy: "bg-red-500 ring-2",
      unkown: "bg-gray-200 ring-2",
      away: "bg-yellow-500 ring-2",
    },
  },
  compoundVariants: [],
  defaultVariants: {
    size: "md",
    variant: "unkown",
  },
});

export {
  AvatarRootVariants,
  AvatarBadgeVariants,
  AvatarImageVariants,
  AvatarFallbackVariants,
  AvatarStatusVariants,
};
