import { cva } from "class-variance-authority";

const checkboxVariants = cva(
  `
    group/checkbox peer bg-background shrink-0 rounded-sm border border-input ring-offset-background focus-visible:outline-none 
    focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 
    aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
    in-data-[invalid=true]:border-destructive/60  
    dark:[[data-invalid=true]_&]:ring-destructive/20,
    flex items-center justify-center 
    in-data-[invalid=true]:ring-destructive/10
    dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20

    data-[state=checked]:bg-primary data-checked:bg-primary
    data-[state=checked]:border-primary data-checked:border-primary
    data-[state=checked]:text-primary-foreground data-checked:text-primary-foreground
    data-[state=indeterminate]:bg-primary data-indeterminate:bg-primary
    data-[state=indeterminate]:border-primary data-indeterminate:border-primary
    data-[state=indeterminate]:text-primary-foreground data-indeterminate:text-primary-foreground

    `,
  {
    variants: {
      size: {
        sm: "size-4.5 [&_svg]:size-3",
        md: "size-5 [&_svg]:size-3.5",
        lg: "size-5.5 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export { checkboxVariants };

// Define the variants for the Checkbox using cva.
// const checkboxVariants = cva(
//   `
//
//     focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50
//     aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
//
//     data-checked:bg-primary
//     data-checked:border-primary
//     data-checked:text-primary-foreground
//     data-indeterminate:bg-primary
//     data-indeterminate:border-primary
//     data-indeterminate:text-primary-foreground
//   `,
//   {
//     variants: {
//       size: {
//         sm: "size-4.5 [&_svg]:size-3",
//         md: "size-5 [&_svg]:size-3.5",
//         lg: "size-5.5 [&_svg]:size-4",
//       },
//     },
//     defaultVariants: {
//       size: "md",
//     },
//   },
// );
