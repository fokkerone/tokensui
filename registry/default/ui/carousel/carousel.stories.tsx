import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Carousel as BaseCarousel,
  CarouselContent as BaseCarouselContent,
  CarouselItem as BaseCarouselItem,
  CarouselNext as BaseCarouselNext,
  CarouselPrevious as BaseCarouselPrevious,
} from "./base";
import {
  Carousel as RadixCarousel,
  CarouselContent as RadixCarouselContent,
  CarouselItem as RadixCarouselItem,
  CarouselNext as RadixCarouselNext,
  CarouselPrevious as RadixCarouselPrevious,
} from "./radix";

const meta = {
  title: "UI/Carousel",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

const slides = [1, 2, 3, 4, 5];

export const Base: StoryObj = {
  render: () => (
    <BaseCarousel className="w-full max-w-xs">
      <BaseCarouselContent>
        {slides.map((n) => (
          <BaseCarouselItem key={n}>
            <div className="flex aspect-square items-center justify-center rounded-md border bg-muted text-2xl font-semibold">{n}</div>
          </BaseCarouselItem>
        ))}
      </BaseCarouselContent>
      <BaseCarouselPrevious />
      <BaseCarouselNext />
    </BaseCarousel>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixCarousel className="w-full max-w-xs">
      <RadixCarouselContent>
        {slides.map((n) => (
          <RadixCarouselItem key={n}>
            <div className="flex aspect-square items-center justify-center rounded-md border bg-muted text-2xl font-semibold">{n}</div>
          </RadixCarouselItem>
        ))}
      </RadixCarouselContent>
      <RadixCarouselPrevious />
      <RadixCarouselNext />
    </RadixCarousel>
  ),
};
