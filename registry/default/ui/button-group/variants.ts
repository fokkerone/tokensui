import { cva } from "class-variance-authority";
import local from "./button-group.module.css";

export const buttonGroupVariants = cva(
  "inline-flex items-stretch",
  {
    variants: {
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col",
      },
      attached: {
        true: "",
        false: local.buttonGroupAttachedFalse,
      },
    },
    defaultVariants: {
      orientation: "horizontal",
      attached: true,
    },
  },
);
