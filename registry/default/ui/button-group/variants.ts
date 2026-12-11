import { cva } from "class-variance-authority";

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
        false: "gap-(--c-button-group-gap)",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
      attached: true,
    },
  },
);
