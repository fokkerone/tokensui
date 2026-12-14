import * as React from 'react';
import { cn } from '@/registry/default/lib/utils';
import { NumberField as NumberFieldPrimitive } from '@base-ui/react';
import { cva, VariantProps } from 'class-variance-authority';
import { MinusIcon, MoveHorizontalIcon, PlusIcon } from 'lucide-react';
import styles from './tokens.module.css';
import local from './number-field.module.css';

type NumberFieldContextType = {
  id: string;
};

const NumberFieldContext = React.createContext<NumberFieldContextType | null>(null);

const inputVariants = cva(
  [
    `flex items-center justify-center transition-colors select-none disabled:opacity-50 disabled:pointer-events-none w-20 text-center ${local.input}`,
    `focus-visible:outline-none ${local.input2}`,
    `${styles.root} ${local.input3}`,
  ],
  {
    variants: {
      size: {
        lg: `leading-6 ${local.inputSizeLg}`,
        md: `leading-5 ${local.inputSizeMd}`,
        sm: `leading-5 ${local.inputSizeSm}`,
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

const buttonVariants = cva(
  [
    `cursor-pointer focus-visible:outline-hidden inline-flex items-center justify-center ${local.button}`,
    `focus-visible:outline-none ${local.button2}`,
    local.button3,
    `whitespace-nowrap text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0 ${styles.root} ${local.button4}`,
  ],
  {
    variants: {
      size: {
        lg: local.buttonSizeLg,
        md: local.buttonSizeMd,
        sm: local.buttonSizeSm,
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

const useNumberField = () => {
  const context = React.useContext(NumberFieldContext);

  if (!context) {
    throw new Error('useNumberField must be used within a NumberField');
  }

  return context;
};

function NumberField({
  id,
  className,
  children,
  size = 'md',
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Root> & VariantProps<typeof inputVariants>) {
  let fieldId = React.useId();

  if (id) {
    fieldId = id;
  }

  return (
    <NumberFieldContext.Provider value={{ id: fieldId }}>
      <NumberFieldPrimitive.Root
        id={fieldId}
        className={cn(`flex flex-col items-start ${local.numberField}`, styles.root, className)}
        data-slot="number-field"
        {...props}
      >
        {children}
        <NumberFieldPrimitive.Group className={`flex transition-shadow ${styles.root} ${local.group}`}>
          <NumberFieldPrimitive.Decrement
            className={cn(buttonVariants({ size }), `border-e-0 ${local.decrement}`)}
            data-slot="number-field-decrement"
          >
            <MinusIcon />
          </NumberFieldPrimitive.Decrement>
          <NumberFieldPrimitive.Input className={inputVariants({ size })} data-slot="number-field-input" />
          <NumberFieldPrimitive.Increment
            className={cn(buttonVariants({ size }), `border-s-0 ${local.increment}`)}
            data-slot="number-field-increment"
          >
            <PlusIcon />
          </NumberFieldPrimitive.Increment>
        </NumberFieldPrimitive.Group>
      </NumberFieldPrimitive.Root>
    </NumberFieldContext.Provider>
  );
}

function NumberFieldScrubArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.ScrubArea>) {
  const { id: fieldId } = useNumberField();

  return (
    <NumberFieldPrimitive.ScrubArea
      className={cn('cursor-ew-resize', className)}
      data-slot="number-field-scrub-area"
      {...props}
    >
      <label
        htmlFor={fieldId}
        className={`cursor-ew-resize text-sm font-medium ${styles.root} ${local.label}`}
        data-slot="number-field-label"
      >
        {children}
      </label>
      <NumberFieldPrimitive.ScrubAreaCursor
        className="drop-shadow-sm filter"
        data-slot="number-field-scrub-area-cursor"
      >
        <MoveHorizontalIcon className="size-4.5" />
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  );
}

export { NumberField, NumberFieldScrubArea };
