import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox as BaseCheckbox } from "./base";
import { Checkbox as RadixCheckbox } from "./radix";

const meta = {
  title: "UI/Checkbox",
  component: RadixCheckbox,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: { control: "boolean" },
  },
  args: {
    size: "md",
    disabled: false,
  },
} satisfies Meta<typeof RadixCheckbox>;

export default meta;

type Story = StoryObj<typeof RadixCheckbox>;

export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <RadixCheckbox id="playground-cb" {...args} />
      <label htmlFor="playground-cb" className="text-sm">Accept terms and conditions</label>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <BaseCheckbox id="base-cb" />
      <label htmlFor="base-cb" className="text-sm">Base UI Checkbox</label>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <RadixCheckbox id="radix-cb" />
      <label htmlFor="radix-cb" className="text-sm">Radix UI Checkbox</label>
    </div>
  ),
};
