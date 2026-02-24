import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import AuthAccountDelete from "./account";

const meta = {
  title: "Blocks/Authentication/Errors",
  component: AuthAccountDelete,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof AuthAccountDelete>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AccountDelete: Story = {};

export const AccountDeleteWithData: Story = {
  args: {
    dataSummary: {
      projects: 12,
      files: 847,
      storage: "2.4 GB",
    },
  },
};
