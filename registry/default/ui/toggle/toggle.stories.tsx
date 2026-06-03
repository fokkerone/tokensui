import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bold, Italic, Underline } from "lucide-react";
import { Toggle as BaseToggle } from "./base";
import { Toggle as RadixToggle } from "./radix";

const meta = {
  title: "UI/Toggle",
  component: RadixToggle,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    variant: "default",
    size: "md",
    disabled: false,
    children: "Bold",
  },
} satisfies Meta<typeof RadixToggle>;

export default meta;

type Story = StoryObj<typeof RadixToggle>;

export const Playground: Story = {};

export const Base: Story = {
  render: () => (
    <div className="flex gap-2">
      <BaseToggle aria-label="Bold"><Bold className="size-4" /></BaseToggle>
      <BaseToggle aria-label="Italic"><Italic className="size-4" /></BaseToggle>
      <BaseToggle aria-label="Underline"><Underline className="size-4" /></BaseToggle>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex gap-2">
      <RadixToggle aria-label="Bold"><Bold className="size-4" /></RadixToggle>
      <RadixToggle aria-label="Italic"><Italic className="size-4" /></RadixToggle>
      <RadixToggle aria-label="Underline"><Underline className="size-4" /></RadixToggle>
    </div>
  ),
};
