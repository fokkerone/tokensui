import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress as BaseProgress } from "./base";
import {
  Progress as RadixProgress,
  // CircularProgress,
  ProgressCircle,
} from "./radix";

const meta = {
  title: "UI/Progress",
  component: RadixProgress,
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
    },
  },
  args: {
    value: 50,
  },
} satisfies Meta<typeof RadixProgress>;

export default meta;

type Story = StoryObj<typeof RadixProgress>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-md">
      <RadixProgress {...args} />
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <BaseProgress value={25} size="sm" />
      <BaseProgress value={50} size="md" />
      <BaseProgress value={75} size="lg" />
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <RadixProgress value={25} />
      <RadixProgress value={50} />
      <RadixProgress value={75} />
    </div>
  ),
};

// ── Circular ──────────────────────────────────────────────────────────────────

export const CircularPlayground: Story = {
  render: (args) => (
    <ProgressCircle value={args.value ?? 50} size={80} strokeWidth={6}>
      <span className="text-xs font-semibold">{args.value ?? 50}%</span>
    </ProgressCircle>
  ),
};

export const CircularSizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-6">
      <ProgressCircle value={args.value ?? 65} size={32} strokeWidth={3} />
      <ProgressCircle value={args.value ?? 65} size={48} strokeWidth={4} />
      <ProgressCircle value={args.value ?? 65} size={64} strokeWidth={5} />
      <ProgressCircle value={args.value ?? 65} size={96} strokeWidth={6} />
    </div>
  ),
};

export const CircularWithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      {[25, 50, 75, 100].map((v) => (
        <div key={v} className="flex flex-col items-center gap-2">
          <ProgressCircle value={v} size={80} strokeWidth={6}>
            <span className="text-xs font-semibold">{v}%</span>
          </ProgressCircle>
        </div>
      ))}
    </div>
  ),
};

export const CircularColors: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <ProgressCircle
        value={75}
        size={100}
        strokeWidth={5}
        className="text-primary"
      />
      <ProgressCircle
        value={25}
        size={100}
        strokeWidth={2.5}
        className="text-green-500"
      />
      <ProgressCircle
        value={50}
        size={100}
        strokeWidth={5}
        className="text-amber-500"
      />
      <ProgressCircle
        value={75}
        size={100}
        strokeWidth={5}
        className="text-rose-500"
      />
      <ProgressCircle
        value={args.value ?? 100}
        size={64}
        strokeWidth={5}
        className=""
      />
    </div>
  ),
};

export const CircularTrackModes: Story = {
  render: (args) => (
    <div className="flex items-end gap-10">
      <div className="flex flex-col items-center gap-2">
        <ProgressCircle
          value={args.value ?? 65}
          size={96}
          strokeWidth={8}
          trackMode="full"
        >
          <span className="text-xs font-semibold">{args.value ?? 65}%</span>
        </ProgressCircle>
        <span className="text-xs text-muted-foreground">full (default)</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <ProgressCircle
          value={args.value ?? 65}
          size={96}
          strokeWidth={8}
          trackMode="complement"
        >
          <span className="text-xs font-semibold">{args.value ?? 65}%</span>
        </ProgressCircle>
        <span className="text-xs text-muted-foreground">complement</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <ProgressCircle
          value={args.value ?? 65}
          size={96}
          strokeWidth={2}
          trackMode="complement"
        >
          <span className="text-xs font-semibold">{args.value ?? 65}%</span>
        </ProgressCircle>
        <span className="text-xs text-muted-foreground">complement</span>
      </div>
    </div>
  ),
};

// ── Radial ────────────────────────────────────────────────────────────────────

export const RadialPlayground: Story = {
  render: (args) => (
    <ProgressCircle value={args.value ?? 50} size={160} strokeWidth={10} />
  ),
};

export const RadialVariants: Story = {
  render: () => (
    <div className="flex items-end gap-8">
      {/* Half gauge */}
      <ProgressCircle value={65} size={160} strokeWidth={10} />
      {/* Three-quarter gauge */}
      <ProgressCircle value={65} size={160} strokeWidth={10} />
      {/* Full circle with label */}
      <ProgressCircle value={65} size={160} strokeWidth={10} />
    </div>
  ),
};
