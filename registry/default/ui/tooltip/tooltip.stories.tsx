import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import {
  Tooltip as BaseTooltip,
  TooltipTrigger as BaseTooltipTrigger,
  TooltipContent as BaseTooltipContent,
  TooltipProvider as BaseTooltipProvider,
} from "./base";
import {
  Tooltip as RadixTooltip,
  TooltipTrigger as RadixTooltipTrigger,
  TooltipContent as RadixTooltipContent,
  TooltipProvider as RadixTooltipProvider,
} from "./radix";

const meta = {
  title: "UI/Tooltip",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseTooltipProvider>
      <BaseTooltip>
        <BaseTooltipTrigger render={<Button variant="outline">Hover me (Base)</Button>} />
        <BaseTooltipContent>Base UI Tooltip</BaseTooltipContent>
      </BaseTooltip>
    </BaseTooltipProvider>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixTooltipProvider>
      <RadixTooltip>
        <RadixTooltipTrigger asChild>
          <Button variant="outline">Hover me (Radix)</Button>
        </RadixTooltipTrigger>
        <RadixTooltipContent>Radix UI Tooltip</RadixTooltipContent>
      </RadixTooltip>
    </RadixTooltipProvider>
  ),
};
