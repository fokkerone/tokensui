import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea as BaseTextarea } from "./base";
import { Textarea as RadixTextarea } from "./radix";

const meta = {
  title: "UI/Textarea",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm">
      <BaseTextarea placeholder="Base UI Textarea..." />
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixTextarea placeholder="Radix UI Textarea..." />
    </div>
  ),
};
