import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Carts1 from "./carts-1";
import Cart001 from "./cart-001";

const meta = {
  title: "Blocks/Ecommerce/Carts",
} satisfies Meta;

export default meta;

export const ShoppingCart1: StoryObj = {
  render: () => <Carts1 />,
};

export const Cart001Story: StoryObj = {
  name: "Cart 001",
  render: () => <Cart001 />,
};
