// Each component's own radius variable and the scale step its classes fall back to,
// e.g. rounded-(--card-radius,var(--radius-xl)). `bun run check:radius` keeps this
// list and the classes in ui/* in step.
import type { Token } from "@/docs/radius"

export type Part = { variable: string; step: Token | "none"; name: string; uses: string }

export const parts: Array<{ group: string; items: Array<Part> }> = [
  {
    group: "Controls",
    items: [
      { variable: "button", step: "lg", name: "Button", uses: "button, the ends of a button group, its text, navigation menu triggers and top links" },
      { variable: "control-sm", step: "md", name: "Small controls", uses: "small buttons, small selects and toggles, buttons in input groups, multi-select and combobox chips (capped at 10 to 12px)" },
      { variable: "input", step: "lg", name: "Input", uses: "input, autocomplete, combobox and multi-select fields, the questionnaire's text answer" },
      { variable: "textarea", step: "lg", name: "Textarea", uses: "textarea" },
      { variable: "select", step: "lg", name: "Select", uses: "select trigger, native select" },
      { variable: "input-group", step: "lg", name: "Input group", uses: "the input group frame, the command search field" },
      { variable: "input-otp", step: "lg", name: "Input OTP", uses: "the OTP group and its end slots" },
      { variable: "toggle", step: "lg", name: "Toggle", uses: "toggle, toggle group" },
      { variable: "tabs", step: "lg", name: "Tabs", uses: "the tab list, the menubar" },
      { variable: "tabs-trigger", step: "md", name: "Tab", uses: "each tab inside the list, menubar triggers" },
      { variable: "badge", step: "4xl", name: "Badge", uses: "badge" },
      { variable: "choice-card", step: "lg", name: "Choice card", uses: "a field label wrapping its field (choice cards), questionnaire choices" },
      { variable: "kbd", step: "sm", name: "Kbd", uses: "kbd, kbd in tooltips" },
    ],
  },
  {
    group: "Surfaces",
    items: [
      { variable: "card", step: "none", name: "Card", uses: "card, its header, footer and edge images" },
      { variable: "dialog", step: "md", name: "Dialog", uses: "dialog, alert dialog" },
      { variable: "drawer", step: "none", name: "Drawer", uses: "the drawer's open edge" },
      { variable: "popover", step: "sm", name: "Popover", uses: "popover, hover card" },
      { variable: "menu", step: "sm", name: "Menu", uses: "dropdown, context and menubar menus, select, combobox, autocomplete and multi-select lists, navigation menu" },
      { variable: "menu-item", step: "md", name: "Menu item", uses: "items in all of those" },
      { variable: "command", step: "md", name: "Command", uses: "the command frame and command dialog (its search field is an input group)" },
      { variable: "command-item", step: "sm", name: "Command item", uses: "items in the command list and command dialog" },
      { variable: "tooltip", step: "sm", name: "Tooltip", uses: "tooltip, chart tooltip" },
      { variable: "alert", step: "md", name: "Alert", uses: "alert" },
      { variable: "item", step: "md", name: "Item", uses: "item" },
      { variable: "table", step: "none", name: "Table frame", uses: "the frame around a table with its toolbar and footer (data tables, IAM)" },
      { variable: "code-block", step: "lg", name: "Code block", uses: "code blocks, their file and language tabs, the install command row (the docs' code sheet, DevOps)" },
      { variable: "accordion", step: "lg", name: "Accordion", uses: "the accordion trigger's focus outline" },
      { variable: "empty", step: "xl", name: "Empty", uses: "the dashed frame of an empty state" },
      { variable: "toast", step: "lg", name: "Toast", uses: "ui/toast, sonner" },
      { variable: "skeleton", step: "md", name: "Skeleton", uses: "skeleton" },
      { variable: "calendar-day", step: "md", name: "Calendar day", uses: "days and ranges in the calendar" },
    ],
  },
  {
    group: "Sidebar",
    items: [
      { variable: "sidebar", step: "lg", name: "Floating sidebar", uses: "the frame of a floating sidebar" },
      { variable: "sidebar-inset", step: "lg", name: "Inset page", uses: "the page panel beside an inset sidebar" },
      { variable: "sidebar-item", step: "md", name: "Sidebar item", uses: "menu buttons, sub-items, group labels, actions, badges and skeletons" },
    ],
  },
]

export const allParts = parts.flatMap((g) => g.items)
