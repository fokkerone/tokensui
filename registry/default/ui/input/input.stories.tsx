import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input as BaseInput } from "./base";
import { Input as RadixInput } from "./radix";

const meta = {
  title: "UI/Input",
  component: RadixInput,
  tags: ["autodocs"],
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
  args: {
    placeholder: "Enter text...",
    size: "md",
    disabled: false,
  },
} satisfies Meta<typeof RadixInput>;

export default meta;

type Story = StoryObj<typeof RadixInput>;

// Interactive playground — all controls active
export const Playground: Story = {};

export const Base: Story = {
  render: ({ size }) => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <BaseInput placeholder="Base UI Input" size={size} />
      <BaseInput placeholder="Disabled" size={size} disabled />
    </div>
  ),
};

export const Radix: Story = {
  render: ({ size }) => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <RadixInput placeholder="Radix UI Input" size={size} />
      <RadixInput placeholder="Disabled" size={size} disabled />
    </div>
  ),
};
