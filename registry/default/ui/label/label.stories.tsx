import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Label as BaseLabel } from "./base";
import { Label as RadixLabel } from "./radix";

const meta = {
  title: "UI/Label",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => <BaseLabel>Base UI Label</BaseLabel>,
};

export const Radix: StoryObj = {
  render: () => <RadixLabel>Radix UI Label</RadixLabel>,
};
