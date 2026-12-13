import { cva } from "class-variance-authority";
import tokenStyles from "./tokens.module.css";

const inputGroupAddonVariants = cva(
  `text-(--c-input-group-addon-fg) h-auto gap-(--c-input-group-addon-gap) py-(--c-input-group-addon-py) text-(length:--c-input-group-addon-text) leading-(--c-input-group-addon-leading) font-(--c-input-group-addon-weight) group-data-[disabled=true]/input-group:opacity-(--c-input-group-addon-opacity-disabled) [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-(--c-input-group-addon-icon-size) flex cursor-text items-center justify-center select-none ${tokenStyles.root}`,
  {
    variants: {
      align: {
        "inline-start":
          "pl-(--c-input-group-addon-px) has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem] order-first",
        "inline-end":
          "pr-(--c-input-group-addon-px) has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem] order-last",
        "block-start":
          "px-(--c-input-group-addon-block-px) pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2 order-first w-full justify-start",
        "block-end":
          "px-(--c-input-group-addon-block-px) pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2 order-last w-full justify-start",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

const inputGroupButtonVariants = cva(
  "shadow-none flex items-center",
  {
    variants: {
      size: {
        // Sizes come from the button; values inside an input group are context tokens (input-group.json)
        xs: "",
        sm: "",
        "icon-xs": "",
        "icon-sm": "",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
);

export { inputGroupAddonVariants, inputGroupButtonVariants };
