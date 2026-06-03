import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AlertCircle, CheckCircle, Info, TriangleAlert } from "lucide-react";
import {
  Alert as BaseAlert,
  AlertTitle as BaseAlertTitle,
  AlertDescription as BaseAlertDescription,
} from "./base";
import {
  Alert as RadixAlert,
  AlertTitle as RadixAlertTitle,
  AlertDescription as RadixAlertDescription,
} from "./radix";

const meta = {
  title: "UI/Alert",
  component: RadixAlert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["secondary", "primary", "destructive", "success", "info", "warning", "mono"],
    },
    appearance: {
      control: "select",
      options: ["solid", "outline", "light", "stroke"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
  args: {
    variant: "primary",
    appearance: "solid",
    size: "md",
  },
} satisfies Meta<typeof RadixAlert>;

export default meta;

type Story = StoryObj<typeof RadixAlert>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-lg">
      <RadixAlert {...args}>
        <RadixAlertTitle>Alert Title</RadixAlertTitle>
        <RadixAlertDescription>This is the alert description with more detail.</RadixAlertDescription>
      </RadixAlert>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-lg">
      <BaseAlert>
        <BaseAlertTitle>Default Alert</BaseAlertTitle>
        <BaseAlertDescription>This is a default alert using Base UI.</BaseAlertDescription>
      </BaseAlert>
      <BaseAlert variant="destructive" appearance="solid">
        <BaseAlertTitle>Destructive</BaseAlertTitle>
        <BaseAlertDescription>Something went wrong.</BaseAlertDescription>
      </BaseAlert>
      <BaseAlert variant="success" appearance="light">
        <BaseAlertTitle>Success</BaseAlertTitle>
        <BaseAlertDescription>Operation completed successfully.</BaseAlertDescription>
      </BaseAlert>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-lg">
      <RadixAlert>
        <RadixAlertTitle>Default Alert</RadixAlertTitle>
        <RadixAlertDescription>This is a default alert using Radix UI.</RadixAlertDescription>
      </RadixAlert>
      <RadixAlert variant="destructive" appearance="solid">
        <RadixAlertTitle>Destructive</RadixAlertTitle>
        <RadixAlertDescription>Something went wrong.</RadixAlertDescription>
      </RadixAlert>
      <RadixAlert variant="success" appearance="light">
        <RadixAlertTitle>Success</RadixAlertTitle>
        <RadixAlertDescription>Operation completed successfully.</RadixAlertDescription>
      </RadixAlert>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-lg">
      {(["secondary", "primary", "destructive", "success", "info", "warning"] as const).map((variant) => (
        <RadixAlert key={variant} variant={variant} appearance="solid" size="md">
          <RadixAlertTitle className="capitalize">{variant}</RadixAlertTitle>
          <RadixAlertDescription>This is a {variant} alert.</RadixAlertDescription>
        </RadixAlert>
      ))}
    </div>
  ),
};

export const AllAppearances: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-lg">
      {(["solid", "outline", "light", "stroke"] as const).map((appearance) => (
        <RadixAlert key={appearance} variant="primary" appearance={appearance} size="md">
          <RadixAlertTitle className="capitalize">{appearance}</RadixAlertTitle>
          <RadixAlertDescription>This is a {appearance} appearance alert.</RadixAlertDescription>
        </RadixAlert>
      ))}
    </div>
  ),
};
