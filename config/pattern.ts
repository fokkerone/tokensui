/**
 * Pattern config: Each entry maps to a component from the registry cache.
 * The examples for each component are loaded from registry/.cache/default/components/{cacheName}.json
 */

export type UiLibrary = "base";

export interface PatternComponentItem {
  /** URL slug: /pattern/{slug} */
  slug: string;
  /** Display title */
  title: string;
  /** SEO description for this component's pattern page */
  description: string;
  /** Cache file names per UI library (without .json). Omit a library if not available. */
  cache: {
    base: string[];
  };
  published: boolean;
  new?: boolean;
  /** Render examples in an iframe instead of direct rendering */
  iframe?: boolean;
  /** Tags for categorization and filtering */
  tags?: string[];
}

export interface PatternConfig {
  items: PatternComponentItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const patternConfig: PatternConfig = {
  seo: {
    title:
      "UI Patterns – Real-World Examples with Token UI Components & Blocks",
    description:
      "Discover ready-to-use UI patterns: dashboard layouts, forms, navigation, and more. Real-world examples built with Token UI Components and Blocks.",
    keywords: [
      "UI Pattern",
      "Design Pattern",
      "React Components",
      "Token UI",
      "UI Examples",
    ],
  },
  items: [
    // --- Core components ---
    {
      slug: "avatar",
      title: "Avatar",
      description:
        "Avatar patterns: profile pictures, fallbacks, badges, groups, indicators, and status displays.",
      cache: { base: ["avatar", "avatar-group"], },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "button",
      title: "Button",
      description:
        "Button patterns: variants, sizes, icons, loading states, groups, and interactive examples.",
      cache: { base: ["button"], },
      published: true,
      new: true,
      tags: ["Action"],
    },
    {
      slug: "button-group",
      title: "Button Group",
      description:
        "Button group patterns: attached, spaced, vertical, icon combos, pagination, and segmented controls.",
      cache: { base: ["button-group"], },
      published: true,
      new: true,
      tags: ["Action"],
    },
    {
      slug: "card",
      title: "Card",
      description:
        "Card patterns: content cards, media cards, interactive cards, and card layouts.",
      cache: { base: ["card"], },
      published: true,
      tags: ["Data Display", "Layout"],
    },
    {
      slug: "input",
      title: "Input",
      description:
        "Input patterns: text fields, search inputs, input groups, and form input variants.",
      cache: {
        base: ["input", "input-group"],
      },
      published: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "badge",
      title: "Badge",
      description:
        "Badge patterns: status badges, notification badges, and decorative badge styles.",
      cache: { base: ["badge"], },
      published: true,
      tags: ["Data Display"],
    },
    {
      slug: "dialog",
      title: "Dialog",
      description:
        "Dialog patterns: modals, confirmation dialogs, form dialogs, and alert dialogs.",
      cache: {
        base: ["dialog", "alert-dialog"],
      },
      published: true,
      tags: ["Overlay", "Feedback"],
    },
    {
      slug: "tabs",
      title: "Tabs",
      description:
        "Tab patterns: navigation tabs, content tabs, vertical tabs, and icon tabs.",
      cache: { base: ["tabs"], },
      published: true,
      tags: ["Navigation", "Layout"],
    },
    {
      slug: "select",
      title: "Select",
      description:
        "Select patterns: dropdowns, multi-select, searchable select, and combobox patterns.",
      cache: {
        base: ["select", "combobox"],
      },
      published: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "accordion",
      title: "Accordion",
      description:
        "Accordion patterns: FAQ sections, collapsible content, accordion menus, and expandable lists.",
      cache: {
        base: ["accordion", "accordion-menu"],
      },
      published: true,
      tags: ["Data Display", "Layout"],
    },

    {
      slug: "checkbox",
      title: "Checkbox",
      description:
        "Checkbox patterns: single checkboxes, checkbox groups, and form integration.",
      cache: { base: ["checkbox"], },
      published: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "tooltip",
      title: "Tooltip",
      description:
        "Tooltip patterns: hover tips, informational tooltips, and interactive tooltips.",
      cache: { base: ["tooltip"], },
      published: true,
      tags: ["Overlay", "Data Display"],
    },
    {
      slug: "progress",
      title: "Progress",
      description:
        "Progress patterns: loading bars, circular progress, steps, and status indicators.",
      cache: { base: ["progress"], },
      published: true,
      tags: ["Feedback"],
    },
    // --- Form & Input ---
    {
      slug: "alert",
      title: "Alert",
      description:
        "Alert patterns: info banners, warning messages, error alerts, and success notifications.",
      cache: { base: ["alert"], },
      published: true,
      new: true,
      tags: ["Feedback"],
    },
    {
      slug: "autocomplete",
      title: "Autocomplete",
      description:
        "Autocomplete patterns: search suggestions, type-ahead inputs, and filtered result lists.",
      cache: { base: ["autocomplete"], },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "field",
      title: "Field",
      description:
        "Field patterns: form fields with labels, descriptions, error messages, and validation states.",
      cache: { base: ["field"], },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "file-upload",
      title: "File Upload",
      description:
        "File upload patterns: drag-and-drop zones, file previews, progress indicators, and multi-file uploads.",
      cache: { base: ["file-upload"] },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "float",
      title: "Float",
      description:
        "Float patterns: notification counts on buttons, status dots on avatars, remove buttons on cards and all nine placements.",
      cache: { base: ["float"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "form",
      title: "Form",
      description:
        "Form patterns: login forms, registration forms, multi-step forms, and form validation.",
      cache: { base: ["form"], },
      published: true,
      new: true,
      tags: ["Form"],
    },
    {
      slug: "label",
      title: "Label",
      description:
        "Label patterns: form labels, required indicators, and accessible label-input pairs.",
      cache: { base: ["label"], },
      published: true,
      new: true,
      tags: ["Form"],
    },
    {
      slug: "number-field",
      title: "Number Field",
      description:
        "Number field patterns: numeric inputs, stepper controls, formatted numbers, and range inputs.",
      cache: { base: ["number-field"] },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "phone-input",
      title: "Phone Input",
      description:
        "Phone input patterns: international phone fields, country code selectors, and formatted phone numbers.",
      cache: { base: ["phone-input"], },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "radio-group",
      title: "Radio Group",
      description:
        "Radio group patterns: option selectors, card radios, button groups, and segmented controls.",
      cache: { base: ["radio-group"], },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "rating",
      title: "Rating",
      description:
        "Rating patterns: star ratings, emoji ratings, and interactive feedback controls.",
      cache: { base: ["rating"] },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "slider",
      title: "Slider",
      description:
        "Slider patterns: range sliders, volume controls, price ranges, and stepped sliders.",
      cache: { base: ["slider"], },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "switch",
      title: "Switch",
      description:
        "Switch patterns: toggle switches, settings toggles, labeled switches, and on/off controls.",
      cache: { base: ["switch"], },
      published: true,
      new: true,
      tags: ["Form", "Action"],
    },
    {
      slug: "textarea",
      title: "Textarea",
      description:
        "Textarea patterns: multi-line inputs, auto-resizing textareas, and rich text areas.",
      cache: { base: ["textarea"] },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "toggle",
      title: "Toggle",
      description:
        "Toggle patterns: toggle buttons, icon toggles, and pressed state controls.",
      cache: { base: ["toggle"], },
      published: true,
      new: true,
      tags: ["Action"],
    },
    {
      slug: "toggle-group",
      title: "Toggle Group",
      description:
        "Toggle group patterns: segmented controls, button groups, multi-select toggles, and option bars.",
      cache: { base: ["toggle-group"], },
      published: true,
      new: true,
      tags: ["Action", "Form"],
    },
    // --- Navigation ---
    {
      slug: "breadcrumb",
      title: "Breadcrumb",
      description:
        "Breadcrumb patterns: navigation trails, hierarchical paths, and page location indicators.",
      cache: { base: ["breadcrumb"], },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    {
      slug: "menu",
      title: "Menu",
      description:
        "Menu patterns: navigation menus, action menus, icon menus, and grouped menu items.",
      cache: { base: ["menu"] },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    {
      slug: "menubar",
      title: "Menubar",
      description:
        "Menubar patterns: application menubars, toolbar menus, and horizontal menu navigation.",
      cache: { base: ["menubar"], },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    {
      slug: "navigation-menu",
      title: "Navigation Menu",
      description:
        "Navigation menu patterns: mega menus, flyout menus, responsive nav, and multi-level navigation.",
      cache: {
        base: ["navigation-menu"],
      },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    {
      slug: "pagination",
      title: "Pagination",
      description:
        "Pagination patterns: page navigation, numbered pages, load more buttons, and infinite scroll triggers.",
      cache: { base: ["pagination"] },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    {
      slug: "sidebar",
      title: "Sidebar",
      description:
        "Sidebar patterns: app sidebars, collapsible navigation, dashboard sidebars, and sidebar layouts.",
      cache: { base: ["sidebar"], },
      published: true,
      new: true,
      iframe: true,
      tags: ["Navigation", "Layout"],
    },
    {
      slug: "stepper",
      title: "Stepper",
      description:
        "Stepper patterns: multi-step wizards, progress steps, numbered steps, and vertical steppers.",
      cache: { base: ["stepper"] },
      published: true,
      new: true,
      tags: ["Navigation", "Feedback"],
    },
    {
      slug: "toolbar",
      title: "Toolbar",
      description:
        "Toolbar patterns: action toolbars, formatting bars, icon toolbars, and grouped controls.",
      cache: { base: ["toolbar"] },
      published: true,
      new: true,
      tags: ["Navigation", "Action"],
    },
    {
      slug: "scroll-spy",
      title: "Scroll Spy",
      description:
        "Scroll spy patterns: active section tracking, table of contents, and scroll-based navigation highlights.",
      cache: { base: ["scrollspy"] },
      published: true,
      new: true,
      tags: ["Navigation"],
    },
    // --- Data Display ---
    {
      slug: "calendar",
      title: "Calendar",
      description:
        "Calendar patterns: date pickers, event calendars, date ranges, and scheduling views.",
      cache: { base: ["calendar"] },
      published: true,
      new: true,
      tags: ["Data Display", "Form"],
    },
    {
      slug: "carousel",
      title: "Carousel",
      description:
        "Carousel patterns: image sliders, content carousels, testimonial rotators, and gallery views.",
      cache: { base: ["carousel"], },
      published: true,
      new: true,
      tags: ["Data Display", "Media"],
    },
    {
      slug: "chart",
      title: "Chart",
      description:
        "Chart patterns: bar charts, line charts, pie charts, area charts, and data visualizations.",
      cache: { base: ["chart"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "code",
      title: "Code",
      description:
        "Code patterns: syntax highlighting, code blocks, inline code, and copy-to-clipboard examples.",
      cache: { base: ["code"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "data-grid",
      title: "Data Grid",
      description:
        "Data grid patterns: sortable tables, filterable data, paginated grids, and editable cells.",
      cache: { base: ["data-grid"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "date-picker",
      title: "Date Picker",
      description:
        "Date picker patterns: single date selection, date ranges, time pickers, and calendar inputs.",
      cache: { base: ["date-picker"] },
      published: true,
      new: true,
      tags: ["Form", "Input"],
    },
    {
      slug: "kanban",
      title: "Kanban",
      description:
        "Kanban patterns: task boards, drag-and-drop columns, project management, and workflow boards.",
      cache: { base: ["kanban"] },
      published: true,
      new: true,
      iframe: true,
      tags: ["Data Display", "Layout"],
    },
    {
      slug: "separator",
      title: "Separator",
      description:
        "Separator patterns: horizontal rules, vertical dividers, labeled separators, and section breaks.",
      cache: { base: ["separator"], },
      published: true,
      new: true,
      tags: ["Layout"],
    },
    {
      slug: "skeleton",
      title: "Skeleton",
      description:
        "Skeleton patterns: loading placeholders, content skeletons, card skeletons, and shimmer effects.",
      cache: { base: ["skeleton"], },
      published: true,
      new: true,
      tags: ["Feedback"],
    },
    {
      slug: "table",
      title: "Table",
      description:
        "Table patterns: data tables, sortable columns, striped rows, and responsive tables.",
      cache: { base: ["table"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "tree",
      title: "Tree",
      description:
        "Tree patterns: file explorers, nested lists, expandable trees, and hierarchical navigation.",
      cache: { base: ["tree"], },
      published: true,
      new: true,
      tags: ["Data Display", "Navigation"],
    },
    {
      slug: "kbd",
      title: "Kbd",
      description:
        "Keyboard shortcut patterns: key combinations, shortcut hints, and keyboard input displays.",
      cache: { base: ["kbd"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "aspect-ratio",
      title: "Aspect Ratio",
      description:
        "Aspect ratio patterns: responsive media containers, image wrappers, and video embeds with fixed ratios.",
      cache: { base: ["aspect-ratio"], },
      published: true,
      new: true,
      tags: ["Layout", "Media"],
    },
    {
      slug: "preview-card",
      title: "Preview Card",
      description:
        "Preview card patterns: link previews, content previews, and rich preview popups.",
      cache: { base: ["preview-card"] },
      published: true,
      new: true,
      tags: ["Data Display", "Overlay"],
    },
    {
      slug: "item",
      title: "Item",
      description:
        "Item patterns: list items, menu items, selectable items, and interactive list entries.",
      cache: { base: ["item"], },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "filters",
      title: "Filters",
      description:
        "Filter patterns: search filters, faceted navigation, filter chips, and filterable lists.",
      cache: { base: ["filters"] },
      published: true,
      new: true,
      tags: ["Data Display", "Form"],
    },
    // --- Overlay ---
    {
      slug: "collapsible",
      title: "Collapsible",
      description:
        "Collapsible patterns: expandable sections, show/hide content, and toggle panels.",
      cache: { base: ["collapsible"], },
      published: true,
      new: true,
      tags: ["Layout"],
    },
    {
      slug: "command",
      title: "Command",
      description:
        "Command patterns: command palettes, keyboard-driven menus, and search-driven actions.",
      cache: { base: ["command"], },
      published: true,
      new: true,
      tags: ["Overlay", "Navigation"],
    },
    {
      slug: "navbar",
      title: "Navbar",
      description:
        "Navbar patterns: navigation bars, menu items, and responsive headers.",
      cache: { base: ["navbar"], },
      published: true,
      iframe: true,
      new: true,
      tags: ["Overlay", "Navigation"],
    },
    {
      slug: "context-menu",
      title: "Context Menu",
      description:
        "Context menu patterns: right-click menus, contextual actions, and nested submenus.",
      cache: { base: ["context-menu"], },
      published: true,
      new: true,
      tags: ["Overlay", "Navigation"],
    },
    {
      slug: "drawer",
      title: "Drawer",
      description:
        "Drawer patterns: slide-in panels, side sheets, bottom drawers, and overlay navigation.",
      cache: { base: ["drawer"] },
      published: true,
      new: true,
      tags: ["Overlay", "Layout"],
    },
    {
      slug: "dropdown-menu",
      title: "Dropdown Menu",
      description:
        "Dropdown menu patterns: action menus, nested dropdowns, icon menus, and grouped options.",
      cache: { base: ["dropdown-menu"] },
      published: true,
      new: true,
      tags: ["Overlay", "Navigation"],
    },
    {
      slug: "hover-card",
      title: "Hover Card",
      description:
        "Hover card patterns: user profile previews, link previews, and rich hover popups.",
      cache: { base: ["hover-card"], },
      published: true,
      new: true,
      tags: ["Overlay", "Data Display"],
    },
    {
      slug: "popover",
      title: "Popover",
      description:
        "Popover patterns: floating content, info popups, action popovers, and form popovers.",
      cache: { base: ["popover"], },
      published: true,
      new: true,
      tags: ["Overlay"],
    },
    {
      slug: "sheet",
      title: "Sheet",
      description:
        "Sheet patterns: side panels, bottom sheets, settings panels, and overlay sheets.",
      cache: { base: ["sheet"], },
      published: true,
      new: true,
      tags: ["Overlay", "Layout"],
    },
    {
      slug: "resizable",
      title: "Resizable",
      description:
        "Resizable patterns: resizable panels, split views, and adjustable layout sections.",
      cache: { base: ["resizable"], },
      published: true,
      new: true,
      tags: ["Layout"],
    },
    {
      slug: "scroll-area",
      title: "Scroll Area",
      description:
        "Scroll area patterns: custom scrollbars, horizontal scrolling, and scrollable content areas.",
      cache: { base: ["scroll-area"], },
      published: true,
      new: true,
      tags: ["Layout"],
    },

    {
      slug: "meter",
      title: "Meter",
      description:
        "Meter patterns: value gauges, usage indicators, and bounded range displays.",
      cache: { base: ["meter"] },
      published: true,
      new: true,
      tags: ["Feedback", "Data Display"],
    },
    {
      slug: "sonner",
      title: "Sonner",
      description:
        "Sonner (toast) patterns: success toasts, error notifications, action toasts, and promise-based alerts.",
      cache: { base: ["sonner"] },
      published: true,
      new: true,
      tags: ["Feedback"],
    },
    {
      slug: "spinner",
      title: "Spinner",
      description:
        "Spinner patterns: loading spinners, button loaders, page spinners, and inline loading indicators.",
      cache: { base: ["spinner"], },
      published: true,
      new: true,
      tags: ["Feedback"],
    },
    {
      slug: "toast",
      title: "Toast",
      description:
        "Toast patterns: notification toasts, action toasts, stacked toasts, and auto-dismiss messages.",
      cache: { base: ["toast"] },
      published: true,
      new: true,
      tags: ["Feedback"],
    },
    {
      slug: "sortable",
      title: "Sortable",
      description:
        "Sortable patterns: drag-and-drop lists, reorderable items, and sortable grids.",
      cache: { base: ["sortable"] },
      published: true,
      new: true,
      tags: ["Action", "Layout"],
    },
    {
      slug: "cookie-law",
      title: "Cookie Law",
      description:
        "Cookie consent patterns: GDPR banners, cookie preference dialogs, and consent management.",
      cache: { base: ["cookielaw"] },
      published: true,
      new: true,
      iframe: true,
      tags: ["Overlay", "Feedback", "Form", "cookie"],
    },
    // --- Animation & Effects ---
    {
      slug: "marquee",
      title: "Marquee",
      description:
        "Marquee patterns: scrolling text, infinite scroll animations, and ticker displays.",
      cache: { base: ["marquee"] },
      published: true,
      new: true,
      tags: ["Animation"],
    },
    {
      slug: "counting-number",
      title: "Counting Number",
      description:
        "Counting number patterns: animated counters, number transitions, and statistics displays.",
      cache: { base: ["counting-number"] },
      published: true,
      new: true,
      tags: ["Animation", "Data Display"],
    },
    {
      slug: "sliding-number",
      title: "Sliding Number",
      description:
        "Sliding number patterns: digit rollers, animated value changes, and slot machine effects.",
      cache: { base: ["sliding-number"] },
      published: true,
      new: true,
      tags: ["Animation", "Data Display"],
    },
    {
      slug: "shimmering-text",
      title: "Shimmering Text",
      description:
        "Shimmering text patterns: glow effects, animated text highlights, and attention-grabbing text.",
      cache: { base: ["shimmering-text"] },
      published: true,
      new: true,
      tags: ["Animation"],
    },
    {
      slug: "text-reveal",
      title: "Text Reveal",
      description:
        "Text reveal patterns: scroll-triggered text, fade-in text, and animated text appearances.",
      cache: { base: ["text-reveal"] },
      published: true,
      new: true,
      tags: ["Animation"],
    },
    {
      slug: "typing-text",
      title: "Typing Text",
      description:
        "Typing text patterns: typewriter effects, character-by-character animation, and cursor blink.",
      cache: { base: ["typing-text"] },
      published: true,
      new: true,
      tags: ["Animation"],
    },
    {
      slug: "word-rotate",
      title: "Word Rotate",
      description:
        "Word rotate patterns: rotating headlines, cycling text, and animated word swaps.",
      cache: { base: ["word-rotate"] },
      published: true,
      new: true,
      tags: ["Animation"],
    },
    {
      slug: "video-text",
      title: "Video Text",
      description:
        "Video text patterns: text over video, video backgrounds with overlays, and cinematic text.",
      cache: { base: ["video-text"] },
      published: true,
      new: true,
      tags: ["Animation", "Media"],
    },
    // --- Media & Decorative ---
    {
      slug: "clock-widget",
      title: "Clock Widget",
      description:
        "Clock widget patterns: digital clocks, analog clocks, timers, and countdown displays.",
      cache: { base: ["clock-widget"] },
      published: true,
      new: true,
      tags: ["Data Display"],
    },
    {
      slug: "meshball",
      title: "Meshball",
      description:
        "3D network globe visualization with depth-aware nodes, glassmorphic overlays, and continuous rotation.",
      cache: { base: ["meshball"] },
      published: true,
      new: true,
      tags: ["Animation", "Data Display"],
    },
    {
      slug: "gradient-background",
      title: "Gradient Background",
      description:
        "Gradient background patterns: mesh gradients, animated gradients, and decorative backgrounds.",
      cache: { base: ["gradient-background"] },
      published: true,
      new: true,
      tags: ["Media", "Animation"],
    },
    {
      slug: "grid-background",
      title: "Grid Background",
      description:
        "Grid background patterns: dot grids, line grids, and patterned background effects.",
      cache: { base: ["grid-background"] },
      published: true,
      new: true,
      tags: ["Media"],
    },
    {
      slug: "hover-background",
      title: "Hover Background",
      description:
        "Hover background patterns: interactive backgrounds, cursor-following effects, and hover animations.",
      cache: { base: ["hover-background"] },
      published: true,
      new: true,
      tags: ["Media", "Animation"],
    },
    {
      slug: "github-button",
      title: "GitHub Button",
      description:
        "GitHub button patterns: star buttons, fork buttons, and social proof integrations.",
      cache: { base: ["github-button"] },
      published: true,
      new: true,
      tags: ["Action"],
    },
    {
      slug: "svg-text",
      title: "SVG Text",
      description:
        "SVG text patterns: scalable text, path text, animated SVG typography, and decorative text.",
      cache: { base: ["svg-text"] },
      published: true,
      new: true,
      tags: ["Media", "Animation"],
    },
    {
      slug: "infinite-side-carousel",
      title: "Infinite Side Carousel",
      description:
        "Infinite carousel patterns: continuous scrolling carousels, side-scrolling galleries, and loop sliders.",
      cache: { base: ["infinitesidecarousel"] },
      published: true,
      new: true,
      iframe: true,
      tags: ["Media", "Animation"],
    },
  ],
};
