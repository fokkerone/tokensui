import type { Meta, StoryObj } from "@storybook/react";
import { Button as BaseButton } from "./base";
import { Button as RadixButton } from "./radix";

const meta = {
  title: "UI/Button",
  component: BaseButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "dashed",
        "secondary",
        "ghost",
        "destructive",
        "link",
        "icon",
      ],
    },
    size: {
      control: "select",
      options: [
        "xs",
        "sm",
        "md",
        "lg",
        "xl",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
        "icon-xl",
      ],
    },
    rounded: {
      control: "select",
      options: ["xl", "md", "none"],
    },
    disabled: { control: "boolean" },
  },
  args: {
    children: "Button",
    variant: "default",
    size: "md",
  },
} satisfies Meta<typeof BaseButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};

export const Radix: Story = {
  render: (args) => {
    const { className, ...radixArgs } = args;
    return <RadixButton {...radixArgs} />;
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Base UI
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <BaseButton variant="default">Default</BaseButton>
          <BaseButton variant="outline">Outline</BaseButton>
          <BaseButton variant="dashed">Dashed</BaseButton>
          <BaseButton variant="secondary">Secondary</BaseButton>
          <BaseButton variant="ghost">Ghost</BaseButton>
          <BaseButton variant="destructive">Destructive</BaseButton>
          <BaseButton variant="link">Link</BaseButton>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Radix UI
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <RadixButton variant="default">Default</RadixButton>
          <RadixButton variant="outline">Outline</RadixButton>
          <RadixButton variant="dashed">Dashed</RadixButton>
          <RadixButton variant="secondary">Secondary</RadixButton>
          <RadixButton variant="ghost">Ghost</RadixButton>
          <RadixButton variant="destructive">Destructive</RadixButton>
          <RadixButton variant="link">Link</RadixButton>
        </div>
      </div>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Base UI
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <BaseButton size="xs">Extra Small</BaseButton>
          <BaseButton size="sm">Small</BaseButton>
          <BaseButton size="md">Medium</BaseButton>
          <BaseButton size="lg">Large</BaseButton>
          <BaseButton size="xl">Extra Large</BaseButton>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Radix UI
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <RadixButton size="xs">Extra Small</RadixButton>
          <RadixButton size="sm">Small</RadixButton>
          <RadixButton size="md">Medium</RadixButton>
          <RadixButton size="lg">Large</RadixButton>
          <RadixButton size="xl">Extra Large</RadixButton>
        </div>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
