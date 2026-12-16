import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./alert.module.css";

const alertVariants = cva(
  `group/alert relative grid w-full items-start gap-y-0.5 text-start grid-cols-[minmax(0,1fr)] has-[>svg,>[data-slot=alert-icon]]:grid-cols-[auto_minmax(0,1fr)] has-[>[data-slot=alert-close],>[data-slot=alert-toolbar]]:grid-cols-[minmax(0,1fr)_auto] has-[>svg,>[data-slot=alert-icon]]:has-[>[data-slot=alert-close],>[data-slot=alert-toolbar]]:grid-cols-[auto_minmax(0,1fr)_auto] has-[>[data-slot=alert-action]]:pe-18 group-[.toaster]:w-(--width) ${styles.root}`,
  {
    variants: {
      variant: {
        secondary: "",
        primary: "",
        destructive: "",
        success: "",
        info: "",
        mono: "",
        warning: "",
      },
      icon: {
        primary: "",
        destructive: "",
        success: "",
        info: "",
        warning: "",
      },
      appearance: {
        solid: "",
        outline: "",
        light: "",
        stroke: local.alertAppearanceStroke,
      },
      size: {
        lg: `leading-6 *:data-slot=alert-icon:mt-0.5 [&_[data-slot=alert-close]]:mt-1 ${local.alertSizeLg}`,
        md: `leading-5 *:data-slot=alert-icon:mt-0 [&_[data-slot=alert-close]]:mt-0.5 ${local.alertSizeMd}`,
        sm: `leading-4 *:data-alert-icon:mt-0.5 [&_[data-slot=alert-close]]:mt-0.25 ${local.alertSizeSm}`,
      },
    },
    compoundVariants: [
      /* Solid */
      {
        variant: "secondary",
        appearance: "solid",
        className: local.alertCompound,
      },
      {
        variant: "primary",
        appearance: "solid",
        className: local.alertCompound2,
      },
      {
        variant: "destructive",
        appearance: "solid",
        className: local.alertCompound3,
      },
      {
        variant: "success",
        appearance: "solid",
        className:
          local.alertCompound4,
      },
      {
        variant: "info",
        appearance: "solid",
        className:
          local.alertCompound5,
      },
      {
        variant: "warning",
        appearance: "solid",
        className:
          local.alertCompound6,
      },
      {
        variant: "mono",
        appearance: "solid",
        className:
          `*:data-slot-[alert=close]:text-white ${local.alertCompound7}`,
      },

      /* Outline */
      {
        variant: "secondary",
        appearance: "outline",
        className:
          local.alertCompound8,
      },
      {
        variant: "primary",
        appearance: "outline",
        className:
          local.alertCompound9,
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          local.alertCompound10,
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          local.alertCompound11,
      },
      {
        variant: "info",
        appearance: "outline",
        className:
          local.alertCompound12,
      },
      {
        variant: "warning",
        appearance: "outline",
        className:
          local.alertCompound13,
      },
      {
        variant: "mono",
        appearance: "outline",
        className:
          local.alertCompound14,
      },

      /* Light */
      {
        variant: "secondary",
        appearance: "light",
        className: local.alertCompound15,
      },
      {
        variant: "primary",
        appearance: "light",
        className:
          local.alertCompound16,
      },
      {
        variant: "destructive",
        appearance: "light",
        className:
          local.alertCompound17,
      },
      {
        variant: "success",
        appearance: "light",
        className:
          local.alertCompound18,
      },
      {
        variant: "info",
        appearance: "light",
        className:
          local.alertCompound19,
      },
      {
        variant: "warning",
        appearance: "light",
        className:
          local.alertCompound20,
      },

      /* Mono */
      {
        variant: "mono",
        icon: "primary",
        className: local.alertCompound21,
      },
      {
        variant: "mono",
        icon: "warning",
        className:
          local.alertCompound22,
      },
      {
        variant: "mono",
        icon: "success",
        className:
          local.alertCompound23,
      },
      {
        variant: "mono",
        icon: "destructive",
        className: local.alertCompound24,
      },
      {
        variant: "mono",
        icon: "info",
        className:
          local.alertCompound25,
      },
    ],
    defaultVariants: {
      variant: "secondary",
      appearance: "solid",
      size: "md",
    },
  },
);

export { alertVariants };
