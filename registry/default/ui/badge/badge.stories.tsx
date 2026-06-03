import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge as RadixBadge } from "./radix";
import { Badge as BaseBadge, BadgeDot as BaseBadgeDot } from "./base";
import { Activity, Mail, Tag } from "lucide-react";

const meta = {
  title: "UI/Badge",
  component: RadixBadge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "success",
        "warning",
        "info",
        "destructive",
      ],
    },
    appearance: {
      control: "select",
      options: ["default", "light", "outline", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    shape: {
      control: "select",
      options: ["square", "rounded", "circle"],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Badge",
    variant: "primary",
    appearance: "default",
    size: "md",
    shape: "rounded",
    disabled: false,
  },
} satisfies Meta<typeof RadixBadge>;

export default meta;

type Story = StoryObj<typeof RadixBadge>;

// Interactive playground — all controls active
export const Playground: Story = {};

export const DotVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
          "outline",
        ] as const
      ).map((variant) => (
        <BaseBadge
          appearance={args.appearance}
          variant={variant}
          size={args.size}
        >
          <BaseBadgeDot /> Ghost
        </BaseBadge>
      ))}
    </div>
  ),
};

export const IconVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
          "outline",
        ] as const
      ).map((variant) => (
        <>
          <BaseBadge {...args} variant={variant}>
            <Mail data-icon="inline-start" /> Mail
          </BaseBadge>
          <BaseBadge {...args} variant={variant}>
            Mail
            <Mail data-icon="inline-end" />
          </BaseBadge>
        </>
      ))}
    </div>
  ),
};
export const Variants: Story = {
  args: {
    size: "md",
  },

  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
          "outline",
        ] as const
      ).map((variant) => (
        <RadixBadge key={variant} variant={variant}>
          {variant}
        </RadixBadge>
      ))}
    </div>
  ),
};

export const Appearances: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["default", "light", "outline", "ghost"] as const).map((appearance) => (
        <div key={appearance}>
          <p className="text-sm font-medium text-muted-foreground mb-2 capitalize">
            {appearance}
          </p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                "primary",
                "secondary",
                "success",
                "warning",
                "info",
                "destructive",
              ] as const
            ).map((variant) => (
              <RadixBadge
                key={variant}
                variant={variant}
                appearance={appearance}
              >
                {variant}
              </RadixBadge>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {(["sm", "md", "lg"] as const).map((size) => (
        <RadixBadge key={size} size={size}>
          {size}
        </RadixBadge>
      ))}
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {(["square", "rounded", "circle"] as const).map((shape) => (
        <RadixBadge key={shape} shape={shape}>
          {shape}
        </RadixBadge>
      ))}
    </div>
  ),
};

export const CustomColors: Story = {
  args: {
    asChild: false,
  },

  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <RadixBadge {...args} className="bg-blue-600 text-blue-100">
        Custom
      </RadixBadge>

      <RadixBadge {...args} className="bg-amber-300 text-amber-700">
        <BaseBadgeDot /> Custom
      </RadixBadge>

      <RadixBadge
        {...args}
        className="h-32 bg-neutral-200 text-neutral-800 dark:bg-blue-300/30 dark:text-blue-300/90"
      >
        <Activity data-icon="inline-start" /> Custom Custom
      </RadixBadge>
    </div>
  ),
};

// Base UI variant for comparison
export const BaseUI: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(
        [
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
          "outline",
        ] as const
      ).map((variant) => (
        <BaseBadge key={variant} variant={variant}>
          {variant}
        </BaseBadge>
      ))}
    </div>
  ),
};

export const AsChildRender: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <BaseBadge
        {...args}
        render={
          <a href="#link">
            Open Link <Activity data-icon="inline-end" />
          </a>
        }
      />

      <RadixBadge {...args} asChild>
        <a href="#">
          Open Link <Activity data-icon="inline-end" />
        </a>
      </RadixBadge>
    </div>
  ),
};
