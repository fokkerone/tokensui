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
    inputSize: { control: "select", options: ["sm", "md", "lg"] },
  },
  args: {
    placeholder: "Enter text...",
    inputSize: "md",
    disabled: false,
  },
} satisfies Meta<typeof RadixInput>;

export default meta;

type Story = StoryObj<typeof RadixInput>;

// Interactive playground — all controls active
export const Playground: Story = {};

export const Base: Story = {
  render: ({ inputSize }) => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <BaseInput placeholder="Base UI Input" inputSize={inputSize} />
      <BaseInput placeholder="Disabled" inputSize={inputSize} disabled />
    </div>
  ),
};

export const Radix: Story = {
  render: ({ inputSize }) => (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <RadixInput placeholder="Radix UI Input" inputSize={inputSize} />
      <RadixInput placeholder="Disabled" inputSize={inputSize} disabled />
    </div>
  ),
};
