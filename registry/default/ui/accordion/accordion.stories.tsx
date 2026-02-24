import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Accordion as BaseAccordion,
  AccordionItem as BaseAccordionItem,
  AccordionTrigger as BaseAccordionTrigger,
  AccordionContent as BaseAccordionContent,
} from "./base";
import {
  Accordion as RadixAccordion,
  AccordionItem as RadixAccordionItem,
  AccordionTrigger as RadixAccordionTrigger,
  AccordionContent as RadixAccordionContent,
} from "./radix";

const items = [
  { value: "item-1", title: "Is it accessible?", content: "Yes. It adheres to the WAI-ARIA design pattern." },
  { value: "item-2", title: "Is it styled?", content: "Yes. It comes with default styles that match the other components." },
  { value: "item-3", title: "Is it animated?", content: "Yes. It's animated by default with CSS transitions." },
];

const meta = {
  title: "UI/Accordion",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="w-full max-w-md">
      <BaseAccordion>
        {items.map((item) => (
          <BaseAccordionItem key={item.value} value={item.value}>
            <BaseAccordionTrigger>{item.title}</BaseAccordionTrigger>
            <BaseAccordionContent>{item.content}</BaseAccordionContent>
          </BaseAccordionItem>
        ))}
      </BaseAccordion>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="w-full max-w-md">
      <RadixAccordion type="single" collapsible>
        {items.map((item) => (
          <RadixAccordionItem key={item.value} value={item.value}>
            <RadixAccordionTrigger>{item.title}</RadixAccordionTrigger>
            <RadixAccordionContent>{item.content}</RadixAccordionContent>
          </RadixAccordionItem>
        ))}
      </RadixAccordion>
    </div>
  ),
};

export const Variants: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8 w-full max-w-md">
      {(["default", "outline", "solid"] as const).map((variant) => (
        <div key={variant}>
          <p className="text-sm font-medium text-muted-foreground mb-2 capitalize">{variant}</p>
          <RadixAccordion type="single" collapsible variant={variant}>
            {items.map((item) => (
              <RadixAccordionItem key={item.value} value={item.value}>
                <RadixAccordionTrigger>{item.title}</RadixAccordionTrigger>
                <RadixAccordionContent>{item.content}</RadixAccordionContent>
              </RadixAccordionItem>
            ))}
          </RadixAccordion>
        </div>
      ))}
    </div>
  ),
};
