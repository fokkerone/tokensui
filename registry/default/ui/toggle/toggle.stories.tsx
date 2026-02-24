import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bold, Italic, Underline } from "lucide-react";
import { Toggle as BaseToggle } from "./base";
import { Toggle as RadixToggle } from "./radix";

const meta = {
  title: "UI/Toggle",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex gap-2">
      <BaseToggle aria-label="Bold"><Bold className="size-4" /></BaseToggle>
      <BaseToggle aria-label="Italic"><Italic className="size-4" /></BaseToggle>
      <BaseToggle aria-label="Underline"><Underline className="size-4" /></BaseToggle>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex gap-2">
      <RadixToggle aria-label="Bold"><Bold className="size-4" /></RadixToggle>
      <RadixToggle aria-label="Italic"><Italic className="size-4" /></RadixToggle>
      <RadixToggle aria-label="Underline"><Underline className="size-4" /></RadixToggle>
    </div>
  ),
};
