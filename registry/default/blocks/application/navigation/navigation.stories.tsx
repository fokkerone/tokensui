import type { Meta, StoryObj } from "@storybook/react";

import Navbar01 from "./navbar01";
import Navbar02 from "./navbar02";

const meta = {
  title: "Blocks/Application/Navigation",
} satisfies Meta;

export default meta;

export const Navbar1: StoryObj = {
  render: () => <Navbar01 />,
};

export const Navbar2: StoryObj = {
  render: () => <Navbar02 />,
};
