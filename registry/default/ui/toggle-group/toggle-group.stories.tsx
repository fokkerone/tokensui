import type { Meta, StoryObj } from "@storybook/react";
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
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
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

export const Radix: StoryObj = {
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
