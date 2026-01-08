'use client';

import React from 'react';
import { Accordion as AccordionPrimitive } from '@base-ui/react';
import { type VariantProps } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  accordionContentVariants,
  accordionItemVariants,
  accordionRootVariants,
  accordionTriggerVariants,
} from './variants';

type AccordionContextType = {
  variant?: 'default' | 'outline' | 'solid';
  indicator?: 'arrow' | 'plus' | 'none';
};

const AccordionContext = React.createContext<AccordionContextType>({
  variant: 'default',
  indicator: 'arrow',
});

type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionRootVariants> & {
    indicator?: 'arrow' | 'plus';
    variant?: AccordionContextType;
  };
function Accordion({ children, variant, indicator, className, ...props }: AccordionProps) {
  return (
    <AccordionContext.Provider value={{ variant: variant || 'default', indicator }}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        keepMounted
        {...props}
        className={cn(accordionRootVariants({ variant }), className)}
      >
        {children}
      </AccordionPrimitive.Root>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends React.ComponentProps<typeof AccordionPrimitive.Item>, VariantProps<typeof accordionItemVariants> {}
function AccordionItem({ className, variant, ...props }: AccordionItemProps) {
  const { variant: contextVariant } = React.useContext(AccordionContext);
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(accordionItemVariants({ variant: contextVariant }), className)}
      {...props}
    />
  );
}

export interface AccordionTriggerProps
  extends React.ComponentProps<typeof AccordionPrimitive.Trigger>, VariantProps<typeof accordionTriggerVariants> {}

function AccordionTrigger({ className, variant, indicator, children, ...props }: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(accordionTriggerVariants({ variant, indicator }), className)}
        {...props}
      >
        {children}
        <ChevronDown className="size-4 shrink-0 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionPanel({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(accordionContentVariants({}), className)}
      {...props}
    >
      <div className={cn('pt-0 pb-4', className)}>{children}</div>
    </AccordionPrimitive.Panel>
  );
}

// Alias for compatibility
const AccordionContent = AccordionPanel;
const AccordionHeader = AccordionPrimitive.Header;

export { Accordion, AccordionItem, AccordionTrigger, AccordionPanel, AccordionContent, AccordionHeader };
