import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollArea as BaseScrollArea } from "./base";
import { ScrollArea as RadixScrollArea } from "./radix";

const meta = {
  title: "UI/Scroll Area",
  component: RadixScrollArea,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixScrollArea>;

export default meta;

type Story = StoryObj<typeof RadixScrollArea>;

const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

export const Playground: Story = {
  render: () => (
    <RadixScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium">Scrollable List</h4>
        {items.map((item) => (
          <div key={item} className="text-sm py-1">{item}</div>
        ))}
      </div>
    </RadixScrollArea>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium">Base UI</h4>
        {items.map((item) => (
          <div key={item} className="text-sm py-1">{item}</div>
        ))}
      </div>
    </BaseScrollArea>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium">Radix UI</h4>
        {items.map((item) => (
          <div key={item} className="text-sm py-1">{item}</div>
        ))}
      </div>
    </RadixScrollArea>
  ),
};
