import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import AreaChart1 from "./area-chart-1";
import AreaChart2 from "./area-chart-2";
import AreaChart3 from "./area-chart-3";
import AreaChart4 from "./area-chart-4";
import AreaChart5 from "./area-chart-5";

const meta = {
  title: "Blocks/Charts/Area Charts",
} satisfies Meta;

export default meta;

export const Chart1: StoryObj = {
  render: () => <AreaChart1 />,
};

export const Chart2: StoryObj = {
  render: () => <AreaChart2 />,
};

export const Chart3: StoryObj = {
  render: () => <AreaChart3 />,
};

export const Chart4: StoryObj = {
  render: () => <AreaChart4 />,
};

export const Chart5: StoryObj = {
  render: () => <AreaChart5 />,
};
