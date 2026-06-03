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
  component: RadixTooltip,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    delayDuration: {
      control: { type: "number", min: 0, max: 2000, step: 100 },
    },
  },
  args: {
    delayDuration: 200,
  },
} satisfies Meta<typeof RadixTooltip>;

export default meta;

type Story = StoryObj<typeof RadixTooltip>;

export const Playground: Story = {
  render: (args) => (
    <RadixTooltipProvider>
      <RadixTooltip {...args}>
        <RadixTooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </RadixTooltipTrigger>
        <RadixTooltipContent>This is a tooltip</RadixTooltipContent>
      </RadixTooltip>
    </RadixTooltipProvider>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseTooltipProvider>
      <BaseTooltip>
        <BaseTooltipTrigger render={<Button variant="outline">Hover me (Base)</Button>} />
        <BaseTooltipContent>Base UI Tooltip</BaseTooltipContent>
      </BaseTooltip>
    </BaseTooltipProvider>
  ),
};

export const Radix: Story = {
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
