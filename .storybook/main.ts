import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: [
    "../registry/**/*.stories.@(ts|tsx)",
    "../components/**/*.stories.@(ts|tsx)",
  ],
  addons: ["@storybook/addon-themes"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  docs: { autodocs: "tag" },
  viteFinal: async (config) => {
    config.server = {
      ...config.server,
      watch: {
        ...config.server?.watch,
        // Watch all registry files, not just story files
        ignored: (path: string) =>
          path.includes("node_modules") || path.includes(".git"),
      },
    };
    // Prevent Vite from caching registry modules so changes HMR correctly
    config.optimizeDeps = {
      ...config.optimizeDeps,
      exclude: [
        ...(config.optimizeDeps?.exclude ?? []),
        "@/registry",
      ],
    };
    return config;
  },
};
export default config;
