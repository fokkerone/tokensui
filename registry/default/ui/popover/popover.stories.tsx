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
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BasePopover>
      <BasePopoverTrigger render={<Button variant="outline">Open Base Popover</Button>} />
      <BasePopoverContent className="w-64">
        <p className="text-sm">Base UI Popover content</p>
      </BasePopoverContent>
    </BasePopover>
  ),
};

export const Radix: StoryObj = {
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
