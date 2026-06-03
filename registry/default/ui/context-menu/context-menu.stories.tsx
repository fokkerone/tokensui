import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ContextMenu as BaseContextMenu,
  ContextMenuTrigger as BaseContextMenuTrigger,
  ContextMenuContent as BaseContextMenuContent,
  ContextMenuItem as BaseContextMenuItem,
  ContextMenuSeparator as BaseContextMenuSeparator,
} from "./base";
import {
  ContextMenu as RadixContextMenu,
  ContextMenuTrigger as RadixContextMenuTrigger,
  ContextMenuContent as RadixContextMenuContent,
  ContextMenuItem as RadixContextMenuItem,
  ContextMenuSeparator as RadixContextMenuSeparator,
} from "./radix";

const meta = {
  title: "UI/Context Menu",
  component: RadixContextMenu,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixContextMenu>;

export default meta;

type Story = StoryObj<typeof RadixContextMenu>;

export const Playground: Story = {
  render: () => (
    <RadixContextMenu>
      <RadixContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
        Right click here
      </RadixContextMenuTrigger>
      <RadixContextMenuContent className="w-48">
        <RadixContextMenuItem>Back</RadixContextMenuItem>
        <RadixContextMenuItem>Forward</RadixContextMenuItem>
        <RadixContextMenuItem>Reload</RadixContextMenuItem>
        <RadixContextMenuSeparator />
        <RadixContextMenuItem>View Source</RadixContextMenuItem>
      </RadixContextMenuContent>
    </RadixContextMenu>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseContextMenu>
      <BaseContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
        Right click here (Base)
      </BaseContextMenuTrigger>
      <BaseContextMenuContent className="w-48">
        <BaseContextMenuItem>Back</BaseContextMenuItem>
        <BaseContextMenuItem>Forward</BaseContextMenuItem>
        <BaseContextMenuItem>Reload</BaseContextMenuItem>
        <BaseContextMenuSeparator />
        <BaseContextMenuItem>View Source</BaseContextMenuItem>
      </BaseContextMenuContent>
    </BaseContextMenu>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixContextMenu>
      <RadixContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
        Right click here (Radix)
      </RadixContextMenuTrigger>
      <RadixContextMenuContent className="w-48">
        <RadixContextMenuItem>Back</RadixContextMenuItem>
        <RadixContextMenuItem>Forward</RadixContextMenuItem>
        <RadixContextMenuItem>Reload</RadixContextMenuItem>
        <RadixContextMenuSeparator />
        <RadixContextMenuItem>View Source</RadixContextMenuItem>
      </RadixContextMenuContent>
    </RadixContextMenu>
  ),
};
