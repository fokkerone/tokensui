import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import {
  ToggleGroup as BaseToggleGroup,
  ToggleGroupItem as BaseToggleGroupItem,
} from "./base";
import {
  ToggleGroup as RadixToggleGroup,
  ToggleGroupItem as RadixToggleGroupItem,
} from "./radix";

const meta = {
  title: "UI/Toggle Group",
  component: RadixToggleGroup,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    type: {
      control: "select",
      options: ["single", "multiple"],
    },
  },
  args: {
    type: "single",
  },
} satisfies Meta<typeof RadixToggleGroup>;

export default meta;

type Story = StoryObj<typeof RadixToggleGroup>;

export const Playground: Story = {
  render: (args) => (
    <RadixToggleGroup {...args as any} defaultValue="left">
      <RadixToggleGroupItem value="left" aria-label="Left">
        <AlignLeft className="size-4" />
      </RadixToggleGroupItem>
      <RadixToggleGroupItem value="center" aria-label="Center">
        <AlignCenter className="size-4" />
      </RadixToggleGroupItem>
      <RadixToggleGroupItem value="right" aria-label="Right">
        <AlignRight className="size-4" />
      </RadixToggleGroupItem>
    </RadixToggleGroup>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseToggleGroup defaultValue={["left"]}>
      <BaseToggleGroupItem value="left" aria-label="Left">
        <AlignLeft className="size-4" />
      </BaseToggleGroupItem>
      <BaseToggleGroupItem value="center" aria-label="Center">
        <AlignCenter className="size-4" />
      </BaseToggleGroupItem>
      <BaseToggleGroupItem value="right" aria-label="Right">
        <AlignRight className="size-4" />
      </BaseToggleGroupItem>
    </BaseToggleGroup>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixToggleGroup type="single" defaultValue="left">
      <RadixToggleGroupItem value="left" aria-label="Left">
        <AlignLeft className="size-4" />
      </RadixToggleGroupItem>
      <RadixToggleGroupItem value="center" aria-label="Center">
        <AlignCenter className="size-4" />
      </RadixToggleGroupItem>
      <RadixToggleGroupItem value="right" aria-label="Right">
        <AlignRight className="size-4" />
      </RadixToggleGroupItem>
    </RadixToggleGroup>
  ),
};
