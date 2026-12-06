// The docs page of each category and the components on it.

export type Category = {
  name: string
  title: string
  headingTitle: string
  description: string
  columns?: number
  className?: string
}

export type Component = {
  name: string
  title: string
  category: string
  isNew?: boolean
  isAnimate?: boolean
  files: Array<string>
}

export const categories: Array<Category> = [
  {
    "name": "accordion",
    "title": "Accordion",
    "headingTitle": "Shadcn Accordion",
    "description": "Discover a curated collection of Shadcn Accordion components with 4+ customizable and interactive accordion variants built using React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "avatar",
    "title": "Avatar",
    "headingTitle": "Shadcn Avatar",
    "description": "Browse and use our 6+ Shadcn Avatar components built with React, Tailwind CSS, and shadcn/ui. They are ready to copy, customize, and use in real web projects.",
    "columns": 3
  },
  {
    "name": "marquee",
    "title": "Marquee",
    "headingTitle": "Shadcn Marquee",
    "description": "Explore our Shadcn Marquee component built using React, Tailwind CSS, and shadcn/ui. Copy the code, tweak it as needed, and use it in real projects.",
    "columns": 1
  },
  {
    "name": "animated-list",
    "title": "Animated List",
    "headingTitle": "Shadcn Animated List",
    "description": "Discover our Shadcn Animated List component built with React and Tailwind CSS. Add simple fade, slide, or stagger effects to notifications, menus, dashboards, and content lists.",
    "columns": 1
  },
  {
    "name": "apple-dock",
    "title": "Apple Dock",
    "headingTitle": "Apple Dock",
    "description": "Discover Our Apple Dock component, a floating and interactive navigation bar inspired by macOS. Built with Shadcn, Nextjs, React and Tailwind CSS, it’s customizable, accessible, and perfect for dashboards, SaaS apps, and modern web interfaces.",
    "columns": 1
  },
  {
    "name": "animated-text",
    "title": "Animated Text",
    "headingTitle": "Shadcn Animated Text",
    "description": "Discover five animated text components built with React and Tailwind CSS. Add smooth, eye-catching text animations that are easy to customize and fully accessible.",
    "columns": 2
  },
  {
    "name": "button",
    "title": "Button",
    "headingTitle": "Shadcn Button",
    "description": "Browse a collection of Shadcn Button components featuring 11+ responsive and customizable button variants built with React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "badge",
    "title": "Badge",
    "headingTitle": "Shadcn Badge",
    "description": "Discover a curated collection of Shadcn Badge components with 11+ customizable and interactive badge variants built using React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "calendar",
    "title": "Calendar",
    "headingTitle": "Shadcn Calendar",
    "description": "Discover a curated collection of Shadcn Calendar components with 4+ customizable and interactive calendar variants built using React and Tailwind CSS.",
    "columns": 4
  },
  {
    "name": "orbiting-circles",
    "title": "Orbiting Circles",
    "headingTitle": "Orbiting Circles",
    "description": "Explore our Shadcn Orbiting Circles component, built using React, Tailwind CSS, and shadcn/ui. Works well for dashboards, landing pages, and small visual highlights where static UI feels boring.",
    "columns": 1
  },
  {
    "name": "tooltip",
    "title": "Tooltip",
    "headingTitle": "Shadcn Tooltip",
    "description": "Explore the collection of awesome Shadcn Tooltip components, featuring 11+ tooltip variants designed for customizable and interactive UI elements built with React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "input",
    "title": "Input",
    "headingTitle": "Shadcn Input",
    "description": "Discover a curated collection of Shadcn Input components with 17+ customizable and interactive input variants built using React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "textarea",
    "title": "Textarea",
    "headingTitle": "Shadcn Textarea",
    "description": "Browse Our 9+ Shadcn UI textarea components built with Nextjs, React, Tailwind CSS, and shadcn/ui. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "switch",
    "title": "Switch",
    "headingTitle": "Shadcn Switch",
    "description": "Explore a set of 6+ Shadcn Switch components for Next.js and React apps, styled with Tailwind CSS and shadcn/ui. Ready to copy, customize, and use in real web projects.",
    "columns": 3
  },
  {
    "name": "tabs",
    "title": "Tabs",
    "headingTitle": "Shadcn Tabs",
    "description": "Discover a curated collection of Shadcn Tabs components with 4+ customizable and interactive tab variants built using React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "select",
    "title": "Select",
    "headingTitle": "Shadcn Select",
    "description": "Discover a curated collection of Shadcn Select components with 9+ customizable and interactive select variants built using React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "checkbox",
    "title": "Checkbox",
    "headingTitle": "Shadcn Checkbox",
    "description": "Discover a curated collection of Shadcn Checkbox components with 9+ customizable and interactive checkbox variants built using React and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "radio-group",
    "title": "Radio Group",
    "headingTitle": "Shadcn Radio Group",
    "description": "Explore 6+ Shadcn Radio Group components built with React, Tailwind CSS, and shadcn/ui. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "card",
    "title": "Card",
    "headingTitle": "Shadcn Card",
    "description": "Explore a collection of awesome Shadcn Card components featuring multiple customizable and interactive card variants built with React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "shine-border",
    "title": "Shine Border",
    "headingTitle": "Shadcn Shine Border",
    "description": "Explore a collection of awesome Shadcn Shine Border components featuring multiple customizable and interactive shine border variants built with React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "number-ticker",
    "title": "Number Ticker",
    "headingTitle": "Shadcn Number Ticker",
    "description": "Explore a collection of awesome Shadcn Number Ticker components featuring multiple customizable and interactive number ticker variants built with React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "spinning-text",
    "title": "Spinning Text",
    "headingTitle": "Shadcn Spinning Text",
    "description": "Explore a collection of awesome Shadcn Spinning Text components featuring multiple customizable and interactive spinning text variants built with React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "date-picker",
    "title": "Date Picker",
    "headingTitle": "Shadcn Date Picker",
    "description": "Discover a curated collection of Shadcn Date Picker components with 2 customizable and interactive date picker variants built using React and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "file-upload",
    "title": "File Upload",
    "headingTitle": "Shadcn File Upload",
    "description": "Discover a curated collection of Shadcn File Upload components with 2 customizable and interactive file upload variants built using React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "button-group",
    "title": "Button Group",
    "headingTitle": "Shadcn Button Group",
    "description": "Discover a curated collection of Shadcn Button Group components with 6+ customizable and interactive button group variants built using React and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "combobox",
    "title": "Combobox",
    "headingTitle": "Shadcn Combobox",
    "description": "Discover our Shadcn Combobox component designed for customizable and interactive selection interfaces built with React, Next.js, and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "carousel",
    "title": "Carousel",
    "headingTitle": "Shadcn Carousel",
    "description": "Discover our Shadcn Carousel component, designed for customizable and interactive UI sections built with React, Next.js, and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "alert",
    "title": "Alert",
    "headingTitle": "Shadcn Alert",
    "description": "Discover our Shadcn Alert component, designed to show important messages clearly in your interface.It is built using React, Next.js, and Tailwind CSS, making it a good fit for websites, forms, dashboards, and admin panels.",
    "columns": 2
  },
  {
    "name": "breadcrumb",
    "title": "Breadcrumb",
    "headingTitle": "Shadcn Breadcrumb",
    "description": "Discover our Shadcn Breadcrumb component designed to help users understand where they are on a website.",
    "columns": 2
  },
  {
    "name": "dialog",
    "title": "Dialog",
    "headingTitle": "Shadcn Dialog",
    "description": "Explore our Shadcn Dialog components with slide and zoom animations. Clean, accessible modal dialogs for confirmations, forms, notifications, and more.",
    "columns": 2
  },
  {
    "name": "popover",
    "title": "Popover",
    "headingTitle": "Shadcn Popover",
    "description": "Explore our Shadcn Popover components designed for real-world use. Copy the code, customize it in your way, and use it in dashboards, forms, or any modern web project.",
    "columns": 3
  },
  {
    "name": "slider",
    "title": "Slider",
    "headingTitle": "Shadcn Slider",
    "description": "Discover our collection of Shadcn Slider components with customizable and interactive slider variants built using React and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "skeleton",
    "title": "Skeleton",
    "headingTitle": "Shadcn Skeleton",
    "description": "Discover our collection of Shadcn Skeleton components with fully customizable and interactive skeleton variants built using React and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "spinner",
    "title": "Spinner",
    "headingTitle": "Shadcn Spinner",
    "description": "Discover a curated collection of Shadcn Spinner components with fully customizable and interactive spinner variants built using React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "sonner",
    "title": "Sonner",
    "headingTitle": "Shadcn Sonner",
    "description": "Discover a curated collection of Shadcn Sonner components with 3+ customizable and interactive sonner variants built using React and Tailwind CSS.",
    "columns": 3
  },
  {
    "name": "pagination",
    "title": "Pagination",
    "headingTitle": "Shadcn Pagination",
    "description": "Discover a curated collection of Shadcn Pagination components with fully customizable and interactive pagination variants built using React and Tailwind CSS.",
    "columns": 2
  },
  {
    "name": "scroll-area",
    "title": "Scroll Area",
    "headingTitle": "Shadcn Scroll Area",
    "description": "Explore our Shadcn Scroll Area components built using React and Tailwind CSS, made to create clean, customizable scrollable sections in your UI.",
    "columns": 1
  },
  {
    "name": "input-mask",
    "title": "Input Mask",
    "headingTitle": "Shadcn Input Mask",
    "description": "Explore customizable Shadcn Input Mask components built with React and Tailwind CSS for smooth and guided data entry.",
    "columns": 3
  },
  {
    "name": "collapsible",
    "title": "Collapsible",
    "headingTitle": "Shadcn Collapsible",
    "description": "Carefully designed Shadcn Collapsible components using React and Tailwind CSS to create clean, interactive, and easy-to-use content sections.",
    "columns": 1
  },
  {
    "name": "progress",
    "title": "Progress",
    "headingTitle": "Shadcn Progress",
    "description": "Carefully designed Shadcn Progress components using React and Tailwind CSS to create smooth and customizable progress experiences.",
    "columns": 1
  },
  {
    "name": "dropdown-menu",
    "title": "Dropdown Menu",
    "headingTitle": "Shadcn Dropdown Menu",
    "description": "Explore Shadcn Dropdown Menu examples, variants, and interactive menu components built with React, Tailwind CSS, and shadcn/ui.",
    "columns": 1
  },
  {
    "name": "input-otp",
    "title": "Input OTP",
    "headingTitle": "Shadcn Input OTP",
    "description": "Explore clean and easy-to-use Shadcn Input OTP components built with React, Tailwind CSS, and shadcn/ui for secure login and verification flows.",
    "columns": 2
  },
  {
    "name": "autocomplete",
    "title": "Autocomplete",
    "headingTitle": "Shadcn Autocomplete",
    "description": "Ready-to-use Shadcn Autocomplete components with async search, team member search, icons, and smart suggestions. Built with React, Next.js, Tailwind CSS, Base UI.",
    "columns": 2
  },
  {
    "name": "context-menu",
    "title": "Context Menu",
    "headingTitle": "Shadcn Context Menu",
    "description": "Ready-to-use Shadcn Context Menu components featuring right-click actions and animated menus, built with React, Tailwind CSS, Base UI.",
    "columns": 2
  },
  {
    "name": "command",
    "title": "Command",
    "headingTitle": "Shadcn Command",
    "description": "Discover our Shadcn UI Command components and command palette variants built with React, Next.js, and Tailwind CSS, featuring Base UI implementations.",
    "columns": 2
  },
  {
    "name": "code-block",
    "title": "Code Block",
    "headingTitle": "Shadcn Code Block",
    "description": "Discover our Shadcn Code Block components, built for displaying code snippets in a clean, readable, and developer-friendly way using React, Next.js, and Tailwind CSS. Available for both Base UI setups.",
    "columns": 2
  },
  {
    "name": "kbd",
    "title": "KBD",
    "headingTitle": "Shadcn KBD Component",
    "description": "Our Shadcn KBD components make it simple to showcase keyboard shortcuts across modern applications. From simple key hints to grouped shortcut combinations, these examples are ready to use in your projects.",
    "columns": 2
  },
  {
    "name": "label",
    "title": "Label",
    "headingTitle": "Shadcn Label",
    "description": "Our Shadcn Label components help users understand what each field is for without confusion. Whether you're building a login page, settings screen, contact form, or dashboard, these label examples make your forms cleaner and easier to use.",
    "columns": 3
  },
  {
    "name": "separator",
    "title": "Separator",
    "headingTitle": "Shadcn Separator Components & Examples",
    "description": "Explore ready-to-use Shadcn Separator components built with React, Tailwind CSS, Base UI. Create cleaner layouts, organize content, and improve visual structure with customizable separator examples.",
    "columns": 2
  },
  {
    "name": "sheet",
    "title": "Sheet",
    "headingTitle": "Shadcn Sheet Components & Examples",
    "description": "Build responsive slide-out panels, sidebars, drawers, and overlays with our {count}+ Shadcn Sheet Components. Created with Next.js, React, TypeScript, Tailwind CSS, Base UI, and Radix UI for modern web applications.",
    "columns": 2
  },
  {
    "name": "toggle",
    "title": "Toggle",
    "headingTitle": "Shadcn Toggle",
    "description": "Explore a set of Shadcn Toggle components for Next.js and React apps, styled with Tailwind CSS and shadcn/ui. Ready to copy, customize, and use in real web projects.",
    "columns": 3
  },
  {
    "name": "resizable",
    "title": "Resizable",
    "headingTitle": "Shadcn Resizable",
    "description": "Explore ready-to-use Shadcn Resizable components built with React, Tailwind CSS and Base UI. Create cleaner layouts, organize content, and improve visual structure with customizable resizable examples.",
    "columns": 1
  },
  {
    "name": "item",
    "title": "Item",
    "headingTitle": "Shadcn Item",
    "description": "Explore ready-to-use Shadcn Item components built with React, Tailwind CSS, and Base UI. Create cleaner layouts, organize content, and improve visual structure with customizable item examples.",
    "columns": 2
  },
  {
    "name": "field",
    "title": "Field",
    "headingTitle": "Shadcn Field",
    "description": "Explore ready-to-use Shadcn Field components built with React, Tailwind CSS and Base UI. Create cleaner layouts, organize content, and improve visual structure with customizable field examples.",
    "columns": 2
  },
  {
    "name": "stepper",
    "title": "Stepper",
    "headingTitle": "Shadcn Stepper",
    "description": "Explore Shadcn UI Stepper components for multi-step forms and workflows. Create guided user journeys with progress tracking, interactive steps, and accessible navigation in React.",
    "columns": 1
  },
  {
    "name": "input-group",
    "title": "Input Group",
    "headingTitle": "Shadcn Input Group",
    "description": "Explore a set of Shadcn Input Group components for Next.js and React apps, styled with Tailwind CSS and shadcn/ui. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "toggle-group",
    "title": "Toggle Group",
    "headingTitle": "Shadcn Toggle Group",
    "description": "Explore a set of Shadcn Toggle Group components for Next.js and React apps, styled with Tailwind CSS and Shadcn. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "drawer",
    "title": "Drawer",
    "headingTitle": "Shadcn Drawer Components & Examples",
    "description": "Explore Shadcn Drawer components built with vaul. Create accessible slide-in panels, onboarding checklists, and mobile-friendly bottom sheets for React and Next.js apps.",
    "columns": 2
  },
  {
    "name": "rating",
    "title": "Rating",
    "headingTitle": "Shadcn Rating",
    "description": "Explore ready-to-use, animated Shadcn Rating components for Next.js and React apps, built Base UI and Tailwind CSS. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "sortable",
    "title": "Sortable",
    "headingTitle": "Shadcn Sortable",
    "description": "Explore ready-to-use Shadcn Sortable components for Next.js and React apps, built with Radix UI, Base UI, and Tailwind CSS. Ready to copy, customize, and use in real web projects.",
    "columns": 1
  },
  {
    "name": "aspect-ratio",
    "title": "Aspect Ratio",
    "headingTitle": "Shadcn Aspect Ratio",
    "description": "Explore ready-to-use Shadcn Aspect Ratio components for Next.js and React apps, built with Radix UI, Base UI, and Tailwind CSS. Ready to copy, customize, and use in real web projects.",
    "columns": 2
  },
  {
    "name": "questionnaire",
    "title": "Questionnaire",
    "headingTitle": "Shadcn Questionnaire",
    "description": "Explore ready-to-use Shadcn Questionnaire components for surveys, multi-step forms, feedback assessments, and interactive questionnaires, built with React, Radix UI, Base UI, and Tailwind CSS.",
    "columns": 1
  },
  {
    "name": "animated-beam",
    "title": "Animated Beam",
    "headingTitle": "Shadcn Animated Beam",
    "description": "Explore {count}+ Shadcn Animated Beam components that connect nodes with travelling light beams. Visualize data flows, integrations, and system architecture with React, Tailwind CSS, and SVG.",
    "columns": 1
  },
  {
    "name": "time-picker",
    "title": "Time Picker",
    "headingTitle": "Shadcn Time Picker",
    "description": "Explore ready-to-useShadcn Time Picker components built with React, Tailwind CSS, and shadcn/ui. Pick times with scroll columns, booking slots, an analog clock, time ranges, steppers, and time zones.",
    "columns": 2
  },
  {
    "name": "table",
    "title": "Table",
    "headingTitle": "Shadcn Table",
    "description": "Tables built on ui/table: a caption, a totals footer, status badges, a row actions menu, selectable rows and a table flush in a card.",
    "columns": 2
  },
  {
    "name": "data-table",
    "title": "Data Table",
    "headingTitle": "Shadcn Data Table",
    "description": "Data tables on TanStack Table drawn with ui/table: columns from data, sorting, filtering and paging, row selection, and all of it together with column visibility and row actions.",
    "columns": 1
  }
]

export const components: Array<Component> = [
  {
    "name": "apple-dock",
    "title": "Default",
    "category": "apple-dock",
    "files": [
      "components/quadra-shadcn/apple-dock/apple-dock.tsx"
    ]
  },
  {
    "name": "orbiting-circles",
    "title": "Default",
    "category": "orbiting-circles",
    "files": [
      "components/quadra-shadcn/orbiting-circles/orbiting-circles.tsx",
      "components/quadra-shadcn/orbiting-circles/orbiting-circles.css"
    ]
  },
  {
    "name": "animated-list-01",
    "title": "Animated List 01 - Default",
    "category": "animated-list",
    "files": [
      "components/quadra-shadcn/animated-list/animated-list-01.tsx"
    ]
  },
  {
    "name": "animated-list-02",
    "title": "Animated List 02 - Setup Steps",
    "category": "animated-list",
    "files": [
      "components/quadra-shadcn/animated-list/animated-list-02.tsx"
    ]
  },
  {
    "name": "animated-list-03",
    "title": "Animated List 03 - Expandable Stack",
    "category": "animated-list",
    "files": [
      "components/quadra-shadcn/animated-list/animated-list-03.tsx"
    ]
  },
  {
    "name": "marquee-01",
    "title": "Marquee 01 - Testimonials",
    "category": "marquee",
    "files": [
      "components/quadra-shadcn/marquee/marquee-01.tsx",
      "components/quadra-shadcn/animations/marquee.tsx"
    ]
  },
  {
    "name": "marquee-02",
    "title": "Marquee 02 - Brands",
    "category": "marquee",
    "files": [
      "components/quadra-shadcn/marquee/marquee-02.tsx",
      "components/quadra-shadcn/animations/marquee.tsx"
    ]
  },
  {
    "name": "marquee-03",
    "title": "Marquee 03 - Vertical Testimonials",
    "category": "marquee",
    "files": [
      "components/quadra-shadcn/marquee/marquee-03.tsx",
      "components/quadra-shadcn/animations/marquee.tsx"
    ]
  },
  {
    "name": "marquee-05",
    "title": "Marquee 05 - Trending Stocks",
    "category": "marquee",
    "files": [
      "components/quadra-shadcn/marquee/marquee-05.tsx",
      "components/quadra-shadcn/animations/marquee.tsx"
    ]
  },
  {
    "name": "accordion-01",
    "title": "Accordion-01 - Default",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-01.tsx"
    ]
  },
  {
    "name": "accordion-02",
    "title": "Accordion-02 - Multi-level",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-02.tsx"
    ]
  },
  {
    "name": "accordion-03",
    "title": "Accordion-03 - Numbered FAQ",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-03.tsx"
    ]
  },
  {
    "name": "accordion-04",
    "title": "Accordion-04 - Card",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-04.tsx"
    ]
  },
  {
    "name": "accordion-05",
    "title": "Accordion-05 - Media",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-05.tsx"
    ]
  },
  {
    "name": "accordion-06",
    "title": "Accordion-06 - Filled Trigger",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-06.tsx"
    ]
  },
  {
    "name": "accordion-07",
    "title": "Accordion-07 - Motion Services",
    "category": "accordion",
    "files": [
      "components/quadra-shadcn/accordion/accordion-07.tsx"
    ]
  },
  {
    "name": "avatar-01",
    "title": "Avatar-01 - Default",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-01.tsx"
    ]
  },
  {
    "name": "avatar-02",
    "title": "Avatar-02 - Group",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-02.tsx"
    ]
  },
  {
    "name": "avatar-03",
    "title": "Avatar-03 - Badge",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-03.tsx"
    ]
  },
  {
    "name": "avatar-04",
    "title": "Avatar-04 - Border",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-04.tsx"
    ]
  },
  {
    "name": "avatar-05",
    "title": "Avatar-05 - Counter",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-05.tsx"
    ]
  },
  {
    "name": "avatar-06",
    "title": "Avatar-06 - Fallback",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-06.tsx"
    ]
  },
  {
    "name": "avatar-07",
    "title": "Avatar-07 - Selectable Avatar",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-07.tsx"
    ]
  },
  {
    "name": "avatar-08",
    "title": "Avatar-08 - Avatar stack",
    "category": "avatar",
    "files": [
      "components/quadra-shadcn/avatar/avatar-08.tsx"
    ]
  },
  {
    "name": "avatar-09",
    "title": "Avatar 09 - Status Indicators",
    "category": "avatar",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/avatar/avatar-09.tsx"
    ]
  },
  {
    "name": "avatar-10",
    "title": "Avatar 10 - Upload with Preview",
    "category": "avatar",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/avatar/avatar-10.tsx"
    ]
  },
  {
    "name": "avatar-11",
    "title": "Avatar 11 - Group with Tooltips",
    "category": "avatar",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/avatar/avatar-11.tsx"
    ]
  },
  {
    "name": "avatar-12",
    "title": "Avatar 12 - Instagram Story Rings",
    "category": "avatar",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/avatar/avatar-12.tsx"
    ]
  },
  {
    "name": "avatar-13",
    "title": "Avatar 13 - Generated Initials",
    "category": "avatar",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/avatar/avatar-13.tsx"
    ]
  },
  {
    "name": "button-01",
    "title": "Button 01 - With Icon",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-01.tsx"
    ]
  },
  {
    "name": "button-02",
    "title": "Button 02 - Shiny Text",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-02.tsx",
      "components/quadra-shadcn/button/button-02.css"
    ]
  },
  {
    "name": "button-03",
    "title": "Button 03 - Shine Hover",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-03.tsx"
    ]
  },
  {
    "name": "button-04",
    "title": "Button 04 - Heartbeat Effect",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-04.tsx",
      "components/quadra-shadcn/button/button-04.css"
    ]
  },
  {
    "name": "button-05",
    "title": "Button 05 - Get Figma File",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-05.tsx"
    ]
  },
  {
    "name": "button-06",
    "title": "Button 06 - Animated Border",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-06.tsx"
    ]
  },
  {
    "name": "button-07",
    "title": "Button 07 - Social",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-07.tsx"
    ]
  },
  {
    "name": "button-08",
    "title": "Button 08 - Social Icon",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-08.tsx"
    ]
  },
  {
    "name": "button-09",
    "title": "Button 09 - Outline With Icon",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-09.tsx"
    ]
  },
  {
    "name": "button-10",
    "title": "Button 10 - Save",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-10.tsx"
    ]
  },
  {
    "name": "button-11",
    "title": "Button 11 - Cancel",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-11.tsx"
    ]
  },
  {
    "name": "button-12",
    "title": "Button 12 - Default",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-12.tsx"
    ]
  },
  {
    "name": "button-13",
    "title": "Button 13 - Size xs",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-13.tsx"
    ]
  },
  {
    "name": "button-14",
    "title": "Button 14 - Size sm",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-14.tsx"
    ]
  },
  {
    "name": "button-15",
    "title": "Button 15 - Size lg",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-15.tsx"
    ]
  },
  {
    "name": "button-16",
    "title": "Button 16 - Ripple Spotlight",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-16.tsx"
    ]
  },
  {
    "name": "button-17",
    "title": "Button 17 - Blob Fill",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-17.tsx"
    ]
  },
  {
    "name": "button-18",
    "title": "Button 18 - Promo Code Copy",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-18.tsx"
    ]
  },
  {
    "name": "button-19",
    "title": "Button 19 - Interactive Hover",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-19.tsx"
    ]
  },
  {
    "name": "button-20",
    "title": "Button 20 - Animated Like Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-20.tsx"
    ]
  },
  {
    "name": "button-21",
    "title": "Button 21 - Animated Upvote Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-21.tsx"
    ]
  },
  {
    "name": "button-22",
    "title": "Button 22 - Loading Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-22.tsx"
    ]
  },
  {
    "name": "button-23",
    "title": "Button 23 - Permissions Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-23.tsx"
    ]
  },
  {
    "name": "button-24",
    "title": "Button 24 - Copy Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-24.tsx"
    ]
  },
  {
    "name": "button-25",
    "title": "Button 25 - Ripple Button",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-25.tsx"
    ]
  },
  {
    "name": "button-26",
    "title": "Button 26 - Encrypt",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-26.tsx"
    ]
  },
  {
    "name": "button-27",
    "title": "Button 27 - Slide to Confirm",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-27.tsx"
    ]
  },
  {
    "name": "button-28",
    "title": "Button 28 - Hold to Charge",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-28.tsx"
    ]
  },
  {
    "name": "button-29",
    "title": "Button 29 - Multi-State Send",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-29.tsx"
    ]
  },
  {
    "name": "button-30",
    "title": "Button 30 - Confetti",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-30.tsx"
    ]
  },
  {
    "name": "button-31",
    "title": "Button 31 - Emoji Burst",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-31.tsx"
    ]
  },
  {
    "name": "button-32",
    "title": "Button 32 - Generate AI",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-32.tsx"
    ]
  },
  {
    "name": "button-33",
    "title": "Button 33 - Liquid Metal",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-33.tsx"
    ]
  },
  {
    "name": "button-34",
    "title": "Button 34 - Kids Play",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-34.tsx"
    ]
  },
  {
    "name": "button-35",
    "title": "Button 35 - Level Up",
    "category": "button",
    "files": [
      "components/quadra-shadcn/button/button-35.tsx"
    ]
  },
  {
    "name": "button-group-01",
    "title": "Button Group-01 - Basic",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-01.tsx"
    ]
  },
  {
    "name": "button-group-02",
    "title": "Button Group-02 - Vertical",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-02.tsx"
    ]
  },
  {
    "name": "button-group-03",
    "title": "Button Group-03 - Pagination",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-03.tsx"
    ]
  },
  {
    "name": "button-group-04",
    "title": "Button Group-04 - Separator",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-04.tsx"
    ]
  },
  {
    "name": "button-group-05",
    "title": "Button Group-05 - Currency",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-05.tsx"
    ]
  },
  {
    "name": "button-group-06",
    "title": "Button Group-06 - Vercel",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-06.tsx"
    ]
  },
  {
    "name": "button-group-07",
    "title": "Button Group 07 - Alignment",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-07.tsx"
    ]
  },
  {
    "name": "button-group-08",
    "title": "Button Group 08 - Github star bar",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-08.tsx"
    ]
  },
  {
    "name": "button-group-09",
    "title": "Button Group 09 - Follow",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-09.tsx"
    ]
  },
  {
    "name": "button-group-10",
    "title": "Button Group 10 - Editor Toolbar",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-10.tsx"
    ]
  },
  {
    "name": "button-group-11",
    "title": "Button Group 11 - Deploy Environment",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-11.tsx"
    ]
  },
  {
    "name": "button-group-12",
    "title": "Button Group 12 - Action Dropdown",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-12.tsx"
    ]
  },
  {
    "name": "button-group-13",
    "title": "Button Group 13 - Star Rating",
    "category": "button-group",
    "files": [
      "components/quadra-shadcn/button-group/button-group-13.tsx"
    ]
  },
  {
    "name": "badge-01",
    "title": "Badge-01 - Default",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-01.tsx"
    ]
  },
  {
    "name": "badge-02",
    "title": "Badge-02 - Count",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-02.tsx"
    ]
  },
  {
    "name": "badge-03",
    "title": "Badge-03 - Outline",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-03.tsx"
    ]
  },
  {
    "name": "badge-04",
    "title": "Badge-04 - With Icon",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-04.tsx"
    ]
  },
  {
    "name": "badge-05",
    "title": "Badge-05 - Link",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-05.tsx"
    ]
  },
  {
    "name": "badge-06",
    "title": "Badge-06 - Error",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-06.tsx"
    ]
  },
  {
    "name": "badge-07",
    "title": "Badge-07 - Success",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-07.tsx"
    ]
  },
  {
    "name": "badge-08",
    "title": "Badge-08 - Pending",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-08.tsx"
    ]
  },
  {
    "name": "badge-09",
    "title": "Badge-09 - Failed",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-09.tsx"
    ]
  },
  {
    "name": "badge-10",
    "title": "Badge 10 - With Avatar",
    "category": "badge",
    "files": [
      "components/quadra-shadcn/badge/badge-10.tsx"
    ]
  },
  {
    "name": "badge-11",
    "title": "Badge 11 - Count Pop",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-11.tsx"
    ]
  },
  {
    "name": "badge-12",
    "title": "Badge 12 - Removable Filter Chip",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-12.tsx"
    ]
  },
  {
    "name": "badge-13",
    "title": "Badge 13 - Streak Display",
    "category": "badge",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/badge/badge-13.tsx"
    ]
  },
  {
    "name": "badge-14",
    "title": "Badge 14 - Live Status Dots",
    "category": "badge",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/badge/badge-14.tsx"
    ]
  },
  {
    "name": "calendar-01",
    "title": "Calendar 01 - Standard calendar",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-01.tsx"
    ]
  },
  {
    "name": "calendar-02",
    "title": "Calendar 02 - Style calendar",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-02.tsx"
    ]
  },
  {
    "name": "calendar-03",
    "title": "Calendar 03 - Time calendar",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-03.tsx"
    ]
  },
  {
    "name": "calendar-04",
    "title": "Calendar 04 - Dialog calendar",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-04.tsx"
    ]
  },
  {
    "name": "calendar-05",
    "title": "Calendar 05 - Month and Year Select",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-05.tsx"
    ]
  },
  {
    "name": "calendar-06",
    "title": "Calendar 06 - Disable Weekends",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-06.tsx"
    ]
  },
  {
    "name": "calendar-07",
    "title": "Calendar 07 - Variable Size",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-07.tsx"
    ]
  },
  {
    "name": "calendar-08",
    "title": "Calendar 08 - With Event List",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-08.tsx"
    ]
  },
  {
    "name": "calendar-09",
    "title": "Calendar 09 - Custom Range Select",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-09.tsx"
    ]
  },
  {
    "name": "calendar-10",
    "title": "Calendar 10 - Right Side Navigation",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-10.tsx"
    ]
  },
  {
    "name": "calendar-11",
    "title": "Calendar 11 - Left Side Navigation",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-11.tsx"
    ]
  },
  {
    "name": "calendar-12",
    "title": "Calendar 12 - With Today Button",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-12.tsx"
    ]
  },
  {
    "name": "calendar-13",
    "title": "Calendar 13 - With Date Input",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-13.tsx"
    ]
  },
  {
    "name": "calendar-14",
    "title": "Calendar 14 - Range Selection",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-14.tsx"
    ]
  },
  {
    "name": "calendar-15",
    "title": "Calendar 15 - With Pricing",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-15.tsx"
    ]
  },
  {
    "name": "calendar-16",
    "title": "Calendar 16 - Date Time Scheduler",
    "category": "calendar",
    "files": [
      "components/quadra-shadcn/calendar/calendar-16.tsx"
    ]
  },
  {
    "name": "tooltip-01",
    "title": "Tooltip-01 - Hover Blog Card",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-01.tsx"
    ]
  },
  {
    "name": "tooltip-02",
    "title": "Tooltip-02 - Content Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-02.tsx"
    ]
  },
  {
    "name": "tooltip-03",
    "title": "Tooltip-03 - Animated Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-03.tsx"
    ]
  },
  {
    "name": "tooltip-04",
    "title": "Tooltip-04 - Rounded Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-04.tsx"
    ]
  },
  {
    "name": "tooltip-05",
    "title": "Tooltip-05 - Tooltip Position",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-05.tsx"
    ]
  },
  {
    "name": "tooltip-06",
    "title": "Tooltip-06 - Avatar Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-06.tsx"
    ]
  },
  {
    "name": "tooltip-07",
    "title": "Tooltip-07 - Error Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-07.tsx"
    ]
  },
  {
    "name": "tooltip-08",
    "title": "Tooltip 08 - Editor Toolbar Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-08.tsx"
    ]
  },
  {
    "name": "tooltip-09",
    "title": "Tooltip 09 - Gooey Status Tooltip",
    "category": "tooltip",
    "files": [
      "components/quadra-shadcn/tooltip/tooltip-09.tsx"
    ]
  },
  {
    "name": "animated-text-01",
    "title": "Animated Text-01 - Shiny Text",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-01.tsx",
      "components/quadra-shadcn/animated-text/animated-text-01.css"
    ]
  },
  {
    "name": "animated-text-02",
    "title": "Animated Text-02 - Gradient Text",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-02.tsx"
    ]
  },
  {
    "name": "animated-text-03",
    "title": "Animated Text-03 - Typing",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-03.tsx"
    ]
  },
  {
    "name": "animated-text-04",
    "title": "Animated Text-04 - Rolling Text",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-04.tsx"
    ]
  },
  {
    "name": "animated-text-05",
    "title": "Animated Text-05 - Shimmer Text",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-05.tsx"
    ]
  },
  {
    "name": "animated-text-06",
    "title": "Animated Text-06 - Reveal Text",
    "category": "animated-text",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-06.tsx"
    ]
  },
  {
    "name": "animated-text-07",
    "title": "Animated Text-07 - Morph Text",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-07.tsx"
    ]
  },
  {
    "name": "animated-text-08",
    "title": "Animated Text 08 - Marker Highlight",
    "category": "animated-text",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-08.tsx"
    ]
  },
  {
    "name": "animated-text-09",
    "title": "Animated Text 09 - Text Decoder",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-09.tsx"
    ]
  },
  {
    "name": "animated-text-10",
    "title": "Animated Text 10 - Scanner",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-10.tsx"
    ]
  },
  {
    "name": "animated-text-11",
    "title": "Animated Text 11 - Light Leak",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-11.tsx"
    ]
  },
  {
    "name": "animated-text-12",
    "title": "Animated Text 12 - Origami Fold",
    "category": "animated-text",
    "files": [
      "components/quadra-shadcn/animated-text/animated-text-12.tsx"
    ]
  },
  {
    "name": "input-01",
    "title": "Input-01 - Input with date",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-01.tsx"
    ]
  },
  {
    "name": "input-02",
    "title": "Input-02 - Input with time",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-02.tsx"
    ]
  },
  {
    "name": "input-03",
    "title": "Input-03 - Input with currency",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-03.tsx"
    ]
  },
  {
    "name": "input-04",
    "title": "Input-04 - Real Time Validation",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-04.tsx"
    ]
  },
  {
    "name": "input-05",
    "title": "Input-05 - Input with start select",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-05.tsx"
    ]
  },
  {
    "name": "input-06",
    "title": "Input-06 - Input with character counter",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-06.tsx"
    ]
  },
  {
    "name": "input-07",
    "title": "Input-07 - Input with controls",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-07.tsx"
    ]
  },
  {
    "name": "input-08",
    "title": "Input-08 - Input with add-ons",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-08.tsx"
    ]
  },
  {
    "name": "input-09",
    "title": "Input-09 - Input with floating label",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-09.tsx"
    ]
  },
  {
    "name": "input-10",
    "title": "Input-10 - Input with clear button",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-10.tsx"
    ]
  },
  {
    "name": "input-11",
    "title": "Input-11 - Input with end inline button",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-11.tsx"
    ]
  },
  {
    "name": "input-12",
    "title": "Input-12 - Input with end button",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-12.tsx"
    ]
  },
  {
    "name": "input-13",
    "title": "Input-13 - Input with file",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-13.tsx"
    ]
  },
  {
    "name": "input-14",
    "title": "Input-14 - Input with error",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-14.tsx"
    ]
  },
  {
    "name": "input-15",
    "title": "Input-15 - Required Input",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-15.tsx"
    ]
  },
  {
    "name": "input-16",
    "title": "Input-16 - Standard Input",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-16.tsx"
    ]
  },
  {
    "name": "input-17",
    "title": "Input-17 - Input with label",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-17.tsx"
    ]
  },
  {
    "name": "input-18",
    "title": "Input-18 - Disabled",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-18.tsx"
    ]
  },
  {
    "name": "input-19",
    "title": "Input-19 - With Animated Checkmark",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-19.tsx"
    ]
  },
  {
    "name": "input-20",
    "title": "Input 20 - Range",
    "category": "input",
    "files": [
      "components/quadra-shadcn/input/input-20.tsx"
    ]
  },
  {
    "name": "input-21",
    "title": "Input 21 - Password Strength",
    "category": "input",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/input/input-21.tsx"
    ]
  },
  {
    "name": "input-22",
    "title": "Input 22 - Search with Shortcut",
    "category": "input",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/input/input-22.tsx"
    ]
  },
  {
    "name": "input-23",
    "title": "Input 23 - Username Availability",
    "category": "input",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/input/input-23.tsx"
    ]
  },
  {
    "name": "input-24",
    "title": "Input 24 - Email Typo Suggestion",
    "category": "input",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/input/input-24.tsx"
    ]
  },
  {
    "name": "input-25",
    "title": "Input 25 - Inline Edit",
    "category": "input",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/input/input-25.tsx"
    ]
  },
  {
    "name": "textarea-01",
    "title": "Textarea-01 - Feedback Textarea",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-01.tsx"
    ]
  },
  {
    "name": "textarea-02",
    "title": "Textarea-02 - Textarea with icon",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-02.tsx"
    ]
  },
  {
    "name": "textarea-03",
    "title": "Textarea-03 - Required Textarea",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-03.tsx"
    ]
  },
  {
    "name": "textarea-04",
    "title": "Textarea-04 - Textarea with button",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-04.tsx"
    ]
  },
  {
    "name": "textarea-05",
    "title": "Textarea-05 - Auto growing textarea",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-05.tsx"
    ]
  },
  {
    "name": "textarea-06",
    "title": "Textarea-06 - Textarea with characters left",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-06.tsx"
    ]
  },
  {
    "name": "textarea-07",
    "title": "Textarea-07 - Textarea with floating label",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-07.tsx"
    ]
  },
  {
    "name": "textarea-08",
    "title": "Textarea-08 - Textarea with helper text",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-08.tsx"
    ]
  },
  {
    "name": "textarea-09",
    "title": "Textarea-09 - Disabled Textarea",
    "category": "textarea",
    "files": [
      "components/quadra-shadcn/textarea/textarea-09.tsx"
    ]
  },
  {
    "name": "textarea-10",
    "title": "Textarea 10 - AI Prompt Composer",
    "category": "textarea",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/textarea/textarea-10.tsx"
    ]
  },
  {
    "name": "textarea-11",
    "title": "Textarea 11 - Mentions",
    "category": "textarea",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/textarea/textarea-11.tsx"
    ]
  },
  {
    "name": "textarea-12",
    "title": "Textarea 12 - Autosave Draft",
    "category": "textarea",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/textarea/textarea-12.tsx"
    ]
  },
  {
    "name": "textarea-13",
    "title": "Textarea 13 - JSON Validation",
    "category": "textarea",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/textarea/textarea-13.tsx"
    ]
  },
  {
    "name": "select-01",
    "title": "Select-01 - Required select",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-01.tsx"
    ]
  },
  {
    "name": "select-02",
    "title": "Select-02 - Select with icon",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-02.tsx"
    ]
  },
  {
    "name": "select-03",
    "title": "Select-03 - Select with status",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-03.tsx"
    ]
  },
  {
    "name": "select-04",
    "title": "Select-04 - Select with timezone",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-04.tsx"
    ]
  },
  {
    "name": "select-05",
    "title": "Select-05 - Select with overlapping label",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-05.tsx"
    ]
  },
  {
    "name": "select-06",
    "title": "Select-06 - Select with multiple options",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-06.tsx",
      "components/ui/multi-select.tsx"
    ]
  },
  {
    "name": "select-07",
    "title": "Select-07 - Select with avatars",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-07.tsx"
    ]
  },
  {
    "name": "select-08",
    "title": "Select-08 - Select with leading text",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-08.tsx"
    ]
  },
  {
    "name": "select-09",
    "title": "Select-09 - Select with separator",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-09.tsx"
    ]
  },
  {
    "name": "select-10",
    "title": "Select 10 - Flip Clock Daypart Picker",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-10.tsx"
    ]
  },
  {
    "name": "select-11",
    "title": "Select 11 - Alert Channels Multi-Select",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-11.tsx"
    ]
  },
  {
    "name": "select-12",
    "title": "Select 12 - Workspace Role Select",
    "category": "select",
    "files": [
      "components/quadra-shadcn/select/select-12.tsx"
    ]
  },
  {
    "name": "checkbox-01",
    "title": "Checkbox-01 - Checkbox with sizes",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-01.tsx"
    ]
  },
  {
    "name": "checkbox-02",
    "title": "Checkbox-02 - Checkbox with vertical group",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-02.tsx"
    ]
  },
  {
    "name": "checkbox-03",
    "title": "Checkbox-03 - Checkbox with colors",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-03.tsx"
    ]
  },
  {
    "name": "checkbox-04",
    "title": "Checkbox-04 - Checkbox with todo list",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-04.tsx"
    ]
  },
  {
    "name": "checkbox-05",
    "title": "Checkbox-05 - Checkbox with list group",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-05.tsx"
    ]
  },
  {
    "name": "checkbox-06",
    "title": "Checkbox-06 - Checkbox with form",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-06.tsx"
    ]
  },
  {
    "name": "checkbox-07",
    "title": "Checkbox-07 - Checkbox with custom icons",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-07.tsx"
    ]
  },
  {
    "name": "checkbox-08",
    "title": "Checkbox-08 - Checkbox with dashed border",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-08.tsx"
    ]
  },
  {
    "name": "checkbox-09",
    "title": "Checkbox-09 - Checkbox with tree",
    "category": "checkbox",
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-09.tsx"
    ]
  },
  {
    "name": "checkbox-10",
    "title": "Checkbox 10 - Add-on Cards",
    "category": "checkbox",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-10.tsx"
    ]
  },
  {
    "name": "checkbox-11",
    "title": "Checkbox 11 - Terms Consent",
    "category": "checkbox",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-11.tsx"
    ]
  },
  {
    "name": "checkbox-12",
    "title": "Checkbox 12 - Filter Chips",
    "category": "checkbox",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/checkbox/checkbox-12.tsx"
    ]
  },
  {
    "name": "radio-group-01",
    "title": "Radio Group-01 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-01.tsx",
      "components/ui/motion-radio-group.tsx"
    ]
  },
  {
    "name": "radio-group-02",
    "title": "Radio Group-02 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-02.tsx"
    ]
  },
  {
    "name": "radio-group-03",
    "title": "Radio Group-03 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-03.tsx"
    ]
  },
  {
    "name": "radio-group-04",
    "title": "Radio Group-04 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-04.tsx"
    ]
  },
  {
    "name": "radio-group-05",
    "title": "Radio Group-05 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-05.tsx"
    ]
  },
  {
    "name": "radio-group-06",
    "title": "Radio Group-06 - Radio Group with tree",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-06.tsx"
    ]
  },
  {
    "name": "radio-group-07",
    "title": "Radio Group 07 - Ripple Effect",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-07.tsx"
    ]
  },
  {
    "name": "radio-group-08",
    "title": "Radio Group 08 - Hop Effect",
    "category": "radio-group",
    "files": [
      "components/quadra-shadcn/radio-group/radio-group-08.tsx"
    ]
  },
  {
    "name": "switch-01",
    "title": "Switch-01 - Active effect",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-01.tsx"
    ]
  },
  {
    "name": "switch-02",
    "title": "Switch-02 - With Icon",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-02.tsx"
    ]
  },
  {
    "name": "switch-03",
    "title": "Switch-03 - Toggle theme",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-03.tsx"
    ]
  },
  {
    "name": "switch-04",
    "title": "Switch-04 - With Description",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-04.tsx"
    ]
  },
  {
    "name": "switch-05",
    "title": "Switch-05 - With label",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-05.tsx"
    ]
  },
  {
    "name": "switch-06",
    "title": "Switch-06 - Custom Colors",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-06.tsx"
    ]
  },
  {
    "name": "switch-07",
    "title": "Switch 07 - Labeled Toggle",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-07.tsx"
    ]
  },
  {
    "name": "switch-08",
    "title": "Switch 08 - Role Picker",
    "category": "switch",
    "files": [
      "components/quadra-shadcn/switch/switch-08.tsx"
    ]
  },
  {
    "name": "switch-09",
    "title": "Switch 09 - Sizes & States",
    "category": "switch",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/switch/switch-09.tsx"
    ]
  },
  {
    "name": "switch-10",
    "title": "Switch 10 - Async Save",
    "category": "switch",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/switch/switch-10.tsx"
    ]
  },
  {
    "name": "switch-11",
    "title": "Switch 11 - Parent & Child Switches",
    "category": "switch",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/switch/switch-11.tsx"
    ]
  },
  {
    "name": "switch-12",
    "title": "Switch 12 - Notification Matrix",
    "category": "switch",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/switch/switch-12.tsx"
    ]
  },
  {
    "name": "switch-13",
    "title": "Switch 13 - Confirm Before Enabling",
    "category": "switch",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/switch/switch-13.tsx"
    ]
  },
  {
    "name": "tabs-01",
    "title": "Tabs-01 - Animated",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-01.tsx"
    ]
  },
  {
    "name": "tabs-02",
    "title": "Tabs-02 - Transition",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-02.tsx"
    ]
  },
  {
    "name": "tabs-03",
    "title": "Tabs-03 - With Icon",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-03.tsx"
    ]
  },
  {
    "name": "tabs-04",
    "title": "Tabs-04 - With Count",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-04.tsx"
    ]
  },
  {
    "name": "tabs-05",
    "title": "Tabs-05 - Underline",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-05.tsx"
    ]
  },
  {
    "name": "tabs-06",
    "title": "Tabs-06 - Vertical",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-06.tsx"
    ]
  },
  {
    "name": "tabs-07",
    "title": "Tabs-07 - Icon & Description",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-07.tsx"
    ]
  },
  {
    "name": "tabs-08",
    "title": "Tabs 08 - Animated Dashboard Tabs",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-08.tsx"
    ]
  },
  {
    "name": "tabs-09",
    "title": "Tabs 09 - Seasonal PixelSnow Tabs",
    "category": "tabs",
    "files": [
      "components/quadra-shadcn/tabs/tabs-09.tsx",
      "components/quadra-shadcn/animations/PixelSnow.tsx",
      "components/quadra-shadcn/animations/PixelSnow.css",
      "components/quadra-shadcn/animations/BackgroundBeamsWithCollision.tsx"
    ]
  },
  {
    "name": "tabs-10",
    "title": "Tabs 10 - Package Manager",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-10.tsx"
    ]
  },
  {
    "name": "tabs-11",
    "title": "Tabs 11 - Browser Tabs",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-11.tsx"
    ]
  },
  {
    "name": "tabs-12",
    "title": "Tabs 12 - Scrollable Overflow",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-12.tsx"
    ]
  },
  {
    "name": "tabs-13",
    "title": "Tabs 13 - Billing Toggle",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-13.tsx",
      "components/quadra-shadcn/tabs/tabs-13.css"
    ]
  },
  {
    "name": "tabs-14",
    "title": "Tabs 14 - Status Dots",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-14.tsx"
    ]
  },
  {
    "name": "tabs-15",
    "title": "Tabs 15 - Wizard Steps",
    "category": "tabs",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/tabs/tabs-15.tsx"
    ]
  },
  {
    "name": "card-01",
    "title": "Card-01 - ArticlePreviewCard",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-01.tsx"
    ]
  },
  {
    "name": "card-02",
    "title": "Card-02 - Preview Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-02.tsx"
    ]
  },
  {
    "name": "card-03",
    "title": "Card-03 - Product Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-03.tsx"
    ]
  },
  {
    "name": "card-04",
    "title": "Card-04 - Welcome Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-04.tsx"
    ]
  },
  {
    "name": "card-05",
    "title": "Card-05 - Analytics Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-05.tsx"
    ]
  },
  {
    "name": "card-06",
    "title": "Card-06 - Statistics Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-06.tsx"
    ]
  },
  {
    "name": "card-07",
    "title": "Card-07 - Audio Frequency Visualizer",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-07.tsx"
    ]
  },
  {
    "name": "card-08",
    "title": "Card-08 - Invite Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-08.tsx"
    ]
  },
  {
    "name": "card-09",
    "title": "Card-09 - Invite Member Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-09.tsx"
    ]
  },
  {
    "name": "card-10",
    "title": "Card-10 - Appointment Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-10.tsx"
    ]
  },
  {
    "name": "card-11",
    "title": "Card-11 - Assign Task Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-11.tsx"
    ]
  },
  {
    "name": "card-12",
    "title": "Card-12 - Weekly Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-12.tsx"
    ]
  },
  {
    "name": "card-13",
    "title": "Card-13 - Contributed Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-13.tsx"
    ]
  },
  {
    "name": "card-14",
    "title": "Card-14 - Ecommerce Product Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-14.tsx"
    ]
  },
  {
    "name": "card-15",
    "title": "Card-15 - Credit Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-15.tsx"
    ]
  },
  {
    "name": "card-16",
    "title": "Card 16 - Integration Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-16.tsx"
    ]
  },
  {
    "name": "card-17",
    "title": "Card 17 - Testimonial Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-17.tsx"
    ]
  },
  {
    "name": "card-18",
    "title": "Card 18 - Highlighted Comparison Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-18.tsx"
    ]
  },
  {
    "name": "card-19",
    "title": "Card 19 - Place Card",
    "category": "card",
    "files": [
      "components/quadra-shadcn/card/card-19.tsx"
    ]
  },
  {
    "name": "card-20",
    "title": "Card 20 - Animated Event Card",
    "category": "card",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/card/card-20.tsx"
    ]
  },
  {
    "name": "shine-border-01",
    "title": "Shine Border-01 - Basic",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-01.tsx"
    ]
  },
  {
    "name": "shine-border-02",
    "title": "Shine Border-02 - Security Card",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-02.tsx"
    ]
  },
  {
    "name": "shine-border-03",
    "title": "Shine Border-03 - Feature Card",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-03.tsx"
    ]
  },
  {
    "name": "shine-border-04",
    "title": "Shine Border-04 - Stats Card",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-04.tsx"
    ]
  },
  {
    "name": "shine-border-05",
    "title": "Shine Border 05 - Aurora Glow",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-05.tsx"
    ]
  },
  {
    "name": "shine-border-06",
    "title": "Shine Border 06 - Focus Frame",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-06.tsx"
    ]
  },
  {
    "name": "shine-border-07",
    "title": "Shine Border 07 - Marching Dashes",
    "category": "shine-border",
    "files": [
      "components/quadra-shadcn/shine-border/shine-border-07.tsx"
    ]
  },
  {
    "name": "number-ticker-01",
    "title": "Number Ticker-01 - Basic",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-01.tsx"
    ]
  },
  {
    "name": "number-ticker-02",
    "title": "Number Ticker-02 - Currency Counter",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-02.tsx"
    ]
  },
  {
    "name": "number-ticker-03",
    "title": "Number Ticker-03 - Countdown Counter",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-03.tsx"
    ]
  },
  {
    "name": "number-ticker-04",
    "title": "Number Ticker-04 - Growth Metrics Counter",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-04.tsx"
    ]
  },
  {
    "name": "number-ticker-05",
    "title": "Number Ticker-05 - Real-Time Metrics Counter",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-05.tsx"
    ]
  },
  {
    "name": "number-ticker-06",
    "title": "Number Ticker 06 - Social Proof",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-06.tsx"
    ]
  },
  {
    "name": "number-ticker-07",
    "title": "Number Ticker 07 - Trading",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-07.tsx"
    ]
  },
  {
    "name": "number-ticker-08",
    "title": "Number Ticker 08 - Segmented LCD",
    "category": "number-ticker",
    "files": [
      "components/quadra-shadcn/number-ticker/number-ticker-08.tsx"
    ]
  },
  {
    "name": "spinning-text-01",
    "title": "Spinning Text-01 - Basic",
    "category": "spinning-text",
    "files": [
      "components/quadra-shadcn/spinning-text/spinning-text-01.tsx"
    ]
  },
  {
    "name": "spinning-text-02",
    "title": "Spinning Text-02 - With Icon",
    "category": "spinning-text",
    "files": [
      "components/quadra-shadcn/spinning-text/spinning-text-02.tsx"
    ]
  },
  {
    "name": "date-picker-01",
    "title": "Date Picker 01 - Data & Time Picker",
    "category": "date-picker",
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-01.tsx"
    ]
  },
  {
    "name": "date-picker-02",
    "title": "Date Picker 02 - Date Range",
    "category": "date-picker",
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-02.tsx"
    ]
  },
  {
    "name": "date-picker-03",
    "title": "Date Picker 03 - Time Picker",
    "category": "date-picker",
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-03.tsx"
    ]
  },
  {
    "name": "date-picker-04",
    "title": "Date Picker 04 - Date of Birth",
    "category": "date-picker",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-04.tsx"
    ]
  },
  {
    "name": "date-picker-05",
    "title": "Date Picker 05 - Task Due Date",
    "category": "date-picker",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-05.tsx"
    ]
  },
  {
    "name": "date-picker-06",
    "title": "Date Picker 06 - Multiple Dates",
    "category": "date-picker",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/date-picker/date-picker-06.tsx"
    ]
  },
  {
    "name": "file-upload-01",
    "title": "File Upload-01 - Animated File Upload",
    "category": "file-upload",
    "files": [
      "components/quadra-shadcn/file-upload/file-upload-01.tsx"
    ]
  },
  {
    "name": "combobox-01",
    "title": "Combobox 01 - With Icons",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-01.tsx"
    ]
  },
  {
    "name": "combobox-02",
    "title": "Combobox 02 - With Custom Check Icon",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-02.tsx"
    ]
  },
  {
    "name": "combobox-03",
    "title": "Combobox 03 - With Add Button",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-03.tsx"
    ]
  },
  {
    "name": "combobox-04",
    "title": "Combobox 04 - Timezone",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-04.tsx"
    ]
  },
  {
    "name": "combobox-05",
    "title": "Combobox 05 - Users",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-05.tsx"
    ]
  },
  {
    "name": "combobox-06",
    "title": "Combobox 06 - With Flag",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-06.tsx"
    ]
  },
  {
    "name": "combobox-07",
    "title": "Combobox 07 - Creatable",
    "category": "combobox",
    "files": [
      "components/quadra-shadcn/combobox/combobox-07.tsx"
    ]
  },
  {
    "name": "carousel-01",
    "title": "Carousel-01 - Custom Dots",
    "category": "carousel",
    "files": [
      "components/quadra-shadcn/carousel/carousel-01.tsx"
    ]
  },
  {
    "name": "carousel-02",
    "title": "Carousel-02 - Custom Navigation",
    "category": "carousel",
    "files": [
      "components/quadra-shadcn/carousel/carousel-02.tsx"
    ]
  },
  {
    "name": "carousel-03",
    "title": "Carousel-03 - Index",
    "category": "carousel",
    "files": [
      "components/quadra-shadcn/carousel/carousel-03.tsx"
    ]
  },
  {
    "name": "carousel-04",
    "title": "Carousel-04 - Cards",
    "category": "carousel",
    "files": [
      "components/quadra-shadcn/carousel/carousel-04.tsx"
    ]
  },
  {
    "name": "alert-01",
    "title": "Alert-01 - Alert with Password Detail",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-01.tsx"
    ]
  },
  {
    "name": "alert-02",
    "title": "Alert-02 - Alert with User Detail",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-02.tsx"
    ]
  },
  {
    "name": "alert-03",
    "title": "Alert-03 - Social Alert",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-03.tsx",
      "components/ui/confetti.tsx"
    ]
  },
  {
    "name": "alert-04",
    "title": "Alert-04 - Indicator Destructive Alert",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-04.tsx"
    ]
  },
  {
    "name": "alert-05",
    "title": "Alert-05 - Dark Alert",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-05.tsx"
    ]
  },
  {
    "name": "alert-06",
    "title": "Alert-06 - Gradient Alert",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-06.tsx"
    ]
  },
  {
    "name": "alert-07",
    "title": "Alert 07 - With Hover-Fill Dismiss",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-07.tsx"
    ]
  },
  {
    "name": "alert-08",
    "title": "Alert 08 - Evaporate Dismiss",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-08.tsx"
    ]
  },
  {
    "name": "alert-09",
    "title": "Alert 09 - Publish Confirmation",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-09.tsx"
    ]
  },
  {
    "name": "alert-10",
    "title": "Alert 10 - Two Step Delete",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-10.tsx"
    ]
  },
  {
    "name": "alert-11",
    "title": "Alert 11 - Hold to Confirm",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-11.tsx"
    ]
  },
  {
    "name": "alert-12",
    "title": "Alert 12 - Type to Confirm",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-12.tsx"
    ]
  },
  {
    "name": "alert-13",
    "title": "Alert 13 - Async with Success",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-13.tsx"
    ]
  },
  {
    "name": "alert-14",
    "title": "Alert 14 - Logout with Profile",
    "category": "alert",
    "files": [
      "components/quadra-shadcn/alert/alert-14.tsx"
    ]
  },
  {
    "name": "alert-15",
    "title": "Alert 15 - Semantic Variants",
    "category": "alert",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/alert/alert-15.tsx"
    ]
  },
  {
    "name": "alert-16",
    "title": "Alert 16 - Update Available",
    "category": "alert",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/alert/alert-16.tsx"
    ]
  },
  {
    "name": "alert-17",
    "title": "Alert 17 - Announcement Banner",
    "category": "alert",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/alert/alert-17.tsx"
    ]
  },
  {
    "name": "alert-18",
    "title": "Alert 18 - Form Error Summary",
    "category": "alert",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/alert/alert-18.tsx"
    ]
  },
  {
    "name": "alert-19",
    "title": "Alert 19 - Usage Limit",
    "category": "alert",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/alert/alert-19.tsx"
    ]
  },
  {
    "name": "breadcrumb-01",
    "title": "breadcrumb-01 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-01.tsx"
    ]
  },
  {
    "name": "breadcrumb-02",
    "title": "breadcrumb-02 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-02.tsx"
    ]
  },
  {
    "name": "breadcrumb-03",
    "title": "breadcrumb-03 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-03.tsx"
    ]
  },
  {
    "name": "breadcrumb-04",
    "title": "breadcrumb-04 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-04.tsx"
    ]
  },
  {
    "name": "breadcrumb-05",
    "title": "breadcrumb-05 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-05.tsx"
    ]
  },
  {
    "name": "breadcrumb-06",
    "title": "breadcrumb-06 - Breadcrumb",
    "category": "breadcrumb",
    "files": [
      "components/quadra-shadcn/breadcrumb/breadcrumb-06.tsx"
    ]
  },
  {
    "name": "dialog-01",
    "title": "Dialog 01 - Slide from Top",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-01.tsx"
    ]
  },
  {
    "name": "dialog-02",
    "title": "Dialog 02 - Slide from Bottom",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-02.tsx"
    ]
  },
  {
    "name": "dialog-03",
    "title": "Dialog 03 - Slide from Left",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-03.tsx"
    ]
  },
  {
    "name": "dialog-04",
    "title": "Dialog 04 - Slide from Right",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-04.tsx"
    ]
  },
  {
    "name": "dialog-05",
    "title": "Dialog 05 - Zoom In",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-05.tsx"
    ]
  },
  {
    "name": "dialog-06",
    "title": "Dialog 06 - Zoom Out",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-06.tsx"
    ]
  },
  {
    "name": "dialog-07",
    "title": "Dialog 07 - Connect Integration",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-07.tsx",
      "components/quadra-shadcn/dialog/dialog-07.css"
    ]
  },
  {
    "name": "dialog-08",
    "title": "Dialog 08 - Connectors",
    "category": "dialog",
    "files": [
      "components/quadra-shadcn/dialog/dialog-08.tsx"
    ]
  },
  {
    "name": "dialog-09",
    "title": "Dialog 09 - Edit Profile",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-09.tsx"
    ]
  },
  {
    "name": "dialog-10",
    "title": "Dialog 10 - Sign In",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-10.tsx"
    ]
  },
  {
    "name": "dialog-11",
    "title": "Dialog 11 - Sign Up",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-11.tsx"
    ]
  },
  {
    "name": "dialog-12",
    "title": "Dialog 12 - OTP Verification",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-12.tsx"
    ]
  },
  {
    "name": "dialog-13",
    "title": "Dialog 13 - Upgrade Plan",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-13.tsx"
    ]
  },
  {
    "name": "dialog-14",
    "title": "Dialog 14 - Responsive Dialog",
    "category": "dialog",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/dialog/dialog-14.tsx"
    ]
  },
  {
    "name": "popover-01",
    "title": "Popover 01 - About Quadra shadcn",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-01.tsx"
    ]
  },
  {
    "name": "popover-02",
    "title": "Popover 02 - User Profile Card",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-02.tsx"
    ]
  },
  {
    "name": "popover-03",
    "title": "Popover 03 - Notifications",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-03.tsx"
    ]
  },
  {
    "name": "popover-04",
    "title": "Popover 04 - Volume Control",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-04.tsx"
    ]
  },
  {
    "name": "popover-05",
    "title": "Popover 05 - Download Progress",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-05.tsx"
    ]
  },
  {
    "name": "popover-06",
    "title": "Popover 06 - Location",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-06.tsx"
    ]
  },
  {
    "name": "popover-07",
    "title": "Popover 07 - Color Picker",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-07.tsx"
    ]
  },
  {
    "name": "popover-08",
    "title": "Popover 08 - Product Tour",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-08.tsx"
    ]
  },
  {
    "name": "popover-09",
    "title": "Popover 09 - Status Picker",
    "category": "popover",
    "files": [
      "components/quadra-shadcn/popover/popover-09.tsx"
    ]
  },
  {
    "name": "slider-01",
    "title": "Slider 01 - Volume Control",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-01.tsx"
    ]
  },
  {
    "name": "slider-02",
    "title": "Slider 02 - Emoji Rating",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-02.tsx"
    ]
  },
  {
    "name": "slider-03",
    "title": "Slider 03 - Temperature Control",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-03.tsx"
    ]
  },
  {
    "name": "slider-04",
    "title": "Slider 04 - Modern Volume",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-04.tsx"
    ]
  },
  {
    "name": "slider-05",
    "title": "Slider 05 - Price Range Filter",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-05.tsx"
    ]
  },
  {
    "name": "slider-06",
    "title": "Slider 06 - Slingshot Launch Power",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-06.tsx"
    ]
  },
  {
    "name": "slider-07",
    "title": "Slider 07 - Circular Volume Dial",
    "category": "slider",
    "files": [
      "components/quadra-shadcn/slider/slider-07.tsx"
    ]
  },
  {
    "name": "slider-08",
    "title": "Slider 08 - With Number Input",
    "category": "slider",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/slider/slider-08.tsx"
    ]
  },
  {
    "name": "slider-09",
    "title": "Slider 09 - Ticks & Labels",
    "category": "slider",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/slider/slider-09.tsx"
    ]
  },
  {
    "name": "slider-10",
    "title": "Slider 10 - Floating Value Label",
    "category": "slider",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/slider/slider-10.tsx"
    ]
  },
  {
    "name": "skeleton-01",
    "title": "Skeleton 01 - Profile with Stats",
    "category": "skeleton",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-01.tsx"
    ]
  },
  {
    "name": "skeleton-02",
    "title": "Skeleton 02 - Table with Avatars",
    "category": "skeleton",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-02.tsx"
    ]
  },
  {
    "name": "skeleton-03",
    "title": "Skeleton 03 - List with Icons",
    "category": "skeleton",
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-03.tsx"
    ]
  },
  {
    "name": "skeleton-04",
    "title": "Skeleton 04 - Product Card Grid",
    "category": "skeleton",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-04.tsx"
    ]
  },
  {
    "name": "skeleton-05",
    "title": "Skeleton 05 - Loading to Content",
    "category": "skeleton",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-05.tsx"
    ]
  },
  {
    "name": "skeleton-06",
    "title": "Skeleton 06 - Chat Conversation",
    "category": "skeleton",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-06.tsx"
    ]
  },
  {
    "name": "skeleton-07",
    "title": "Skeleton 07 - Dashboard",
    "category": "skeleton",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-07.tsx"
    ]
  },
  {
    "name": "skeleton-08",
    "title": "Skeleton 08 - Shimmer Article",
    "category": "skeleton",
    "isNew": true,
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/skeleton/skeleton-08.tsx"
    ]
  },
  {
    "name": "spinner-01",
    "title": "Spinner 01 - Default",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-01.tsx"
    ]
  },
  {
    "name": "spinner-02",
    "title": "Spinner 02 - Throbber",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-02.tsx"
    ]
  },
  {
    "name": "spinner-03",
    "title": "Spinner 03 - Pinwheel",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-03.tsx"
    ]
  },
  {
    "name": "spinner-04",
    "title": "Spinner 04 - Circle Filled",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-04.tsx"
    ]
  },
  {
    "name": "spinner-05",
    "title": "Spinner 05 - Ellipsis",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-05.tsx"
    ]
  },
  {
    "name": "spinner-06",
    "title": "Spinner 06 - Bars",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-06.tsx"
    ]
  },
  {
    "name": "spinner-07",
    "title": "Spinner 07 - Orbital Spinner",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-07.tsx"
    ]
  },
  {
    "name": "spinner-08",
    "title": "Spinner 08 - Clock Ring",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-08.tsx"
    ]
  },
  {
    "name": "spinner-09",
    "title": "Spinner 09 - Ripple",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-09.tsx"
    ]
  },
  {
    "name": "spinner-10",
    "title": "Spinner 10 - Liquid Wave",
    "category": "spinner",
    "files": [
      "components/quadra-shadcn/spinner/spinner-10.tsx"
    ]
  },
  {
    "name": "sonner-01",
    "title": "Sonner 01 - Upload File",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-01.tsx"
    ]
  },
  {
    "name": "sonner-02",
    "title": "Sonner 02 - Delete Project",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-02.tsx"
    ]
  },
  {
    "name": "sonner-03",
    "title": "Sonner 03 - Invite Member",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-03.tsx"
    ]
  },
  {
    "name": "sonner-04",
    "title": "Sonner 04 - Custom PR Merge",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-04.tsx"
    ]
  },
  {
    "name": "sonner-05",
    "title": "Sonner 05 - Custom Sync Status",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-05.tsx"
    ]
  },
  {
    "name": "sonner-06",
    "title": "Sonner 06 - Success Payout",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-06.tsx"
    ]
  },
  {
    "name": "sonner-07",
    "title": "Sonner 07 - Failed Payout",
    "category": "sonner",
    "files": [
      "components/quadra-shadcn/sonner/sonner-07.tsx"
    ]
  },
  {
    "name": "sonner-08",
    "title": "Sonner 08 - Toast Types",
    "category": "sonner",
    "isNew": true,
    "files": [
      "components/ui/toast.tsx",
      "components/quadra-shadcn/sonner/sonner-08.tsx"
    ]
  },
  {
    "name": "sonner-09",
    "title": "Sonner 09 - Undo Action",
    "category": "sonner",
    "isNew": true,
    "files": [
      "components/ui/toast.tsx",
      "components/quadra-shadcn/sonner/sonner-09.tsx"
    ]
  },
  {
    "name": "sonner-10",
    "title": "Sonner 10 - Positions",
    "category": "sonner",
    "isNew": true,
    "files": [
      "components/ui/toast.tsx",
      "components/quadra-shadcn/sonner/sonner-10.tsx"
    ]
  },
  {
    "name": "pagination-01",
    "title": "Pagination 01 - Floating Pill",
    "category": "pagination",
    "files": [
      "components/quadra-shadcn/pagination/pagination-01.tsx"
    ]
  },
  {
    "name": "pagination-02",
    "title": "Pagination 02 - Premium Ribbon",
    "category": "pagination",
    "files": [
      "components/quadra-shadcn/pagination/pagination-02.tsx"
    ]
  },
  {
    "name": "pagination-03",
    "title": "Pagination 03 - Interactive Jump",
    "category": "pagination",
    "files": [
      "components/quadra-shadcn/pagination/pagination-03.tsx"
    ]
  },
  {
    "name": "pagination-04",
    "title": "Pagination 04 - Numbered with Ellipsis",
    "category": "pagination",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/pagination/pagination-04.tsx"
    ]
  },
  {
    "name": "pagination-05",
    "title": "Pagination 05 - Table Footer",
    "category": "pagination",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/pagination/pagination-05.tsx"
    ]
  },
  {
    "name": "pagination-06",
    "title": "Pagination 06 - Docs Previous / Next",
    "category": "pagination",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/pagination/pagination-06.tsx"
    ]
  },
  {
    "name": "scroll-area-01",
    "title": "Scroll Area 01 - Custom File Explorer",
    "category": "scroll-area",
    "files": [
      "components/quadra-shadcn/scroll-area/scroll-area-01.tsx"
    ]
  },
  {
    "name": "scroll-area-02",
    "title": "Scroll Area 02 - Horizontal Profile Stories",
    "category": "scroll-area",
    "files": [
      "components/quadra-shadcn/scroll-area/scroll-area-02.tsx"
    ]
  },
  {
    "name": "scroll-area-03",
    "title": "Scroll Area 03 - Vertical Image Gallery",
    "category": "scroll-area",
    "files": [
      "components/quadra-shadcn/scroll-area/scroll-area-03.tsx"
    ]
  },
  {
    "name": "input-mask-01",
    "title": "Input Mask 01 - Card Number",
    "category": "input-mask",
    "files": [
      "components/quadra-shadcn/input-mask/input-mask-01.tsx"
    ]
  },
  {
    "name": "input-mask-02",
    "title": "Input Mask 02 - Card Expiry Date",
    "category": "input-mask",
    "files": [
      "components/quadra-shadcn/input-mask/input-mask-02.tsx"
    ]
  },
  {
    "name": "input-mask-03",
    "title": "Input Mask 03 - MAC Address",
    "category": "input-mask",
    "files": [
      "components/quadra-shadcn/input-mask/input-mask-03.tsx"
    ]
  },
  {
    "name": "collapsible-01",
    "title": "Collapsible 01 - Release Changelog",
    "category": "collapsible",
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-01.tsx"
    ]
  },
  {
    "name": "collapsible-02",
    "title": "Collapsible 02 - Dashboard Sidebar",
    "category": "collapsible",
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-02.tsx"
    ]
  },
  {
    "name": "collapsible-03",
    "title": "Collapsible 03 - API Keys Manager",
    "category": "collapsible",
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-03.tsx"
    ]
  },
  {
    "name": "collapsible-04",
    "title": "Collapsible 04 - User Profile",
    "category": "collapsible",
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-04.tsx"
    ]
  },
  {
    "name": "collapsible-05",
    "title": "Collapsible 05 - Token Usage",
    "category": "collapsible",
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-05.tsx"
    ]
  },
  {
    "name": "collapsible-06",
    "title": "Collapsible 06 - Read More",
    "category": "collapsible",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-06.tsx"
    ]
  },
  {
    "name": "collapsible-07",
    "title": "Collapsible 07 - Order Summary",
    "category": "collapsible",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-07.tsx"
    ]
  },
  {
    "name": "collapsible-08",
    "title": "Collapsible 08 - Advanced Options",
    "category": "collapsible",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-08.tsx"
    ]
  },
  {
    "name": "collapsible-09",
    "title": "Collapsible 09 - Expandable Code",
    "category": "collapsible",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/collapsible/collapsible-09.tsx"
    ]
  },
  {
    "name": "progress-01",
    "title": "Progress 01 - Simple Upload",
    "category": "progress",
    "files": [
      "components/quadra-shadcn/progress/progress-01.tsx"
    ]
  },
  {
    "name": "progress-02",
    "title": "Progress 02 - Onboarding Stepper",
    "category": "progress",
    "files": [
      "components/quadra-shadcn/progress/progress-02.tsx"
    ]
  },
  {
    "name": "progress-03",
    "title": "Progress 03 - Skills Dashboard",
    "category": "progress",
    "files": [
      "components/quadra-shadcn/progress/progress-03.tsx"
    ]
  },
  {
    "name": "progress-04",
    "title": "Progress 04 - Shimmer Status Progress",
    "category": "progress",
    "files": [
      "components/quadra-shadcn/progress/progress-04.tsx"
    ]
  },
  {
    "name": "progress-05",
    "title": "Progress 05 - Circular Rings",
    "category": "progress",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/progress/progress-05.tsx"
    ]
  },
  {
    "name": "progress-06",
    "title": "Progress 06 - Labeled Colors",
    "category": "progress",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/progress/progress-06.tsx"
    ]
  },
  {
    "name": "progress-07",
    "title": "Progress 07 - Segmented Storage",
    "category": "progress",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/progress/progress-07.tsx"
    ]
  },
  {
    "name": "progress-08",
    "title": "Progress 08 - Multi File Upload",
    "category": "progress",
    "isNew": true,
    "isAnimate": true,
    "files": [
      "components/quadra-shadcn/progress/progress-08.tsx"
    ]
  },
  {
    "name": "progress-09",
    "title": "Progress 09 - Page Loading & Indeterminate",
    "category": "progress",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/progress/progress-09.tsx"
    ]
  },
  {
    "name": "dropdown-menu-01",
    "title": "Dropdown Menu 01 - User Profile",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-01.tsx"
    ]
  },
  {
    "name": "dropdown-menu-02",
    "title": "Dropdown Menu 02 - Notifications",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-02.tsx"
    ]
  },
  {
    "name": "dropdown-menu-03",
    "title": "Dropdown Menu 03 - Voice Chat",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-03.tsx"
    ]
  },
  {
    "name": "dropdown-menu-04",
    "title": "Dropdown Menu 04 - Shopping Cart",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-04.tsx"
    ]
  },
  {
    "name": "dropdown-menu-05",
    "title": "Dropdown Menu 05 - Search",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-05.tsx"
    ]
  },
  {
    "name": "dropdown-menu-06",
    "title": "Dropdown Menu 06 - Filters",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-06.tsx"
    ]
  },
  {
    "name": "dropdown-menu-07",
    "title": "Dropdown Menu 07 - Export",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-07.tsx"
    ]
  },
  {
    "name": "dropdown-menu-08",
    "title": "Dropdown Menu 08 - Language Selector",
    "category": "dropdown-menu",
    "files": [
      "components/quadra-shadcn/dropdown-menu/dropdown-menu-08.tsx"
    ]
  },
  {
    "name": "input-otp-01",
    "title": "Input OTP-01 - Default",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-01.tsx"
    ]
  },
  {
    "name": "input-otp-02",
    "title": "Input OTP-02 - Digits Only",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-02.tsx"
    ]
  },
  {
    "name": "input-otp-03",
    "title": "Input OTP-03 - With Separator",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-03.tsx"
    ]
  },
  {
    "name": "input-otp-04",
    "title": "Input OTP-04 - Disabled",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-04.tsx"
    ]
  },
  {
    "name": "input-otp-05",
    "title": "Input OTP-05 - Controlled",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-05.tsx"
    ]
  },
  {
    "name": "input-otp-06",
    "title": "Input OTP-06 - Invalid",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-06.tsx"
    ]
  },
  {
    "name": "input-otp-07",
    "title": "Input OTP-07 - Four Digits",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-07.tsx"
    ]
  },
  {
    "name": "input-otp-08",
    "title": "Input OTP-08 - Alphanumeric",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-08.tsx"
    ]
  },
  {
    "name": "input-otp-09",
    "title": "Input OTP-09 - Animated",
    "category": "input-otp",
    "files": [
      "components/quadra-shadcn/input-otp/input-otp-09.tsx"
    ]
  },
  {
    "name": "autocomplete-01",
    "title": "Autocomplete-01 - Default",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-01.tsx"
    ]
  },
  {
    "name": "autocomplete-02",
    "title": "Autocomplete-02 - Size variants",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-02.tsx"
    ]
  },
  {
    "name": "autocomplete-03",
    "title": "Autocomplete-03 - Vanish Animation",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-03.tsx"
    ]
  },
  {
    "name": "autocomplete-04",
    "title": "Autocomplete-04 - Team Member Search",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-04.tsx"
    ]
  },
  {
    "name": "autocomplete-05",
    "title": "Autocomplete-05 - Async Search",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-05.tsx"
    ]
  },
  {
    "name": "autocomplete-06",
    "title": "Autocomplete-06 - With Icon",
    "category": "autocomplete",
    "files": [
      "components/ui/autocomplete.tsx",
      "components/quadra-shadcn/autocomplete/autocomplete-06.tsx"
    ]
  },
  {
    "name": "context-menu-01",
    "title": "Context Menu-01 - Animated Actions",
    "category": "context-menu",
    "files": [
      "components/quadra-shadcn/context-menu/context-menu-01.tsx"
    ]
  },
  {
    "name": "context-menu-02",
    "title": "Context Menu-02 - Radial Bubble",
    "category": "context-menu",
    "files": [
      "components/quadra-shadcn/context-menu/context-menu-02.tsx"
    ]
  },
  {
    "name": "context-menu-03",
    "title": "Context Menu 03 - File Manager",
    "category": "context-menu",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/context-menu/context-menu-03.tsx"
    ]
  },
  {
    "name": "context-menu-04",
    "title": "Context Menu 04 - View Options",
    "category": "context-menu",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/context-menu/context-menu-04.tsx"
    ]
  },
  {
    "name": "context-menu-05",
    "title": "Context Menu 05 - Table Row Actions",
    "category": "context-menu",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/context-menu/context-menu-05.tsx"
    ]
  },
  {
    "name": "command-01",
    "title": "Command-01 - Shortcut Menu",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-01.tsx"
    ]
  },
  {
    "name": "command-02",
    "title": "Command-02 - Scrollable",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-02.tsx"
    ]
  },
  {
    "name": "command-03",
    "title": "Command-03 - Palette",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-03.tsx"
    ]
  },
  {
    "name": "command-04",
    "title": "Command-04 - Team Member Search",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-04.tsx"
    ]
  },
  {
    "name": "command-05",
    "title": "Command-05 - Developer Actions",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-05.tsx"
    ]
  },
  {
    "name": "command-06",
    "title": "Command-06 - Search Files",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-06.tsx"
    ]
  },
  {
    "name": "command-07",
    "title": "Command-07 - Filter Search",
    "category": "command",
    "files": [
      "components/quadra-shadcn/command/command-07.tsx"
    ]
  },
  {
    "name": "code-block-01",
    "title": "Code Block 01 - Default",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-01.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-02",
    "title": "Code Block 02 - Scrollable",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-02.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-03",
    "title": "Code Block 03 - Custom Background",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-03.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-04",
    "title": "Code Block 04 - Highlighted Line",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-04.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-05",
    "title": "Code Block 05 - Multi File",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-05.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-06",
    "title": "Code Block 06 - Language Tabs",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-06.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "code-block-07",
    "title": "Code Block 07 - Install Command",
    "category": "code-block",
    "files": [
      "components/quadra-shadcn/code-block/code-block-07.tsx",
      "components/ui/code-block.tsx"
    ]
  },
  {
    "name": "kbd-01",
    "title": "KBD 01 - KBD in Button",
    "category": "kbd",
    "files": [
      "components/quadra-shadcn/kbd/kbd-01.tsx"
    ]
  },
  {
    "name": "kbd-02",
    "title": "KBD 02 - KBD Group",
    "category": "kbd",
    "files": [
      "components/quadra-shadcn/kbd/kbd-02.tsx"
    ]
  },
  {
    "name": "kbd-03",
    "title": "KBD 03 - KBD in Tooltip",
    "category": "kbd",
    "files": [
      "components/quadra-shadcn/kbd/kbd-03.tsx"
    ]
  },
  {
    "name": "kbd-04",
    "title": "KBD 04 - KBD in Search Input",
    "category": "kbd",
    "files": [
      "components/quadra-shadcn/kbd/kbd-04.tsx"
    ]
  },
  {
    "name": "kbd-05",
    "title": "KBD 05 - KBD Generator",
    "category": "kbd",
    "files": [
      "components/quadra-shadcn/kbd/kbd-05.tsx"
    ]
  },
  {
    "name": "label-01",
    "title": "Label 01 - With Checkbox",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-01.tsx"
    ]
  },
  {
    "name": "label-02",
    "title": "Label 02 - With Input",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-02.tsx"
    ]
  },
  {
    "name": "label-03",
    "title": "Label 03 - With Badge",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-03.tsx"
    ]
  },
  {
    "name": "label-04",
    "title": "Label 04 - With Textarea",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-04.tsx"
    ]
  },
  {
    "name": "label-05",
    "title": "Label 05 - With Switch",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-05.tsx"
    ]
  },
  {
    "name": "label-06",
    "title": "Label 06 - Floating Label",
    "category": "label",
    "files": [
      "components/quadra-shadcn/label/label-06.tsx"
    ]
  },
  {
    "name": "separator-01",
    "title": "Separator 01 - Default",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-01.tsx"
    ]
  },
  {
    "name": "separator-02",
    "title": "Separator 02 - Vertical",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-02.tsx"
    ]
  },
  {
    "name": "separator-03",
    "title": "Separator 03 - Horizontal Label Placement",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-03.tsx"
    ]
  },
  {
    "name": "separator-04",
    "title": "Separator 04 - Vertical Label Placement",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-04.tsx"
    ]
  },
  {
    "name": "separator-05",
    "title": "Separator 05 - Dashed",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-05.tsx"
    ]
  },
  {
    "name": "separator-06",
    "title": "Separator 06 - Gradient Faded",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-06.tsx"
    ]
  },
  {
    "name": "separator-07",
    "title": "Separator 07 - With Badge",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-07.tsx"
    ]
  },
  {
    "name": "separator-08",
    "title": "Separator 08 - With Icon",
    "category": "separator",
    "files": [
      "components/quadra-shadcn/separator/separator-08.tsx"
    ]
  },
  {
    "name": "sheet-01",
    "title": "Sheet 01 - Different Directions",
    "category": "sheet",
    "files": [
      "components/quadra-shadcn/sheet/sheet-01.tsx"
    ]
  },
  {
    "name": "sheet-02",
    "title": "Sheet 02 - Scrollable Content",
    "category": "sheet",
    "files": [
      "components/quadra-shadcn/sheet/sheet-02.tsx"
    ]
  },
  {
    "name": "sheet-03",
    "title": "Sheet 03 - Shopping Cart",
    "category": "sheet",
    "files": [
      "components/quadra-shadcn/sheet/sheet-03.tsx"
    ]
  },
  {
    "name": "sheet-04",
    "title": "Sheet 04 - Filter Panel",
    "category": "sheet",
    "files": [
      "components/quadra-shadcn/sheet/sheet-04.tsx"
    ]
  },
  {
    "name": "toggle-01",
    "title": "Toggle 01 - Animated Sun/Moon",
    "category": "toggle",
    "files": [
      "components/quadra-shadcn/toggle/toggle-01.tsx"
    ]
  },
  {
    "name": "toggle-02",
    "title": "Toggle 02 - Animated Like Button",
    "category": "toggle",
    "files": [
      "components/quadra-shadcn/toggle/toggle-02.tsx"
    ]
  },
  {
    "name": "toggle-03",
    "title": "Toggle 03 - Animated Upvote Button",
    "category": "toggle",
    "files": [
      "components/quadra-shadcn/toggle/toggle-03.tsx"
    ]
  },
  {
    "name": "toggle-04",
    "title": "Toggle 04 - Variants & Sizes",
    "category": "toggle",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle/toggle-04.tsx"
    ]
  },
  {
    "name": "toggle-05",
    "title": "Toggle 05 - Bookmark",
    "category": "toggle",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle/toggle-05.tsx"
    ]
  },
  {
    "name": "toggle-06",
    "title": "Toggle 06 - Follow Button",
    "category": "toggle",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle/toggle-06.tsx"
    ]
  },
  {
    "name": "toggle-07",
    "title": "Toggle 07 - Call Controls",
    "category": "toggle",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle/toggle-07.tsx"
    ]
  },
  {
    "name": "toggle-08",
    "title": "Toggle 08 - Editor View Options",
    "category": "toggle",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle/toggle-08.tsx"
    ]
  },
  {
    "name": "resizable-01",
    "title": "Resizable 01 - Master-Detail Split Pane",
    "category": "resizable",
    "files": [
      "components/quadra-shadcn/resizable/resizable-01.tsx"
    ]
  },
  {
    "name": "resizable-02",
    "title": "Resizable 02 - Horizontal Split",
    "category": "resizable",
    "files": [
      "components/quadra-shadcn/resizable/resizable-02.tsx"
    ]
  },
  {
    "name": "resizable-03",
    "title": "Resizable 03 - Vertical Split",
    "category": "resizable",
    "files": [
      "components/quadra-shadcn/resizable/resizable-03.tsx"
    ]
  },
  {
    "name": "resizable-04",
    "title": "Resizable 04 - Nested Panels",
    "category": "resizable",
    "files": [
      "components/quadra-shadcn/resizable/resizable-04.tsx"
    ]
  },
  {
    "name": "item-01",
    "title": "Item 01 - Team Members List",
    "category": "item",
    "files": [
      "components/quadra-shadcn/item/item-01.tsx"
    ]
  },
  {
    "name": "item-02",
    "title": "Item 02 - Model Grid Cards",
    "category": "item",
    "files": [
      "components/quadra-shadcn/item/item-02.tsx"
    ]
  },
  {
    "name": "field-01",
    "title": "Field 01 - Sign In Form",
    "category": "field",
    "files": [
      "components/quadra-shadcn/field/field-01.tsx"
    ]
  },
  {
    "name": "field-02",
    "title": "Field 02 - Notification Settings",
    "category": "field",
    "files": [
      "components/quadra-shadcn/field/field-02.tsx"
    ]
  },
  {
    "name": "field-03",
    "title": "Field 03 - Choose a Plan",
    "category": "field",
    "files": [
      "components/quadra-shadcn/field/field-03.tsx"
    ]
  },
  {
    "name": "field-04",
    "title": "Field 04 - Shipping Address",
    "category": "field",
    "files": [
      "components/quadra-shadcn/field/field-04.tsx"
    ]
  },
  {
    "name": "stepper-01",
    "title": "Stepper 01 - Custom Square Badges",
    "category": "stepper",
    "files": [
      "components/quadra-shadcn/stepper/stepper-01.tsx"
    ]
  },
  {
    "name": "stepper-02",
    "title": "Stepper 02 - Multi-Step Wizards",
    "category": "stepper",
    "files": [
      "components/quadra-shadcn/stepper/stepper-02.tsx"
    ]
  },
  {
    "name": "stepper-03",
    "title": "Stepper 03 - Animated Progress Indicators",
    "category": "stepper",
    "files": [
      "components/quadra-shadcn/stepper/stepper-03.tsx"
    ]
  },
  {
    "name": "stepper-04",
    "title": "Stepper 04 - Segmented Progress Pill",
    "category": "stepper",
    "files": [
      "components/quadra-shadcn/stepper/stepper-04.tsx"
    ]
  },
  {
    "name": "stepper-05",
    "title": "Stepper 05 - Checkout with Validation",
    "category": "stepper",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/stepper/stepper-05.tsx"
    ]
  },
  {
    "name": "stepper-06",
    "title": "Stepper 06 - Compact Mobile Onboarding",
    "category": "stepper",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/stepper/stepper-06.tsx"
    ]
  },
  {
    "name": "stepper-07",
    "title": "Stepper 07 - Optional & Skipped Steps",
    "category": "stepper",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/stepper/stepper-07.tsx"
    ]
  },
  {
    "name": "input-group-01",
    "title": "Input Group 01 - Autosave Typing Indicator",
    "category": "input-group",
    "files": [
      "components/quadra-shadcn/input-group/input-group-01.tsx"
    ]
  },
  {
    "name": "input-group-02",
    "title": "Input Group 02 - Email Validation Indicator",
    "category": "input-group",
    "files": [
      "components/quadra-shadcn/input-group/input-group-02.tsx"
    ]
  },
  {
    "name": "toggle-group-01",
    "title": "Toggle Group 01 - Animated Formatting Toolbar",
    "category": "toggle-group",
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-01.tsx"
    ]
  },
  {
    "name": "toggle-group-02",
    "title": "Toggle Group 02 - Animated Social Reactions Widget",
    "category": "toggle-group",
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-02.tsx"
    ]
  },
  {
    "name": "toggle-group-03",
    "title": "Toggle Group 03 - Variants & Sizes",
    "category": "toggle-group",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-03.tsx"
    ]
  },
  {
    "name": "toggle-group-04",
    "title": "Toggle Group 04 - View Switcher",
    "category": "toggle-group",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-04.tsx"
    ]
  },
  {
    "name": "toggle-group-05",
    "title": "Toggle Group 05 - Weekday Picker",
    "category": "toggle-group",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-05.tsx"
    ]
  },
  {
    "name": "toggle-group-06",
    "title": "Toggle Group 06 - Chart Time Range",
    "category": "toggle-group",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-06.tsx"
    ]
  },
  {
    "name": "toggle-group-07",
    "title": "Toggle Group 07 - Product Options",
    "category": "toggle-group",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/toggle-group/toggle-group-07.tsx"
    ]
  },
  {
    "name": "drawer-01",
    "title": "Drawer 01 - Onboarding Checklist",
    "category": "drawer",
    "files": [
      "components/quadra-shadcn/drawer/drawer-01.tsx"
    ]
  },
  {
    "name": "drawer-02",
    "title": "Drawer 02 - Shopping Cart",
    "category": "drawer",
    "files": [
      "components/quadra-shadcn/drawer/drawer-02.tsx"
    ]
  },
  {
    "name": "drawer-03",
    "title": "Drawer 03 - Filters Panel",
    "category": "drawer",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/drawer/drawer-03.tsx"
    ]
  },
  {
    "name": "drawer-04",
    "title": "Drawer 04 - Notifications",
    "category": "drawer",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/drawer/drawer-04.tsx"
    ]
  },
  {
    "name": "drawer-05",
    "title": "Drawer 05 - Snap Points Order Tracking",
    "category": "drawer",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/drawer/drawer-05.tsx"
    ]
  },
  {
    "name": "drawer-06",
    "title": "Drawer 06 - Mobile Navigation",
    "category": "drawer",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/drawer/drawer-06.tsx"
    ]
  },
  {
    "name": "rating-01",
    "title": "Rating 01 - Star Rating",
    "category": "rating",
    "files": [
      "components/quadra-shadcn/rating/rating-01.tsx"
    ]
  },
  {
    "name": "rating-02",
    "title": "Rating 02 - Emoji Rating",
    "category": "rating",
    "files": [
      "components/quadra-shadcn/rating/rating-02.tsx"
    ]
  },
  {
    "name": "rating-03",
    "title": "Rating 03 - NPS Scale Rating",
    "category": "rating",
    "files": [
      "components/quadra-shadcn/rating/rating-03.tsx"
    ]
  },
  {
    "name": "sortable-01",
    "title": "Sortable 01 - Sortable Asset List",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-01.tsx"
    ]
  },
  {
    "name": "sortable-02",
    "title": "Sortable 02 - Sortable Asset Grid",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-02.tsx"
    ]
  },
  {
    "name": "sortable-03",
    "title": "Sortable 03 - Sortable Grouped List",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-03.tsx"
    ]
  },
  {
    "name": "sortable-04",
    "title": "Sortable 04 - Sortable Media Library Grid",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-04.tsx"
    ]
  },
  {
    "name": "sortable-05",
    "title": "Sortable 05 - Sortable Numbered Checklist",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-05.tsx"
    ]
  },
  {
    "name": "sortable-06",
    "title": "Sortable 06 - Sortable Music Queue",
    "category": "sortable",
    "files": [
      "components/quadra-shadcn/sortable/sortable-06.tsx"
    ]
  },
  {
    "name": "aspect-ratio-01",
    "title": "Aspect Ratio 01 - Default",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-01.tsx"
    ]
  },
  {
    "name": "aspect-ratio-02",
    "title": "Aspect Ratio 02 - Square Grid",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-02.tsx"
    ]
  },
  {
    "name": "aspect-ratio-03",
    "title": "Aspect Ratio 03 - Caption Overlay",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-03.tsx"
    ]
  },
  {
    "name": "aspect-ratio-04",
    "title": "Aspect Ratio 04 - Video Thumbnail",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-04.tsx"
    ]
  },
  {
    "name": "aspect-ratio-05",
    "title": "Aspect Ratio 05 - Ratio Switcher",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-05.tsx"
    ]
  },
  {
    "name": "aspect-ratio-06",
    "title": "Aspect Ratio 06 - Product Card",
    "category": "aspect-ratio",
    "files": [
      "components/quadra-shadcn/aspect-ratio/aspect-ratio-06.tsx"
    ]
  },
  {
    "name": "questionnaire-01",
    "title": "Questionnaire 01 - Topic-Based Assessment",
    "category": "questionnaire",
    "files": [
      "components/quadra-shadcn/questionnaire/questionnaire-01.tsx"
    ]
  },
  {
    "name": "time-picker-01",
    "title": "Time Picker 01 - Scroll Columns",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-01.tsx"
    ]
  },
  {
    "name": "time-picker-02",
    "title": "Time Picker 02 - Booking Slots",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-02.tsx"
    ]
  },
  {
    "name": "time-picker-03",
    "title": "Time Picker 03 - Ring Track",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-03.tsx"
    ]
  },
  {
    "name": "time-picker-04",
    "title": "Time Picker 04 - Time Range",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-04.tsx"
    ]
  },
  {
    "name": "time-picker-05",
    "title": "Time Picker 05 - Stepper",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-05.tsx"
    ]
  },
  {
    "name": "time-picker-06",
    "title": "Time Picker 06 - Across Time Zones",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-06.tsx"
    ]
  },
  {
    "name": "time-picker-07",
    "title": "Time Picker 07 - Analog Clock Popover",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-07.tsx"
    ]
  },
  {
    "name": "time-picker-08",
    "title": "Time Picker 08 - Analog Clock Dialog",
    "category": "time-picker",
    "files": [
      "components/quadra-shadcn/time-picker/time-picker-08.tsx"
    ]
  },
  {
    "name": "animated-beam-01",
    "title": "Animated Beam 01 - Hub and Spoke",
    "category": "animated-beam",
    "files": [
      "components/quadra-shadcn/animated-beam/animated-beam-01.tsx",
      "components/quadra-shadcn/animated-beam/animated-beam-01.css"
    ]
  },
  {
    "name": "animated-beam-02",
    "title": "Animated Beam 02 - Pipeline",
    "category": "animated-beam",
    "files": [
      "components/quadra-shadcn/animated-beam/animated-beam-02.tsx",
      "components/quadra-shadcn/animated-beam/animated-beam-02.css"
    ]
  },
  {
    "name": "animated-beam-03",
    "title": "Animated Beam 03 - Radial Hub",
    "category": "animated-beam",
    "files": [
      "components/quadra-shadcn/animated-beam/animated-beam-03.tsx",
      "components/quadra-shadcn/animated-beam/animated-beam-03.css"
    ]
  },
  {
    "name": "animated-beam-04",
    "title": "Animated Beam 04 - App Flow",
    "category": "animated-beam",
    "files": [
      "components/quadra-shadcn/animated-beam/animated-beam-04.tsx",
      "components/quadra-shadcn/animated-beam/animated-beam-04.css"
    ]
  },
  {
    "name": "table-01",
    "title": "Table 01 - Basic",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-01.tsx"
    ]
  },
  {
    "name": "table-02",
    "title": "Table 02 - With Footer",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-02.tsx"
    ]
  },
  {
    "name": "table-03",
    "title": "Table 03 - Status Badges",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-03.tsx"
    ]
  },
  {
    "name": "table-04",
    "title": "Table 04 - Actions Column",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-04.tsx"
    ]
  },
  {
    "name": "table-05",
    "title": "Table 05 - Selectable Rows",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-05.tsx"
    ]
  },
  {
    "name": "table-06",
    "title": "Table 06 - In a Card",
    "category": "table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/table/table-06.tsx"
    ]
  },
  {
    "name": "data-table-01",
    "title": "Data Table 01 - Basic",
    "category": "data-table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/data-table/data-table-01.tsx"
    ]
  },
  {
    "name": "data-table-02",
    "title": "Data Table 02 - Sorting",
    "category": "data-table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/data-table/data-table-02.tsx"
    ]
  },
  {
    "name": "data-table-03",
    "title": "Data Table 03 - Filter & Pagination",
    "category": "data-table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/data-table/data-table-03.tsx"
    ]
  },
  {
    "name": "data-table-04",
    "title": "Data Table 04 - Row Selection",
    "category": "data-table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/data-table/data-table-04.tsx"
    ]
  },
  {
    "name": "data-table-05",
    "title": "Data Table 05 - Filter, Sort, Select & Hide Columns",
    "category": "data-table",
    "isNew": true,
    "files": [
      "components/quadra-shadcn/data-table/data-table-05.tsx"
    ]
  }
]
