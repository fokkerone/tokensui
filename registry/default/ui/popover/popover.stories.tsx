import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import {
  Popover as BasePopover,
  PopoverTrigger as BasePopoverTrigger,
  PopoverContent as BasePopoverContent,
} from "./base";
import {
  Popover as RadixPopover,
  PopoverTrigger as RadixPopoverTrigger,
  PopoverContent as RadixPopoverContent,
} from "./radix";

const meta = {
  title: "UI/Popover",
  component: RadixPopover,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixPopover>;

export default meta;

type Story = StoryObj<typeof RadixPopover>;

export const Playground: Story = {
  render: () => (
    <RadixPopover>
      <RadixPopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </RadixPopoverTrigger>
      <RadixPopoverContent className="w-64">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Popover Title</h4>
          <p className="text-sm text-muted-foreground">Popover content with more details here.</p>
        </div>
      </RadixPopoverContent>
    </RadixPopover>
  ),
};

export const Base: Story = {
  render: () => (
    <BasePopover>
      <BasePopoverTrigger render={<Button variant="outline">Open Base Popover</Button>} />
      <BasePopoverContent className="w-64">
        <p className="text-sm">Base UI Popover content</p>
      </BasePopoverContent>
    </BasePopover>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixPopover>
      <RadixPopoverTrigger asChild>
        <Button variant="outline">Open Radix Popover</Button>
      </RadixPopoverTrigger>
      <RadixPopoverContent className="w-64">
        <p className="text-sm">Radix UI Popover content</p>
      </RadixPopoverContent>
    </RadixPopover>
  ),
};
