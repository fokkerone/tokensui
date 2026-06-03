import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress as BaseProgress } from "./base";
import { Progress as RadixProgress } from "./radix";

const meta = {
  title: "UI/Progress",
  component: RadixProgress,
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
    },
  },
  args: {
    value: 50,
  },
} satisfies Meta<typeof RadixProgress>;

export default meta;

type Story = StoryObj<typeof RadixProgress>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-md">
      <RadixProgress {...args} />
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <BaseProgress value={25} />
      <BaseProgress value={50} />
      <BaseProgress value={75} />
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <RadixProgress value={25} />
      <RadixProgress value={50} />
      <RadixProgress value={75} />
    </div>
  ),
};
