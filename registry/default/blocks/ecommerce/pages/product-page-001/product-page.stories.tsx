import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ProductPage from "./index";

const meta = {
  title: "Blocks/Ecommerce/Pages",
} satisfies Meta;

export default meta;

export const ProductPage001: StoryObj = {
  render: () => <ProductPage />,
};
