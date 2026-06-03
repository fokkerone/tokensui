import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Switch as BaseSwitch } from "./base";
import { Switch as RadixSwitch } from "./radix";

const meta = {
  title: "UI/Switch",
  component: RadixSwitch,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    shape: {
      control: "select",
      options: ["pill", "square"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: { control: "boolean" },
  },
  args: {
    shape: "pill",
    size: "md",
    disabled: false,
  },
} satisfies Meta<typeof RadixSwitch>;

export default meta;

type Story = StoryObj<typeof RadixSwitch>;

export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <RadixSwitch id="playground-switch" {...args} />
      <label htmlFor="playground-switch" className="text-sm">Toggle setting</label>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <BaseSwitch id="base-switch" />
      <label htmlFor="base-switch" className="text-sm">Base UI Switch</label>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <RadixSwitch id="radix-switch" />
      <label htmlFor="radix-switch" className="text-sm">Radix UI Switch</label>
    </div>
  ),
};
