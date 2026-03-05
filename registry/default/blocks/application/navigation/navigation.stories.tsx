import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/registry/default/ui/sidebar/radix";
import Navbar01 from "./navbar01";
import Navbar02 from "./navbar02";
import Navbar03 from "./navbar03";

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

export const Navbar3: StoryObj = {
  render: () => (
    <SidebarProvider>
      <Navbar03 />
    </SidebarProvider>
  ),
};
