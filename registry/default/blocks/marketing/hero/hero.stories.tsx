import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Hero1 from "./hero-1";
import Hero2 from "./hero-2";

const meta = {
  title: "Blocks/Marketing/Hero",
} satisfies Meta;

export default meta;

export const MarketingHero1: StoryObj = {
  render: () => <Hero1 />,
};

export const MarketingHero2: StoryObj = {
  render: () => <Hero2 />,
};
