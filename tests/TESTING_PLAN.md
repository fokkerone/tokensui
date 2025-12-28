# Visual Regression Testing Plan - toui.dev

This document outlines the comprehensive testing plan for all UI components and blocks on toui.dev.

## 📋 Overview

We use Playwright for automated screenshot testing to ensure visual consistency across:

- **Light and Dark modes**
- **Radix UI and Base UI implementations**
- **All component variants**

## 🎯 Screenshot Strategy

### Element-Based Screenshots

Screenshots are captured **only for elements** with the `data-regression="shot"` attribute, not full pages. This provides:

- Focused, component-specific screenshots
- Faster test execution
- Smaller file sizes
- Better visual regression detection

### File Organization

Screenshots are organized by:

1. **Page slug** (e.g., `accordion`, `button`, `data-grid`)
2. **Variant name** (from h3 heading above the component)
3. **Theme** (`light` or `dark`)
4. **UI Library** (`radix` or `base`)

**Path structure:**

```
public/retest/{slug}/{variant}-{theme}-{library}.png
```

**Examples:**

```
public/retest/accordion/default-light-radix.png
public/retest/accordion/default-dark-radix.png
public/retest/accordion/solid-light-base.png
public/retest/button/default-light-radix.png
public/retest/button/with-icon-dark-base.png
```

## ✅ Current Status

### Automated Test Coverage

All component documentation pages are now covered by automated screenshot tests:

**Test file:** `tests/components-screenshots.spec.ts`

**Components tested:**

- accordion, accordion-menu, alert, alert-dialog
- avatar, avatar-group, badge
- base-autocomplete, base-input, base-menu, base-meter
- base-number-field, base-preview-card, base-toast, base-toolbar
- breadcrumb, button, calendar, card, carousel, chart
- checkbox, code, collapsible, combobox, command, context-menu
- counting-number, data-grid, date-picker, dialog, drawer
- dropdown-menu, field, file-upload, filters, form
- github-button, gradient-background, grid-background
- hover-background, hover-card, input, kanban, kbd, label
- marquee, menubar, navigation-menu, pagination, phone-input
- popover, progress, radio-group, rating, resizable
- scroll-area, scrollspy, select, separator, sheet
- shimmering-text, skeleton, slider, sliding-number
- sonner, sortable, stepper, svg-text, switch, table
- tabs, text-reveal, textarea, toggle, toggle-group
- tooltip, tree, typing-text, video-text, word-rotate

**Each component is tested in:**

- Light mode (Radix UI)
- Dark mode (Radix UI)
- Light mode (Base UI)
- Dark mode (Base UI)

---

## 📦 Components Testing Plan

### Priority 1 - Core Interactive Components

#### 1. Data Grid (Highest Priority)

**URL:** `/docs/data-grid`
**Variants:** 21 examples

- Default, Cell Border, Dense Table, Light, Striped
- Auto Width, Row Selection, Expandable Row
- Column Icons, Sortable Columns, Movable Columns
- Draggable Columns, Draggable Rows, Resizable Columns
- Pinnable Columns, Sticky Header, Column Controls
- Card Container, Column Visibility, Loading Skeleton, CRUD

**Test Coverage:**

- [ ] Radix UI - All variants - Light mode
- [ ] Radix UI - All variants - Dark mode
- [ ] Base UI - All variants - Light mode
- [ ] Base UI - All variants - Dark mode

#### 2. Combobox

**URL:** `/docs/combobox`
**Variants:** 16 examples

- Default, Group, Disabled Option, Indicator Position
- Custom Indicator, Add Option, Icon, Status
- Country, Timezone, Badge, User
- Multiple Default, Multiple Expandable, Multiple Count Label, Form

**Test Coverage:**

- [ ] Radix UI - All variants - Light/Dark
- [ ] Base UI - All variants - Light/Dark

#### 3. Button

**URL:** `/docs/button`
**Variants:** 16 examples

- Primary, Secondary, Mono, Destructive, Outline
- Dashed, Ghost, With Icon, Input Mode, Icon Only
- Loading, Badge, Size, Circle, Link, Full Width, Disabled

**Test Coverage:**

- [ ] Radix UI - All variants - Light/Dark
- [ ] Base UI - All variants - Light/Dark

#### 4. Accordion Menu

**URL:** `/docs/accordion-menu`
**Variants:** 6 examples

- Default, States, Sub-Menu, Multi Expand, Multi Level, Router

**Test Coverage:**

- [ ] Radix UI - All variants - Light/Dark
- [ ] Base UI - All variants - Light/Dark

### Priority 2 - Forms & Input Components

#### 5. Badge

**URL:** `/docs/badge`
**Variants:** 13 examples

#### 6. Breadcrumb

**URL:** `/docs/breadcrumb`
**Variants:** 5 examples

#### 7. Input

**URL:** `/docs/input`
**Variants:** 6 examples

#### 8. Select

**URL:** `/docs/select`
**Variants:** 12 examples

#### 9. Checkbox

**URL:** `/docs/checkbox`
**Variants:** 6 examples

#### 10. Radio Group

**URL:** `/docs/radio-group`
**Variants:** 4 examples

#### 11. Switch

**URL:** `/docs/switch`
**Variants:** 10 examples

#### 12. Slider

**URL:** `/docs/slider`
**Variants:** 5 examples

#### 13. Textarea

**URL:** `/docs/textarea`
**Variants:** 5 examples

#### 14. Date Picker

**URL:** `/docs/date-picker`
**Variants:** 3 examples

### Priority 3 - Display & Feedback Components

#### 15. Alert

**URL:** `/docs/alert`
**Variants:** 10 examples

#### 16. Alert Dialog

**URL:** `/docs/alert-dialog`
**Variants:** 2 examples

#### 17. Card

**URL:** `/docs/card`
**Variants:** 2 examples

#### 18. Dialog

**URL:** `/docs/dialog`
**Variants:** 4 examples

#### 19. Sheet

**URL:** `/docs/sheet`
**Variants:** 3 examples

#### 20. Tabs

**URL:** `/docs/tabs`
**Variants:** 12 examples

#### 21. Collapsible

**URL:** `/docs/collapsible`
**Variants:** 2 examples

#### 22. Kbd

**URL:** `/docs/kbd`
**Variants:** 3 examples

### Priority 4 - Navigation & Structure

#### 23. Avatar

**URL:** `/docs/avatar`
**Variants:** 8 examples

#### 24. Table

**URL:** `/docs/table`
**Variants:** 2 examples

#### 25. Pagination

**URL:** `/docs/pagination`
**Variants:** 3 examples

#### 26. Tooltip

**URL:** `/docs/tooltip`
**Variants:** 3 examples

#### 27. Popover

**URL:** `/docs/popover`
**Variants:** 1 example

#### 28. Scroll Area

**URL:** `/docs/scroll-area`
**Variants:** 1 example

#### 29. Separator

**URL:** `/docs/separator`
**Variants:** 1 example

#### 30. Skeleton

**URL:** `/docs/skeleton`
**Variants:** 1 example

#### 31. Sonner

**URL:** `/docs/sonner`
**Variants:** 2 examples

### Priority 5 - Additional Components

- Calendar
- Carousel
- Chart
- Code
- Command
- Context Menu
- Drawer
- Dropdown Menu
- File Upload
- Form
- Hover Card
- Kanban
- Label
- Menubar
- Navigation Menu
- Progress
- Rating
- Resizable
- Scrollspy
- Sortable
- Stepper
- Toggle
- Toggle Group
- Tree

---

## 🎨 Animated Components Testing Plan

All animated components need special handling to capture animations in various states.

### 1. Marquee

### 2. GitHub Button

### 3. Avatar Group

### 4. Typing Text

### 5. Word Rotate

### 6. Video Text

### 7. SVG Text

### 8. Counting Number

### 9. Sliding Number

### 10. Shimmering Text

### 11. Text Reveal

### 12. Gradient Background

### 13. Grid Background

### 14. Hover Background

---

## 🧱 Blocks Testing Plan

### Cards Category

#### Statistic Cards (15 blocks)

**URL:** `/blocks/cards/statistic-cards`

- [ ] statistic-card-1 through statistic-card-15
- Light/Dark mode for each

#### List Cards (15 blocks) - Currently Unpublished

**URL:** `/blocks/cards/list-cards`

- [ ] list-card-1 through list-card-15
- Light/Dark mode for each

### Authentication Category

- [ ] All authentication blocks
- Light/Dark mode for each

### Dashboard Category

- [ ] All dashboard blocks
- Light/Dark mode for each

### E-commerce Category

- [ ] All e-commerce blocks
- Light/Dark mode for each

### Landing Page Category

- [ ] All landing page blocks
- Light/Dark mode for each

### Application UI Category

- [ ] All application UI blocks
- Light/Dark mode for each

---

## 🛠️ Testing Infrastructure

### Scripts Available

```bash
# Run all screenshot tests
pnpm test:screenshots

# Run tests with UI mode (interactive)
pnpm test:screenshots:ui

# Run tests in debug mode
pnpm test:screenshots:debug

# Run tests in headed mode (see browser)
pnpm test:screenshots:headed

# Install Playwright browsers
pnpm playwright:install
```

### File Structure

```
tests/
├── accordion-screenshots.spec.ts          # ✅ Completed
├── data-grid-screenshots.spec.ts          # 🔜 Next
├── combobox-screenshots.spec.ts           # 🔜 Planned
├── button-screenshots.spec.ts             # 🔜 Planned
└── [component]-screenshots.spec.ts        # Template for future tests

public/retest/
├── accordion-base-dark.png                # ✅ Generated
├── accordion-base-light.png               # ✅ Generated
├── accordion-radix-dark.png               # ✅ Generated
├── accordion-radix-light.png              # ✅ Generated
└── [component]-[variant]-[mode].png       # Future screenshots
```

### Screenshot Naming Convention

```
[component-name]-[ui-library]-[variant]-[mode].png

Examples:
- data-grid-radix-default-light.png
- data-grid-base-striped-dark.png
- button-radix-primary-light.png
- combobox-base-multiple-dark.png
```

---

## 📊 Progress Tracking

### Overall Progress

- **Components:** 1/60+ completed (2%)
- **Blocks:** 0/100+ completed (0%)
- **Total Screenshots:** 4 generated

### Next Steps

1. ✅ Set up Playwright infrastructure
2. ✅ Create Accordion component tests
3. 🔜 Create Data Grid tests (Priority 1)
4. 🔜 Create Combobox tests (Priority 1)
5. 🔜 Create Button tests (Priority 1)
6. 🔜 Automate test generation for all components
7. 🔜 Set up CI/CD pipeline for visual regression testing

---

## 🎯 Goals

### Short-term (Next Sprint)

- [ ] Complete Priority 1 components (Data Grid, Combobox, Button, Accordion Menu)
- [ ] Generate ~200 screenshots for top 5 components
- [ ] Set up automated test generation script

### Mid-term (Next Month)

- [ ] Complete all Priority 1-3 components
- [ ] Generate ~1000 screenshots
- [ ] Integrate visual regression testing into CI/CD

### Long-term (Quarter)

- [ ] Complete all component testing
- [ ] Complete all block testing
- [ ] Automated visual regression reports
- [ ] Performance benchmarking alongside screenshots

---

## 📝 Notes

- All screenshots are stored in `public/retest/` for easy access
- Tests run against `http://localhost:3333`
- Each test suite includes both Radix UI and Base UI implementations
- Dark mode is tested using `page.emulateMedia({ colorScheme: 'dark' })`
- Screenshot files are approximately 240-265KB each
- Full-page screenshots are captured for comprehensive coverage
