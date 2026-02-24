import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox as BaseCheckbox } from "./base";
import { Checkbox as RadixCheckbox } from "./radix";

const meta = {
  title: "UI/Checkbox",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex items-center gap-2">
      <BaseCheckbox id="base-cb" />
      <label htmlFor="base-cb" className="text-sm">Base UI Checkbox</label>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex items-center gap-2">
      <RadixCheckbox id="radix-cb" />
      <label htmlFor="radix-cb" className="text-sm">Radix UI Checkbox</label>
    </div>
  ),
};
