import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input as BaseInput } from "./base";
import { Input as RadixInput } from "./radix";

const meta = {
  title: "UI/Input",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <BaseInput placeholder="Base UI Input" />
      <BaseInput placeholder="Disabled" disabled />
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <RadixInput placeholder="Radix UI Input" />
      <RadixInput placeholder="Disabled" disabled />
    </div>
  ),
};
