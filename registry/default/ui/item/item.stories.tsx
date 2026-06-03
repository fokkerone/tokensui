import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Item as BaseItem, ItemTitle as BaseItemTitle, ItemDescription as BaseItemDescription } from "./base";
import { Item as RadixItem, ItemTitle as RadixItemTitle, ItemDescription as RadixItemDescription } from "./radix";

const meta = {
  title: "UI/Item",
  component: RadixItem,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixItem>;

export default meta;

type Story = StoryObj<typeof RadixItem>;

export const Playground: Story = {
  render: () => (
    <RadixItem className="max-w-sm">
      <RadixItemTitle>Item Title</RadixItemTitle>
      <RadixItemDescription>A short description about this item.</RadixItemDescription>
    </RadixItem>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseItem className="max-w-sm">
      <BaseItemTitle>Base UI Item</BaseItemTitle>
      <BaseItemDescription>Description for the item.</BaseItemDescription>
    </BaseItem>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixItem className="max-w-sm">
      <RadixItemTitle>Radix UI Item</RadixItemTitle>
      <RadixItemDescription>Description for the item.</RadixItemDescription>
    </RadixItem>
  ),
};
