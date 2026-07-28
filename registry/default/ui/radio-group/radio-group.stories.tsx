import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  RadioGroup as BaseRadioGroup,
  RadioGroupItem as BaseRadioGroupItem,
} from "./base";
import {
  RadioGroup as RadixRadioGroup,
  RadioGroupItem as RadixRadioGroupItem,
} from "./radix";

import { Label } from "@/registry/default/ui/label/radix";

const meta = {
  title: "UI/Radio Group",
  component: RadixRadioGroup,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixRadioGroup>;

export default meta;

type Story = StoryObj<typeof RadixRadioGroup>;

export const Playground: Story = {
  render: () => (
    <RadixRadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-1" id="pg-r1" />
        <label htmlFor="pg-r1" className="text-sm">
          Option 1
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-2" id="pg-r2" />
        <label htmlFor="pg-r2" className="text-sm">
          Option 2
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadixRadioGroupItem value="option-3" id="pg-r3" />
        <label htmlFor="pg-r3" className="text-sm">
          Option 3
        </label>
      </div>
    </RadixRadioGroup>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseRadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-1" id="base-r1" />
        <label htmlFor="base-r1" className="text-sm">
          Option 1
        </label>
      </div>
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-2" id="base-r2" />
        <label htmlFor="base-r2" className="text-sm">
          Option 2
        </label>
      </div>
      <div className="flex items-center gap-2">
        <BaseRadioGroupItem value="option-3" id="base-r3" />
        <label htmlFor="base-r3" className="text-sm">
          Option 3
        </label>
      </div>
    </BaseRadioGroup>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixRadioGroup defaultValue="comfortable" className="w-fit">
      <div className="flex items-center gap-3">
        <RadixRadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadixRadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadixRadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadixRadioGroup>
  ),
};
