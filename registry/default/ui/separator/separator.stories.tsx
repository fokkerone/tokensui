import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Separator as BaseSeparator } from "./base";
import { Separator as RadixSeparator } from "./radix";

const meta = {
  title: "UI/Separator",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm">Above (Base UI)</p>
      <BaseSeparator />
      <p className="text-sm">Below</p>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm">Above (Radix UI)</p>
      <RadixSeparator />
      <p className="text-sm">Below</p>
    </div>
  ),
};

export const Vertical: StoryObj = {
  render: () => (
    <div className="flex items-center gap-4 h-8">
      <span className="text-sm">Left</span>
      <RadixSeparator orientation="vertical" />
      <span className="text-sm">Right</span>
    </div>
  ),
};
