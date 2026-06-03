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
  component: RadixNavigationMenu,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixNavigationMenu>;

export default meta;

type Story = StoryObj<typeof RadixNavigationMenu>;

export const Playground: Story = {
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

export const Base: Story = {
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

export const Radix: Story = {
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
