import { Icons } from "@/components/icons";

export interface NavItem {
  title: string;
  description?: string;
  href?: string;
  soon?: boolean;
  disabled?: boolean;
  new?: boolean;
  update?: boolean;
  external?: boolean;
  icon?: keyof typeof Icons;
  label?: string;
  premium?: boolean;
  changelog?: boolean;
  popular?: boolean;
  highlight?: NavItemHighlight;
  tags?: string[];
}

export type NavItemHighlight = {
  order?: number;
  examples: string[];
};

export interface NavItemWithChildren extends NavItem {
  items?: NavItemWithChildren[];
  children?: NavItemWithChildren[];
}

export type MainNavItem = NavItem;

export type FooterNavItem = NavItem;

export type SidebarNavItem = NavItemWithChildren;

export interface BlockPrimaryCategory {
  title: string;
  default?: boolean;
  slug: string;
  description?: string;
  published?: boolean;
  keywords?: string[];
  new?: boolean;
  sub?: BlockSecondaryCategory[];
}
export interface BlockSecondaryCategory {
  title: string;
  slug: string;
  new?: boolean;
  paid?: boolean;
  default?: boolean;
  published?: boolean;
  description?: string;
  keywords?: string[];
  blocks: BlockItem[];
}

export interface BlockItem {
  slug: string;
  path?: string;
  relativePath?: string;
  published: boolean;
  paid?: boolean;
  new?: boolean;
  previewHeight?: number | "auto";
  iframe?: boolean;
  name?: string;
  filename?: string;
  code?: string;
  highlightedCode?: string;
  description?: string;
  keywords?: string[];
}

export type BlocksConfig = BlockPrimaryCategory[];

export interface ExamplePreviewProps {
  path: string;
  iframe?: boolean;
  previewHeight?: number;
}

export interface ExampleCodesProps {
  name: string;
}

export interface ComponentExamples {
  [name: string]: {
    code: string;
    highlightedCode: string;
  };
}

export interface ComponentCode {
  [name: string]: {
    code: string;
    highlightedCode: string;
  };
}

export type PreviewMode = "layout" | "block";
