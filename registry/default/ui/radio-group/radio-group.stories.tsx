import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RadioGroup as BaseRadioGroup, RadioGroupItem as BaseRadioGroupItem } from "./base";
import { RadioGroup as RadixRadioGroup, RadioGroupItem as RadixRadioGroupItem } from "./radix";

const meta = {
  title: "UI/Radio Group",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseRadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-1" id="base-r1" />
        <label htmlFor="base-r1" className="text-sm">Option 1</label>
      </div>
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-2" id="base-r2" />
        <label htmlFor="base-r2" className="text-sm">Option 2</label>
      </div>
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-3" id="base-r3" />
        <label htmlFor="base-r3" className="text-sm">Option 3</label>
      </div>
    </BaseRadioGroup>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixRadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-1" id="radix-r1" />
        <label htmlFor="radix-r1" className="text-sm">Option 1</label>
      </div>
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-2" id="radix-r2" />
        <label htmlFor="radix-r2" className="text-sm">Option 2</label>
      </div>
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-3" id="radix-r3" />
        <label htmlFor="radix-r3" className="text-sm">Option 3</label>
      </div>
    </RadixRadioGroup>
  ),
};
