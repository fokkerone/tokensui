import { cva } from "class-variance-authority";

export const commandVariants = cva(
  `bg-popover text-popover-foreground 
  border border-border shadow-md rounded-md 
  focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 
  dark:focus:ring-ring/40 dark:bg-popover-dark dark:text-popover-foreground-dark`,
  {
    variants: {
      size: {
        sm: "w-64",
        md: "w-80",
        lg: "w-96",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const commandItemVariants = cva(
  `relative flex text-foreground cursor-default gap-2 
  select-none items-center rounded-sm px-2 py-1.5 text-sm outline-hidden 
  data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent 
  data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0
[&_svg:not([role=img]):not([class*=text-])]:opacity-60'`,
);

const commandGroupVariants = cva(
  `overflow-hidden p-1.5 text-foreground
  **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 
  **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium 
  **:[[cmdk-group-heading]]:text-muted-foreground`,
);

const commandSeparatorVariants = cva(`-mx-1.5 h-px bg-border`);
const commandShortcutVariants = cva(
  `ms-auto text-xs tracking-widest text-muted-foreground`,
);
export {
  commandItemVariants,
  commandGroupVariants,
  commandSeparatorVariants,
  commandShortcutVariants,
};
