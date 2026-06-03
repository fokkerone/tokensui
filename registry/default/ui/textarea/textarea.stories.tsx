import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea as BaseTextarea } from "./base";
import { Textarea as RadixTextarea } from "./radix";

const meta = {
  title: "UI/Textarea",
  component: RadixTextarea,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    variant: "md",
    placeholder: "Type something...",
    disabled: false,
  },
} satisfies Meta<typeof RadixTextarea>;

export default meta;

type Story = StoryObj<typeof RadixTextarea>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
      <RadixTextarea {...args} />
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <BaseTextarea placeholder="Base UI Textarea..." />
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixTextarea placeholder="Radix UI Textarea..." />
    </div>
  ),
};
