import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Spinner as BaseSpinner } from "./base";
import { Spinner as RadixSpinner } from "./radix";

const meta = {
  title: "UI/Spinner",
  component: RadixSpinner,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixSpinner>;

export default meta;

type Story = StoryObj<typeof RadixSpinner>;

export const Playground: Story = {};

export const Base: Story = {
  render: () => <BaseSpinner />,
};

export const Radix: Story = {
  render: () => <RadixSpinner />,
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <RadixSpinner className="size-3" />
      <RadixSpinner className="size-4" />
      <RadixSpinner className="size-6" />
      <RadixSpinner className="size-8" />
    </div>
  ),
};
