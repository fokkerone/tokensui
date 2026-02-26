import type { Meta, StoryObj } from "@storybook/react";
import Hero1 from "./hero-1";
import Hero2 from "./hero-2";

const meta = {
  title: "Blocks/Marketing/Hero",
} satisfies Meta;

export default meta;

export const MarketingHero1: StoryObj = {
  render: () => <Hero1 />,
};

const blog_data = [
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/template/landing-page/ink/image-02.png",
    date: "January 20, 2026",
    blogTitle: "Build with Empathy for Better User Outcomes",
    description:
      "Understand user needs to create intuitive and lovable experiences.",
    author: "Allen Reilly",
    badge: "UI",
    authorLink: "#",
    blogLink: "#",
    categoryLink: "#",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/template/landing-page/ink/image-03.png",
    date: "May 20, 2025",
    blogTitle: "Write Code That Scales with Your Product",
    description:
      "Structure your projects for easier updates, faster growth, and bugs.",
    author: "Sara Wilkerson",
    badge: "Coding",
    authorLink: "#",
    blogLink: "#",
    categoryLink: "#",
  },
];

export const MarketingHero2: StoryObj = {
  render: () => <Hero2 blogdata={blog_data} />,
};
