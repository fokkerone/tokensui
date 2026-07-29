import type { Decorator, Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";
import "../styles/globals.css";
import "./fonts.css";

const COLOR_THEMES = [
  { value: "default", title: "Default" },
  { value: "rose", title: "Rose" },
  { value: "blue", title: "Blue" },
  { value: "green", title: "Green" },
  { value: "orange", title: "Orange" },
] as const;

// Color themes are applied via [data-theme='x'] on <html> (see tokens/output/themes/*.css).
// Not using @storybook/addon-themes' withThemeByDataAttribute here because it shares the
// same "theme" global as withThemeByClassName below (light/dark) — using both would collide
// on a single dropdown. This is a second, independent toolbar axis instead.
const withColorTheme: Decorator = (Story, context) => {
  if (typeof document !== "undefined") {
    const html = document.documentElement;
    const theme = context.globals.colorTheme ?? "default";
    if (theme === "default") {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", theme);
    }
  }
  return Story();
};

const preview: Preview = {
  parameters: {
    nextjs: { appDirectory: true },
    backgrounds: { disable: true },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /date$/i,
      },
    },
  },
  globalTypes: {
    colorTheme: {
      name: "Color Theme",
      description: "Design token color theme",
      defaultValue: "default",
      toolbar: {
        icon: "paintbrush",
        title: "Color Theme",
        items: [...COLOR_THEMES],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    withColorTheme,
    withThemeByClassName({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
};
export default preview;
