import { cva } from "class-variance-authority";
import tokenStyles from "./tokens.module.css";
import local from "./input-group.module.css";

const inputGroupAddonVariants = cva(
  `h-auto [&>kbd]:rounded-[calc(var(--radius)-5px)] flex cursor-text items-center justify-center select-none ${tokenStyles.root} ${local.addon}`,
  {
    variants: {
      align: {
        "inline-start":
          `has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem] order-first ${local.addonAlignInlineStart}`,
        "inline-end":
          `has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem] order-last ${local.addonAlignInlineEnd}`,
        "block-start":
          `pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2 order-first w-full justify-start ${local.addonAlignBlockStart}`,
        "block-end":
          `pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2 order-last w-full justify-start ${local.addonAlignBlockEnd}`,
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
