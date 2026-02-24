import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Banner01 from "./banner01";
import Banner02 from "./banner02";

const meta = {
  title: "Blocks/Ecommerce/Promos",
} satisfies Meta;

export default meta;

export const PromoBanner1: StoryObj = {
  render: () => <Banner01 />,
};

export const PromoBanner2: StoryObj = {
  render: () => <Banner02 />,
};
