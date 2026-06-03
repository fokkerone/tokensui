import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "../input/base";
import {
  Field as BaseField,
  FieldLabel as BaseFieldLabel,
  FieldDescription as BaseFieldDescription,
  FieldError as BaseFieldError,
} from "./base";
import {
  Field as RadixField,
  FieldLabel as RadixFieldLabel,
  FieldDescription as RadixFieldDescription,
  FieldError as RadixFieldError,
} from "./radix";

const meta = {
  title: "UI/Field",
  component: RadixField,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixField>;

export default meta;

type Story = StoryObj<typeof RadixField>;

export const Playground: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixField>
        <RadixFieldLabel>Email address</RadixFieldLabel>
        <Input placeholder="you@example.com" />
        <RadixFieldDescription>We'll never share your email with anyone.</RadixFieldDescription>
      </RadixField>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <BaseField>
        <BaseFieldLabel>Email (Base UI)</BaseFieldLabel>
        <Input placeholder="you@example.com" />
        <BaseFieldDescription>We'll never share your email.</BaseFieldDescription>
      </BaseField>
      <BaseField data-invalid>
        <BaseFieldLabel>Name</BaseFieldLabel>
        <Input aria-invalid />
        <BaseFieldError>Name is required.</BaseFieldError>
      </BaseField>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <RadixField>
        <RadixFieldLabel>Email (Radix UI)</RadixFieldLabel>
        <Input placeholder="you@example.com" />
        <RadixFieldDescription>We'll never share your email.</RadixFieldDescription>
      </RadixField>
      <RadixField data-invalid>
        <RadixFieldLabel>Name</RadixFieldLabel>
        <Input aria-invalid />
        <RadixFieldError>Name is required.</RadixFieldError>
      </RadixField>
    </div>
  ),
};
