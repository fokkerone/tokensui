import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Switch as BaseSwitch } from "./base";
import { Switch as RadixSwitch } from "./radix";

const meta = {
  title: "UI/Switch",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex items-center gap-2">
      <BaseSwitch id="base-switch" />
      <label htmlFor="base-switch" className="text-sm">Base UI Switch</label>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex items-center gap-2">
      <RadixSwitch id="radix-switch" />
      <label htmlFor="radix-switch" className="text-sm">Radix UI Switch</label>
    </div>
  ),
};
