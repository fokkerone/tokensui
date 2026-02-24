import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  NavigationMenu as BaseNavigationMenu,
  NavigationMenuList as BaseNavigationMenuList,
  NavigationMenuItem as BaseNavigationMenuItem,
  NavigationMenuLink as BaseNavigationMenuLink,
} from "./base";
import {
  NavigationMenu as RadixNavigationMenu,
  NavigationMenuList as RadixNavigationMenuList,
  NavigationMenuItem as RadixNavigationMenuItem,
  NavigationMenuLink as RadixNavigationMenuLink,
} from "./radix";

const meta = {
  title: "UI/Navigation Menu",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseNavigationMenu>
      <BaseNavigationMenuList>
        <BaseNavigationMenuItem>
          <BaseNavigationMenuLink href="#">Home</BaseNavigationMenuLink>
        </BaseNavigationMenuItem>
        <BaseNavigationMenuItem>
          <BaseNavigationMenuLink href="#">About</BaseNavigationMenuLink>
        </BaseNavigationMenuItem>
        <BaseNavigationMenuItem>
          <BaseNavigationMenuLink href="#">Contact</BaseNavigationMenuLink>
        </BaseNavigationMenuItem>
      </BaseNavigationMenuList>
    </BaseNavigationMenu>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixNavigationMenu>
      <RadixNavigationMenuList>
        <RadixNavigationMenuItem>
          <RadixNavigationMenuLink href="#">Home</RadixNavigationMenuLink>
        </RadixNavigationMenuItem>
        <RadixNavigationMenuItem>
          <RadixNavigationMenuLink href="#">About</RadixNavigationMenuLink>
        </RadixNavigationMenuItem>
        <RadixNavigationMenuItem>
          <RadixNavigationMenuLink href="#">Contact</RadixNavigationMenuLink>
        </RadixNavigationMenuItem>
      </RadixNavigationMenuList>
    </RadixNavigationMenu>
  ),
};
