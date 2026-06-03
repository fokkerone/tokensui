import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Slider as BaseSlider, SliderThumb as BaseSliderThumb } from "./base";
import { Slider as RadixSlider, SliderThumb as RadixSliderThumb } from "./radix";

const meta = {
  title: "UI/Slider",
  component: RadixSlider,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixSlider>;

export default meta;

type Story = StoryObj<typeof RadixSlider>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-md">
      <RadixSlider defaultValue={[50]} {...args}>
        <RadixSliderThumb />
      </RadixSlider>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <BaseSlider defaultValue={[50]}>
        <BaseSliderThumb />
      </BaseSlider>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <RadixSlider defaultValue={[50]}>
        <RadixSliderThumb />
      </RadixSlider>
    </div>
  ),
};
