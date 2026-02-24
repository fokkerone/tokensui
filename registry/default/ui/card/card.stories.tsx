import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Card as BaseCard,
  CardHeader as BaseCardHeader,
  CardTitle as BaseCardTitle,
  CardDescription as BaseCardDescription,
  CardContent as BaseCardContent,
  CardFooter as BaseCardFooter,
} from "./base";
import {
  Card as RadixCard,
  CardHeader as RadixCardHeader,
  CardTitle as RadixCardTitle,
  CardDescription as RadixCardDescription,
  CardContent as RadixCardContent,
  CardFooter as RadixCardFooter,
} from "./radix";

const meta = {
  title: "UI/Card",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseCard className="w-[350px]">
      <BaseCardHeader>
        <BaseCardTitle>Base UI Card</BaseCardTitle>
        <BaseCardDescription>Card built with Base UI primitives.</BaseCardDescription>
      </BaseCardHeader>
      <BaseCardContent>
        <p className="text-sm text-muted-foreground">Card content goes here.</p>
      </BaseCardContent>
      <BaseCardFooter>
        <p className="text-xs text-muted-foreground">Card footer</p>
      </BaseCardFooter>
    </BaseCard>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixCard className="w-[350px]">
      <RadixCardHeader>
        <RadixCardTitle>Radix UI Card</RadixCardTitle>
        <RadixCardDescription>Card built with Radix UI primitives.</RadixCardDescription>
      </RadixCardHeader>
      <RadixCardContent>
        <p className="text-sm text-muted-foreground">Card content goes here.</p>
      </RadixCardContent>
      <RadixCardFooter>
        <p className="text-xs text-muted-foreground">Card footer</p>
      </RadixCardFooter>
    </RadixCard>
  ),
};
