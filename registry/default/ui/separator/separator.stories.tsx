import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Separator as BaseSeparator } from "./base";
import { Separator as RadixSeparator } from "./radix";

const meta = {
  title: "UI/Separator",
  component: RadixSeparator,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
  args: {
    orientation: "horizontal",
  },
} satisfies Meta<typeof RadixSeparator>;

export default meta;

type Story = StoryObj<typeof RadixSeparator>;

export const Playground: Story = {
  render: (args) => (
    args.orientation === "vertical" ? (
      <div className="flex items-center gap-4 h-8">
        <span className="text-sm">Left</span>
        <RadixSeparator {...args} />
        <span className="text-sm">Right</span>
      </div>
    ) : (
      <div className="w-full max-w-sm space-y-4">
        <p className="text-sm">Above</p>
        <RadixSeparator {...args} />
        <p className="text-sm">Below</p>
      </div>
    )
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm">Above (Base UI)</p>
      <BaseSeparator />
      <p className="text-sm">Below</p>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm">Above (Radix UI)</p>
      <RadixSeparator />
      <p className="text-sm">Below</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center gap-4 h-8">
      <span className="text-sm">Left</span>
      <RadixSeparator orientation="vertical" />
      <span className="text-sm">Right</span>
    </div>
  ),
};
