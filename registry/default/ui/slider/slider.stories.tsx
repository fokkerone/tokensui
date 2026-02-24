import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Slider as BaseSlider, SliderThumb as BaseSliderThumb } from "./base";
import { Slider as RadixSlider, SliderThumb as RadixSliderThumb } from "./radix";

const meta = {
  title: "UI/Slider",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="w-full max-w-md">
      <BaseSlider defaultValue={[50]}>
        <BaseSliderThumb />
      </BaseSlider>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="w-full max-w-md">
      <RadixSlider defaultValue={[50]}>
        <RadixSliderThumb />
      </RadixSlider>
    </div>
  ),
};
