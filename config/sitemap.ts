import { FooterNavItem, MainNavItem, SidebarNavItem } from "./types";

export interface SitemapConfig {
  mainNav: MainNavItem[];
  docsNav: SidebarNavItem[];
  footerNav: FooterNavItem[];
}

export const sitemapConfig: SitemapConfig = {
  mainNav: [
    {
      title: "Components",
      href: "/ui",
      description:
        "Browse and explore the complete collection of Token UI components with live examples and code snippets.",
    },

    {
      title: "Blocks",
      href: "/blocks",
      description:
        "Pre-built UI blocks and page templates that showcase Token UI components in real-world layouts.",
    },
    {
      title: "Pattern",
      href: "/pattern",
      description:
        "Real-world UI patterns combining Token UI components and blocks into practical, ready-to-use layouts.",
    },
    {
      title: "Docs",
      href: "/docs",
      description:
        "Comprehensive documentation covering installation, theming, and advanced usage patterns.",
    },
    {
      title: "LLM Wiki",
      href: "/wiki",
      description:
        "Every component with API, design tokens, docs, examples, source code and change history, also as Markdown for LLMs.",
    },

    // {
    //   title: 'Examples',
    //   href: '/examples',
    //   description: 'Discover applications and websites built using Token UI components for inspiration.',
    // },
  ],
  docsNav: [
    {
      title: "Getting Started",
      items: [
        {
          title: "Token UI Docs Introduction",
          href: "/docs",
          description:
            "Get started with Token UI - a comprehensive React component library designed for modern web applications.",
        },
        {
          title: "Token UI Installation",
          href: "/docs/installation",
          description:
            "Step-by-step guide to install Token UI in your React project with npm, yarn, or pnpm.",
        },
        {
          title: "Registry",
          href: "/docs/registry",
          description: "Learn how to use the Token UI Registry with shadcn/ui.",
        },
        {
          title: "MCP",
          href: "/docs/mcp",
          description:
            "Learn how to use the shadcn MCP(Model Context Protocol) with Token UI",
        },
        {
          title: "Theming",
          href: "/docs/theming",
          description:
            "Customize Token UI components with CSS variables, Tailwind CSS, or your preferred styling solution.",
        },
        {
          title: "AI-Assisted Theming",
          href: "/docs/design-ai",
          description:
            "Use a design.md file as a natural-language brand spec. An AI reads it and writes every token file and theme override for you.",
        },
        {
          title: "design.md Reference",
          href: "/docs/design-md",
          description:
            "Complete specification of the design.md format — every section, field, and example value explained with a full production example.",
        },
        {
          title: "AI Theme Generation",
          href: "/docs/ai-theme-generation",
          description:
            "End-to-end walkthrough: write a design.md for a real brand, run the AI prompt, review every generated file, and see the result.",
        },
        {
          title: "Dark mode",
          href: "/docs/dark-mode",
          description:
            "Implement automatic dark mode switching with Token UI components using next-themes or custom solutions.",
        },
        {
          title: "RTL",
          href: "/docs/rtl",
          description:
            "Enable right-to-left language support for Token UI components in Arabic, Hebrew, and other RTL languages.",
        },
        {
          title: "References",
          href: "/docs/references",
          description:
            "3rd-party component libraries and tool used to build Token UI.",
        },
        {
          title: "Changelog",
          changelog: true,
          href: "/docs/changelog",
          description:
            "Detailed changelog tracking new features, bug fixes, and breaking changes across Token UI versions.",
        },
        {
          title: "llms.txt",
          href: "/llms.txt",
          external: true,
          description:
            "Structured data file for AI assistants and language models to understand Token UI components.",
        },
      ],
    },
    // {
    //   title: "Base UI",
    //   items: [
    //     {
    //       title: "Button",
    //       href: "/docs/button",
    //       description:
    //         "A button component that can be rendered as another tag or focusable when disabled.",
    //     },
    //     {
    //       title: "Accordion",
    //       href: "/docs/accordion",
    //       description:
    //         "A button component that can be rendered as another tag or focusable when disabled.",
    //     },

    //     {
    //       title: "Alert Dialog",
    //       href: "/docs/alert-dialog",
    //       description: "A dialog that requires user response to proceed.",
    //     },
    //     {
    //       title: "Autocomplete",
    //       href: "/docs/autocomplete",
    //       description: "An input that suggests options as you type.",
    //     },
    //     {
    //       title: "Avatar",
    //       href: "/docs/avatar",
    //       description:
    //         "User image component with fallback initials, status indicators, and customizable sizing.",
    //     },
    //     {
    //       title: "Badge",
    //       href: "/docs/badge",
    //       description:
    //         "A customizable badge component built with Base UI and useRender hook for composition.",
    //     },
    //     {
    //       title: "Breadcrumb",
    //       href: "/docs/breadcrumb",
    //       description:
    //         "Navigation trail showing current page location with customizable separators and responsive design.",
    //     },
    //     {
    //       title: "Checkbox",
    //       href: "/docs/checkbox",
    //       description:
    //         "A control that allows the user to toggle between checked and not checked.",
    //     },
    //     {
    //       title: "Collapsible",
    //       href: "/docs/collapsible",
    //       description:
    //         "An interactive component that expands/collapses a panel.",
    //     },

    //     {
    //       title: "Combobox",
    //       href: "/docs/combobox",
    //       description:
    //         "A filterable select input that allows users to choose from predefined options. Built on top of Base UI Combobox component with shadcn styling.",
    //     },

    //     {
    //       title: "Dialog",
    //       href: "/docs/dialog",
    //       description:
    //         "A modal overlay that captures focus and requires user interaction before dismissing or continuing.",
    //     },
    //     {
    //       title: "Inputsdsds",
    //       href: "/docs/input",
    //       description:
    //         "A form input field with support for input groups, number input spinners, date input, date time input, time inputs, and more.",
    //     },

    //     {
    //       title: "Input Group",
    //       href: "/docs/input-group",
    //       description: "Add addons, buttons, and helper content to inputs.",
    //     },

    //     {
    //       title: "Menu",
    //       href: "/docs/menu-base",
    //       description:
    //         "A menu component with support for nested items, keyboard navigation, and customizable styling.",
    //     },

    //     {
    //       title: "Menubar",
    //       href: "/docs/menubar",
    //       description:
    //         "A horizontal menu bar with keyboard navigation. Built on top of Base UI Menubar component with shadcn styling.",
    //     },

    //     {
    //       title: "Meter",
    //       href: "/docs/meter-base",
    //       description:
    //         "A meter component for displaying values within a known range, built with Base UI components.",
    //     },
    //     {
    //       title: "Navigation Menu",
    //       href: "/docs/navigation-menu",
    //       description:
    //         "A navigation menu component with keyboard navigation and accessibility features. Built on top of Base UI Navigation Menu component  .",
    //     },
    //     {
    //       title: "Number Field",
    //       href: "/docs/number-field-base",
    //       description:
    //         "A number input component with increment/decrement controls and validation. Built on top of Base UI Number Field component.",
    //     },
    //     {
    //       title: "Phone Input",
    //       href: "/docs/phone-input",
    //       description:
    //         "A phone number input component with country selection and validation. Built on top of Base UI components with react-phone-number-input.",
    //     },
    //     {
    //       title: "Popover",
    //       href: "/docs/popover",
    //       description:
    //         "A floating panel that appears on demand. Built on top of Base UI Popover component with shadcn styling.",
    //     },
    //     {
    //       title: "Preview Card",
    //       href: "/docs/preview-card-base",
    //       description:
    //         "A preview card component for displaying content with hover effects and interactive states. Built on top of Base UI Preview Card component.",
    //     },
    //     {
    //       title: "Progress",
    //       href: "/docs/progress",
    //       description:
    //         "A progress bar component for displaying task completion status. Built on top of Base UI Progress component.",
    //     },
    //     {
    //       title: "Radio Group",
    //       href: "/docs/radio-group",
    //       description:
    //         "A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time. Built on top of Base UI Radio Group component.",
    //     },

    //     {
    //       title: "Scroll Area",
    //       href: "/docs/scroll-area",
    //       description:
    //         "A component that provides a scrollable area with custom scrollbars, built with Base UI components.",
    //     },

    //     {
    //       title: "Select",
    //       href: "/docs/select",
    //       description:
    //         "A component that provides a select dropdown with customizable options, built with Base UI components.",
    //     },

    //     {
    //       title: "Separator",
    //       href: "/docs/separator",
    //       description:
    //         "A component that provides a visual separator between content sections, built with Base UI components.",
    //     },
    //     {
    //       title: "Sheet",
    //       href: "/docs/sheet",
    //       description:
    //         "A slide-out panel component that displays content from the side of the screen, built with Base UI components.",
    //     },
    //     {
    //       title: "Slider",
    //       href: "/docs/slider",
    //       description:
    //         "A slider component for selecting values within a range. Built on top of Base UI Slider component.",
    //     },
    //     {
    //       title: "Switch",
    //       href: "/docs/switch",
    //       description:
    //         "A switch component for toggling between two states. Built on top of Base UI Switch component.",
    //     },
    //     {
    //       title: "Tabs",
    //       href: "/docs/tabs",
    //       description:
    //         "A tabs component for switching between different views or sections. Built on top of Base UI Tabs component.",
    //     },
    //     {
    //       title: "Toast",
    //       href: "/docs/toast-base",
    //       description:
    //         "A toast component for displaying brief messages to the user. Built on top of Base UI Toast component.",
    //     },
    //     {
    //       title: "Toggle",
    //       href: "/docs/toggle",
    //       description:
    //         "A toggle component for switching between two states. Built on top of Base UI Toggle component.",
    //     },
    //     {
    //       title: "Toggle Group",
    //       href: "/docs/toggle-group",
    //       description:
    //         "A set of two-state buttons that can be toggled on or off. Built on top of Base UI Toggle Group component.",
    //     },
    //     {
    //       title: "Toolbar",
    //       href: "/docs/toolbar-base",
    //       description:
    //         "A flexible toolbar component for organizing actions and controls. Built on top of Base UI Toolbar component with comprehensive styling.",
    //     },
    //     {
    //       title: "Tooltip",
    //       href: "/docs/tooltip",
    //       description:
    //         "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it. Built on top of Base UI Tooltip component with shadcn styling.",
    //     },
    //   ],
    // },
    {
      title: "Components",
      items: [
        {
          title: "Accordion",
          href: "/docs/accordion",
          tags: [],
          description:
            "Displays collapsible content sections with smooth animations and keyboard navigation support.",
        },
        {
          title: "Accordion Menu",
          href: "/docs/accordion-menu",
          tags: [],
          description:
            "Navigation component with expandable sections, perfect for sidebar menus and hierarchical navigation.",
        },
        {
          title: "Alert",
          href: "/docs/alert",
          tags: [],
          description:
            "Display contextual feedback messages with multiple variants including success, warning, error, and info states.",
        },
        {
          title: "Alert Dialog",
          href: "/docs/alert-dialog",
          tags: [],
          description:
            "Modal dialog that interrupts user workflow to deliver important messages requiring immediate attention.",
        },
        {
          title: "Aspect Ratio",
          href: "/docs/aspect-ratio",
          tags: [],
          description:
            "A component that maintains a consistent aspect ratio for its content, useful for responsive designs and media elements.",
        },
        {
          title: "Avatar",
          href: "/docs/avatar",
          tags: [],
          description:
            "User image component with fallback initials, status indicators, and customizable sizing.",
        },
        {
          title: "Avatar Group",
          href: "/docs/avatar-group",
          tags: ["animated"],
          description:
            "Multiple user avatar display with overlap animations, hover effects, and customizable stacking patterns.",
        },
        {
          title: "Badge",
          href: "/docs/badge",
          tags: [],
          description:
            "Small status indicator for notifications, counts, and labels with multiple color variants and sizes.",
        },
        {
          title: "Breadcrumb",
          href: "/docs/breadcrumb",
          tags: [],
          description:
            "Navigation trail showing current page location with customizable separators and responsive design.",
        },
        {
          title: "Button",
          href: "/docs/button",
          tags: [],
          description:
            "Interactive element with multiple variants, sizes, and states for user actions and form submissions.",
        },
        {
          title: "Button Group",
          href: "/docs/button-group",
          tags: [],
          description:
            "Groups multiple buttons together with shared borders, consistent sizing, and horizontal or vertical orientation.",
        },
        {
          title: "Calendar",
          href: "/docs/calendar",
          tags: [],
          description:
            "Interactive date picker with month navigation, date selection, and customizable date ranges for scheduling interfaces.",
        },
        {
          title: "Card",
          href: "/docs/card",
          tags: [],
          description:
            "Flexible container component for displaying content with headers, footers, and customizable layouts.",
        },
        {
          title: "Carousel",
          href: "/docs/carousel",
          tags: [],
          description:
            "Image gallery and content slider with touch gestures, autoplay, and customizable navigation controls.",
        },
        {
          title: "Chart",
          href: "/docs/chart",
          tags: [],
          description:
            "Data visualization component built on Recharts with support for line, bar, pie, and area charts.",
        },
        {
          title: "Checkbox",
          href: "/docs/checkbox",
          tags: [],
          description:
            "Form input for multiple selections with indeterminate state, custom styling, and accessibility features.",
        },
        {
          title: "Clock Widget",
          href: "/docs/clock-widget",
          tags: ["animated"],
          description:
            "Animated clock widget with smooth hand movements, customizable styles, and real-time display.",
        },
        {
          title: "Collapsible",
          href: "/docs/collapsible",
          tags: [],
          description:
            "Content that can be shown or hidden with smooth animations and keyboard accessibility.",
        },
        {
          title: "Combobox",
          href: "/docs/combobox",
          tags: [],
          description:
            "Searchable select input combining text input with dropdown list for enhanced user selection experience.",
        },
        {
          title: "Command",
          href: "/docs/command",
          tags: [],
          description:
            "Command palette interface with search, keyboard navigation, and customizable command execution.",
        },
        {
          title: "Context Menu",
          href: "/docs/context-menu",
          tags: [],
          description:
            "Right-click menu that appears at cursor position with customizable actions and keyboard shortcuts.",
        },
        {
          title: "Counting Number",
          href: "/docs/counting-number",
          tags: ["animated"],
          description:
            "Animated number counter with easing functions, duration control, and smooth incremental transitions.",
        },
        {
          title: "Data Grid",
          href: "/docs/data-grid",
          update: true,
          tags: [],
          description:
            "Advanced managed table component build with TanStack Table with sorting, filtering, pagination, and row selection for complex data management.",
        },
        {
          title: "Date Picker",
          href: "/docs/date-picker",
          tags: [],
          description:
            "Calendar interface for date selection with range picking, keyboard navigation, and localization support.",
        },
        {
          title: "Dialog",
          href: "/docs/dialog",
          tags: [],
          description:
            "Modal overlay that captures focus and requires user interaction before dismissing or continuing.",
        },
        {
          title: "Drawer",
          href: "/docs/drawer",
          tags: [],
          description:
            "Slide-out panel component that appears from the side with overlay and customizable positioning.",
        },
        {
          title: "Dropdown Menu",
          href: "/docs/dropdown-menu",
          tags: [],
          description:
            "Action menu that appears below a trigger with keyboard navigation and submenu support.",
        },
        {
          title: "Field",
          href: "/docs/field",
          tags: [],
          description:
            "A form field component that provides a consistent layout for labels, inputs, and error messages.",
        },
        {
          title: "File Upload",
          href: "/docs/file-upload",
          tags: [],
          description:
            "Drag-and-drop file upload component with progress indicators, file validation, and multiple file support.",
        },
        {
          title: "Filters",
          href: "/docs/filters",
          new: true,
          tags: [],
          description:
            "Filters component with multiple filter types, operators, and visual indicators for data filtering.",
        },
        {
          title: "Float",
          href: "/docs/float",
          new: true,
          tags: [],
          description:
            "Pins a count badge, status dot or remove button to a corner or edge of its parent, centred so half of it hangs outside.",
        },
        {
          title: "Form",
          href: "/docs/form",
          tags: [],
          description:
            "Form container with built-in validation, error handling, and integration with popular form libraries.",
        },
        {
          title: "GitHub Button",
          href: "/docs/github-button",
          tags: ["animated"],
          description:
            "Interactive GitHub repository button with hover animations, star counts, and social integration features.",
        },
        {
          title: "Gradient Background",
          href: "/docs/gradient-background",
          tags: ["animated"],
          description:
            "Animated gradient backgrounds with color transitions, movement effects, and customizable gradient patterns.",
        },
        {
          title: "Grid Background",
          href: "/docs/grid-background",
          tags: ["animated"],
          description:
            "Animated grid patterns with customizable spacing, movement effects, and dynamic grid line animations.",
        },
        {
          title: "Hover Background",
          href: "/docs/hover-background",
          tags: ["animated"],
          description:
            "Interactive backgrounds that respond to mouse movement, hover states, and cursor position with dynamic effects.",
        },
        {
          title: "Hover Card",
          href: "/docs/hover-card",
          tags: [],
          description:
            "Contextual information panel that appears on hover with customizable delay and positioning.",
        },
        {
          title: "Infinite Side Carousel",
          href: "/docs/infinitesidecarousel",
          tags: ["animated"],
          description:
            "Infinite side-scrolling carousel with smooth animations, responsive design, and customizable item spacing.",
        },
        {
          title: "Input",
          href: "/docs/input",
          update: true,
          tags: [],
          description:
            "Text input field with validation states, error messages, and customizable styling options.",
        },
        {
          title: "Input Group",
          href: "/docs/input-group",
          update: true,
          tags: [],
          description: "Add addons, buttons, and helper content to inputs.",
        },
        {
          title: "Item",
          href: "/docs/item",
          update: true,
          tags: [],
          description:
            "A versatile component for displaying content with media, title, description, and actions.",
        },
        {
          title: "Kanban",
          href: "/docs/kanban",
          tags: [],
          description:
            "Project management board with draggable cards, customizable columns, and real-time updates.",
        },
        {
          title: "Kbd",
          href: "/docs/kbd",
          tags: [],
          description:
            "Keyboard key indicator component for displaying keyboard shortcuts and key combinations.",
        },
        {
          title: "Label",
          href: "/docs/label",
          tags: [],
          description:
            "Form field label with automatic association to inputs and screen reader accessibility.",
        },
        {
          title: "Marquee",
          href: "/docs/marquee",
          tags: ["animated"],
          description:
            "Scrolling text and content display with customizable speed, direction, and seamless loop animations.",
        },
        {
          title: "Menubar",
          href: "/docs/menubar",
          tags: [],
          description:
            "Application menu bar with nested menus, keyboard shortcuts, and cross-platform behavior.",
        },
        {
          title: "Navbar",
          href: "/docs/navbar",
          tags: [],
          description:
            "Fixed navigation bar with support for branding, links, and user menu.",
        },
        {
          title: "Navigation Menu",
          href: "/docs/navigation-menu",
          tags: [],
          description:
            "Website navigation with dropdown menus, keyboard navigation, and responsive mobile behavior.",
        },
        {
          title: "Pagination",
          href: "/docs/pagination",
          tags: [],
          description:
            "Navigate through large datasets with page numbers, previous/next buttons, and customizable page sizes.",
        },
        {
          title: "Popover",
          href: "/docs/popover",
          tags: [],
          description:
            "Floating content panel anchored to a trigger with customizable positioning and collision detection.",
        },
        {
          title: "Progress",
          href: "/docs/progress",
          tags: [],
          description:
            "Visual indicator showing task completion status with customizable appearance and animation.",
        },
        {
          title: "Radio Group",
          href: "/docs/radio-group",
          tags: [],
          description:
            "Single-choice selection group with keyboard navigation and proper form association.",
        },
        {
          title: "Rating",
          href: "/docs/rating",
          tags: [],
          description:
            "Interactive star rating component for collecting user feedback with half-star support and custom icons.",
        },
        {
          title: "Resizable",
          href: "/docs/resizable",
          tags: [],
          description:
            "Component that allows resizing of elements with mouse, keyboard or touch interactions.",
        },
        {
          title: "Scroll Area",
          href: "/docs/scroll-area",
          tags: [],
          description:
            "Custom scrollable container with styled scrollbars and smooth scrolling behavior.",
        },
        {
          title: "Scrollspy",
          href: "/docs/scrollspy",
          tags: [],
          description:
            "Navigation component that highlights menu items based on scroll position for long-form content.",
        },
        {
          title: "Select",
          href: "/docs/select",
          tags: [],
          description:
            "Dropdown selection component with search, keyboard navigation, and customizable options.",
        },
        {
          title: "Separator",
          href: "/docs/separator",
          tags: [],
          description:
            "Visual divider element with screen reader accessibility and customizable orientation.",
        },
        {
          title: "Sheet",
          href: "/docs/sheet",
          tags: [],
          description:
            "Slide-out panel component with customizable positioning, animations, and overlay behavior.",
        },
        {
          title: "Shimmering Text",
          href: "/docs/shimmering-text",
          tags: ["animated"],
          description:
            "Shimmer effect animation with customizable gradient colors, animation speed, and shimmer direction.",
        },
        {
          title: "Sidebar",
          href: "/docs/sidebar",
          tags: [],
          description:
            "Sidebar component for displaying navigation and other content.",
        },
        {
          title: "Skeleton",
          href: "/docs/skeleton",
          tags: [],
          description:
            "Placeholder loading component with customizable appearance and animation.",
        },
        {
          title: "Slider",
          href: "/docs/slider",
          tags: [],
          description:
            "Range input control with customizable steps, marks, and keyboard accessibility.",
        },
        {
          title: "Sliding Number",
          href: "/docs/sliding-number",
          tags: ["animated"],
          description:
            "Smooth number transitions with vertical sliding animations and customizable slide direction effects.",
        },
        {
          title: "Sonner",
          href: "/docs/sonner",
          tags: [],
          description:
            "Toast notification system with multiple positions, types, and customizable animations.",
        },
        {
          title: "Sortable",
          href: "/docs/sortable",
          tags: [],
          description:
            "Drag-and-drop list reordering with visual feedback and keyboard accessibility support.",
        },
        {
          title: "Spinner",
          href: "/docs/spinner",
          tags: [],
          description:
            "Loading indicator with customizable size, color, and animation speed.",
        },
        {
          title: "SVG Text",
          href: "/docs/svg-text",
          tags: ["animated"],
          description:
            "Animated SVG text with path drawing effects, morphing transitions, and vector-based animations.",
        },
        {
          title: "Switch",
          href: "/docs/switch",
          tags: [],
          description:
            "Toggle control for on/off states with smooth animations and keyboard accessibility.",
        },
        {
          title: "Table",
          href: "/docs/table",
          tags: [],
          description:
            "Data table with sorting, filtering, and responsive design for structured information display.",
        },
        {
          title: "Tabs",
          href: "/docs/tabs",
          tags: [],
          description:
            "Tabbed interface for organizing content with keyboard navigation and customizable styling.",
        },
        {
          title: "Text Reveal",
          href: "/docs/text-reveal",
          tags: ["animated"],
          description:
            "Text reveal animations triggered by scroll position with intersection observer and customizable reveal effects.",
        },
        {
          title: "Textarea",
          href: "/docs/textarea",
          tags: [],
          description:
            "Multi-line text input component with auto-resize, character counting, and validation support.",
        },
        {
          title: "Toggle",
          href: "/docs/toggle",
          tags: [],
          description:
            "Two-state button control for toggling features with customizable pressed and unpressed states.",
        },
        {
          title: "Toggle Group",
          href: "/docs/toggle-group",
          tags: [],
          description:
            "Group of toggle buttons with shared state management and single or multiple selection modes.",
        },
        {
          title: "Tooltip",
          href: "/docs/tooltip",
          tags: [],
          description:
            "Contextual hint that appears on hover or focus with customizable positioning and delay.",
        },
        {
          title: "Tree",
          href: "/docs/tree",
          tags: [],
          description:
            "Hierarchical data display with expandable nodes, keyboard navigation, and customizable icons.",
        },
        {
          title: "Typing Text",
          href: "/docs/typing-text",
          tags: ["animated"],
          description:
            "Typewriter animation effect with customizable typing speed, cursor blinking, and character-by-character reveal.",
        },
        {
          title: "Video Text",
          href: "/docs/video-text",
          tags: ["animated"],
          description:
            "Video-based text effects using mask overlays and dynamic animations for immersive visual experiences.",
        },
        {
          title: "Word Rotate",
          href: "/docs/word-rotate",
          tags: ["animated"],
          description:
            "Rotating text animation that cycles through multiple words with smooth transitions and customizable timing.",
        },
      ],
    },
    {
      title: "AI",
      items: [
        {
          title: "Subagent",
          href: "/docs/subagent",
          new: true,
          tags: ["ai"],
          description:
            "A subagent's run as one line in a chat reply, opening onto the calls it made and the report it brought back.",
        },
        {
          title: "Tool",
          href: "/docs/tool",
          new: true,
          tags: ["ai"],
          description:
            "Each tool call an agent makes as one line: running, ran, failed or denied, opening onto its output.",
        },
        {
          title: "Trace",
          href: "/docs/trace",
          new: true,
          tags: ["ai"],
          description:
            "One line per step an AI agent takes, such as a search, a file read or a command, that can open onto its output.",
        },
      ],
    },
  ],
  footerNav: [
    {
      title: "Github",
      icon: "github",
      href: "#github",
      description:
        "A high-quality React github component for building user interfaces.",
    },
    {
      title: "X",
      icon: "twitter",
      href: "#twitter",
      description:
        "A high-quality React x component for building user interfaces.",
    },
  ],
};
