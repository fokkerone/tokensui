import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Hero1 from "./hero-1";

const meta = {
  title: "Blocks/Ecommerce/Hero",
} satisfies Meta;

export default meta;

export const EcommerceHero1: StoryObj = {
  render: () => <Hero1 />,
};
