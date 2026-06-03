import { cva } from "class-variance-authority";
import styles from "./avatar.module.css";
import { tokens } from '@/lib/utils'
import { avatarSizes } from './tokens'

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
      xs: tokens(avatarSizes, 'xs'),
      sm: tokens(avatarSizes, 'sm'),
      md: tokens(avatarSizes, 'md'),
      lg: tokens(avatarSizes, 'lg'),
      xl: tokens(avatarSizes, 'xl'),
    },
  },
  compoundVariants: [],
  defaultVariants: {
    appearance: "default",
    size: "md",
  },
});

const AvatarImageVariants = cva(
  `aspect-square h-full w-full object-cover rounded-full`,
  {
    variants: {
      shape: {
        circle: "rounded-full",
        square: "rounded-none",
        rounded: "rounded-md",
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
        circle: "rounded-full",
        square: "rounded-none",
        rounded: "rounded-md",
      },
      size: {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-md",
        lg: "text-lg",
        xl: "text-lg",
      },
    },
    compoundVariants: [],
    defaultVariants: {
      shape: "circle",
      size: "xs",
    },
  },
);

const AvatarBadgeVariants = cva(`absolute flex items-center justify-center`, {
  variants: {
    size: {
      xs: "size-5",
      sm: "size-5",
      md: "size-3",
      lg: "auto",
      xl: "size-5",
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

const AvatarStatusVariants = cva(`rounded-full ring-background`, {
  variants: {
    size: {
      sm: "size-1.5",
      md: "size-2",
      lg: "size-2.5",
      xl: "size-3.5",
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
