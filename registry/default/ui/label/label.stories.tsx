import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Label as BaseLabel } from "./base";
import { Label as RadixLabel } from "./radix";

const meta = {
  title: "UI/Label",
  component: RadixLabel,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    children: { control: "text" },
  },
  args: {
    children: "Label text",
  },
} satisfies Meta<typeof RadixLabel>;

export default meta;

type Story = StoryObj<typeof RadixLabel>;

export const Playground: Story = {};

export const Base: Story = {
  render: () => <BaseLabel>Base UI Label</BaseLabel>,
};

export const Radix: Story = {
  render: () => <RadixLabel>Radix UI Label</RadixLabel>,
};
