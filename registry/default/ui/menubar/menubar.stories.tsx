import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Menubar as BaseMenubar,
  MenubarMenu as BaseMenubarMenu,
  MenubarTrigger as BaseMenubarTrigger,
  MenubarContent as BaseMenubarContent,
  MenubarItem as BaseMenubarItem,
  MenubarSeparator as BaseMenubarSeparator,
} from "./base";
import {
  Menubar as RadixMenubar,
  MenubarMenu as RadixMenubarMenu,
  MenubarTrigger as RadixMenubarTrigger,
  MenubarContent as RadixMenubarContent,
  MenubarItem as RadixMenubarItem,
  MenubarSeparator as RadixMenubarSeparator,
} from "./radix";

const meta = {
  title: "UI/Menubar",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseMenubar>
      <BaseMenubarMenu>
        <BaseMenubarTrigger>File</BaseMenubarTrigger>
        <BaseMenubarContent>
          <BaseMenubarItem>New Tab</BaseMenubarItem>
          <BaseMenubarItem>New Window</BaseMenubarItem>
          <BaseMenubarSeparator />
          <BaseMenubarItem>Print</BaseMenubarItem>
        </BaseMenubarContent>
      </BaseMenubarMenu>
      <BaseMenubarMenu>
        <BaseMenubarTrigger>Edit</BaseMenubarTrigger>
        <BaseMenubarContent>
          <BaseMenubarItem>Undo</BaseMenubarItem>
          <BaseMenubarItem>Redo</BaseMenubarItem>
        </BaseMenubarContent>
      </BaseMenubarMenu>
    </BaseMenubar>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixMenubar>
      <RadixMenubarMenu>
        <RadixMenubarTrigger>File</RadixMenubarTrigger>
        <RadixMenubarContent>
          <RadixMenubarItem>New Tab</RadixMenubarItem>
          <RadixMenubarItem>New Window</RadixMenubarItem>
          <RadixMenubarSeparator />
          <RadixMenubarItem>Print</RadixMenubarItem>
        </RadixMenubarContent>
      </RadixMenubarMenu>
      <RadixMenubarMenu>
        <RadixMenubarTrigger>Edit</RadixMenubarTrigger>
        <RadixMenubarContent>
          <RadixMenubarItem>Undo</RadixMenubarItem>
          <RadixMenubarItem>Redo</RadixMenubarItem>
        </RadixMenubarContent>
      </RadixMenubarMenu>
    </RadixMenubar>
  ),
};
