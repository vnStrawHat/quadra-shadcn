// Writes public/llms.txt: what an AI agent in another app needs to find, install and
// use these components, and the layout and style it applies by default. Built with the registry, so it lists what public/r serves.
import { REGISTRY_URL } from "../src/docs/registry-url"

type Item = { name: string; type: string; title?: string; description?: string; categories?: Array<string>; files: Array<{ path: string }> }
type Category = { name: string; title: string }

// The names a ui file exports, default export included.
async function partsOf(path: string) {
  const s = await Bun.file(path).text()
  const names = new Set([...s.matchAll(/^export (?:default )?(?:async )?(?:function|const) (\w+)/gm)].map((m) => m[1]))
  for (const [, list] of s.matchAll(/^export \{([^}]*)\}/gm))
    for (const part of list.split(","))
      if (part.trim() && !part.trim().startsWith("type ")) names.add(part.trim().split(/\s+as\s+/).pop()!)
  for (const [, name] of s.matchAll(/^export default (\w+)\s*$/gm)) names.add(name)
  return [...names].sort()
}

// The layout and style an agent applies unless told otherwise: the dashboard-01 block,
// which the DevOps and Kubernetes examples are built on. Keep it in step with the block.
const LAYOUT = `## Default layout and style

Unless the user asks for another look, every app screen you build with these components
(an admin, a dashboard, a console, a list or a detail page) uses this layout and style.
Do not fall back to padded pages of separate rounded cards. Start from the block that is
this layout in code:

\`\`\`sh
bunx --bun shadcn@latest add @quadra-shadcn/dashboard-01
\`\`\`

It installs to components/quadra-shadcn/blocks/dashboard-01/: \`frame.tsx\` (the sidebar
and the header, as \`<Frame>\` around a page), \`page.tsx\` (two pages in it: an overview
of cells and a table), \`panel.tsx\` (the page parts named below), \`resource-table.tsx\`
(the table) and \`data.ts\` (sample data). Keep the frame, put it in the app's layout
route, give every navigation item the router's link in \`render\`, and build each page
from the parts. Sign-in pages use the auth blocks instead.

### Frame

- \`<SidebarProvider style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" }}>\`
  with \`<Sidebar collapsible="icon">\` in its default variant: 224px wide, a border on
  its right, collapsing to a 48px rail of icons.
- The sidebar, top to bottom: a 48px header (a size-7 logo tile and the product name), a
  separator that runs to the border (\`<SidebarSeparator className="mx-0" />\`), the menu,
  the user's row (its menu opens to the right), a separator, and the SidebarTrigger at
  the right.
- The menu: one page on its own first, then sections that fold (Collapsible) with their
  pages in a SidebarMenuSub. Section rows are h-8 rounded-lg font-medium, page rows h-7,
  \`gap-0.5\` between rows. Rows are text-muted-foreground, \`hover:bg-muted\`, and the
  active page is the primary as ink, \`text-(--primary-ink,var(--primary))\` on the same at
  \`/10\`. A count is mono text-xs text at the row's
  right, red only when it counts faults; no pills. On the rail every page is a size-7
  icon button with a tooltip, the sections set apart by separators.
- The page header: sticky, \`h-12 border-b px-4\`, as tall as the sidebar's header so the
  two lines meet. Left, a breadcrumb (home with the House icon, " / " between); right,
  the page-wide controls at \`size="sm"\`.
- Colours come from the theme, so the frame sets none of its own. Install
  \`@quadra-shadcn/theme\` for them: in light the page and cards are white, the sidebar
  and the cells of a panel \`#f9fafb\`, primary \`#0f66ac\`; in dark the page is \`#0a0a0a\`, the
  sidebar, cards and menus \`#15181b\`, the cells of a panel \`#0f0f10\`, primary \`#2076c9\`. The
  cells read \`--panel\` as \`bg-(--panel,var(--sidebar))\`, so in an app that keeps its own
  theme they take its sidebar colour.
- Primary is a fill under white text (a button, a checked box, the mark). Where it is
  drawn on the page's own ground instead (a link, the active page and its tint, a
  chart's leading line) read \`--primary-ink\`, the same blue in light and a lighter
  \`#74ade8\` in dark, always with primary as the fallback:
  \`text-(--primary-ink,var(--primary))\`, \`var(--primary-ink, var(--primary))\`.

### Pages

- A page runs edge to edge: no padding around its content, no max-width, no gaps between
  cards, no rounded outer corners, no shadows. It is \`<PageTitle>\` (padded p-4: an h1 at
  text-2xl font-medium, one line of facts, actions at the right) and then a panel or a
  table.
- A panel is one \`<Card className={cn(panel, joined)}>\`. Inside it, each row is a grid
  that takes \`joined\` (\`<div className={cn("grid lg:grid-cols-3", joined)}>\`) and each
  grid child takes \`cell\`. The 1px gaps over the border colour are the lines; never add
  borders or margins between cells. A cell's CardHeader takes \`head\`: one 32px line on
  the card colour with a text-sm title, a muted note after it, and a ghost \`size="xs"\`
  link as CardAction. Give the last row \`flex-1\` so the panel fills the page.
- Vary the cells: a row of three or four statistics, then one wide chart beside a narrow
  ranked list, then lists or a table. One chart per page; anything else that shows data
  is a ranked list with thin bars or a table, not a second chart.
- A statistic is \`<Stat label value>\`: the label, a text-2xl figure and one mono text-xs
  line of context ("of allocatable · peak 78% in 24h"). No icon, sparkline or bar in it.
  Outside the frame the same parts stand alone as the card examples: card-03 is the row
  of statistics, card-01 a card with the 32px header and a footer, card-02 a ranked list
  with thin bars.
- A list in a cell is rows of h-8 px-4, flush to the cell's edges (\`gap-0 pb-0\` on the
  cell). A table in a cell has 32px rows (\`[&_td]:h-8 [&_td]:py-0 [&_th]:h-8\`).
- Every table is the data table: \`<Table>\` itself draws a 32px muted header, one-line
  32px rows and ruled columns on the page colour. A table that needs no toolbar, sorting
  or pager bar is the same \`<Table>\` in a \`<TableFrame>\` and differs in nothing else;
  do not restyle its rows, header or rules with class names.
- A list page is \`<ResourceTable>\` straight under the PageTitle: ruled above and below
  only, a 40px bar with the search and \`sm\` filters, a 32px header, one-line 32px rows
  with ruled columns, a 40px pager bar. Sortable headers are \`<SortHeader column>\`. One
  line per row: what would be a second line is its own column. A row opens its detail in
  a right Sheet (\`data-[side=right]:w-full data-[side=right]:sm:max-w-2xl\`) with line Tabs.
- A settings page is the one page that does not run edge to edge: the settings-01 block
  (\`bunx --bun shadcn@latest add @quadra-shadcn/settings-01\`), sections as tabs, or
  settings-02, the same \`<Settings layout="sidebar" />\` with the sections down the left.
  The PageTitle still runs the width of the page and holds the one Save, beside a mono
  "Unsaved changes" or "All changes saved"; it is disabled until a value differs from
  what was last saved. Under it, one section to a page, never every section on one
  long scroll: a row of line Tabs with a search (\`<InputGroup className="h-7">\`,
  placeholder "Search settings") at its right, or a 192px list of ghost Buttons (the
  open one \`secondary\`) under the search. The section sits in a centred column on the
  panel colour (\`bg-(--panel,var(--sidebar))\`): its title first (an h2 at \`text-base
  font-medium\`, one muted line about it, its one action as an outline \`size="sm"\`
  button at the right), then, 16px below, one Card in the panel's style
  (\`<Card className={cn(joined, "@container py-0")}>\`) that holds the section's groups
  of settings. Each group is a \`cell\`: a 32px \`head\` with the group's name, then a
  CardContent with its settings, one to a line, 12px apart and not ruled: the label
  (\`text-sm font-medium\`) over a one-line description (\`text-xs
  text-muted-foreground\`) at the left, the control in a 288px column at the right,
  below the label in a Card under 576px. Size the column from the row, not the screen:
  a row reads well up to 864px, so the column is \`w-[min(100%_-_2rem,54rem)]\` at any
  page width (68rem with the list). Never widen a row past 864px or put two settings on
  a line: the label and its control drift apart. The search lists the matches from
  every section, each under its section's title and its group's head, and shows an
  Empty with "Clear search" when nothing matches; opening a section leaves the search.
  Members, keys and other lists are sections whose group holds a plain \`<Table>\` that
  runs to the card's edges (\`cn(cell, "gap-0 pb-0")\`) with its first and last columns
  inset 16px, in line with the head (\`[&_:is(th,td):first-child]:pl-4\`,
  \`[&_:is(th,td):last-child]:pr-4\`), their action on the section's title line; what
  cannot be undone is the last group of its section and asks for the name.
- An empty page keeps the panel: \`<Card className={cn(panel, "justify-center")}>\` around
  an Empty.

### Style

- Density: controls h-8, and \`sm\` (h-7) in bars, headers and filters; rows 32px; body
  text-sm; padding p-4 and px-4. Spacing on the 4px grid.
- Type: two weights, 400 and 500. Sentence case, no uppercase labels. Resource names,
  versions, ids, counts, ages and every figure in a table are
  \`font-mono text-xs tabular-nums\` (the \`figure\` class string) so columns line up.
- Colour marks only what is not healthy. Surfaces, borders, text and healthy states stay
  neutral; the primary marks the active page, the main action and a chart's leading series.
  - A status is \`<StatusBadge tone>\`: an outline Badge with a 6px dot. \`ok\` and \`idle\`
    are a neutral dot (\`bg-muted-foreground/50\`), \`warn\` amber-500, \`bad\` destructive,
    \`info\` (in progress) sky-500. Never a green dot for healthy.
  - A percentage is \`<UsageBar value>\`: a thin neutral bar, amber from 75%, red from 90%.
  - Ready over desired is \`<Ratio ready of>\`: mono \`2/3\`, the count red while short.
  - Faults in text are \`text-destructive\`, never \`text-red-600\`.
  - A chart's leading series is \`var(--primary-ink, var(--primary))\` (a line with a faint
    fill), the other a
    \`var(--muted-foreground)\` line; thresholds are dashed ReferenceLines in amber-500 and
    destructive; axis labels are mono.
- Copy: a description is facts joined by " · " ("14 in view · 3 not healthy · busiest
  first"), with no trailing period. Placeholders are short ("Filter services"). No
  exclamation marks, no greetings, no emoji.
- Icons are lucide at 16px in their text's colour, one per navigation row; none in card
  titles or statistics.
`

const RULES = `## Rules for code that uses these components

- The primitives are built on Base UI (@base-ui/react), not Radix. There is no \`asChild\`:
  to render a part as another element, pass it in \`render\`, e.g.
  \`<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>\`,
  \`<DropdownMenuTrigger render={<Button size="icon-sm" variant="ghost" />}>…\`,
  \`<SidebarMenuButton render={<a href="/inbox" />}>Inbox</SidebarMenuButton>\`.
- When \`render\` turns a Button into something that is not a <button> (a link, a router
  Link), also pass \`nativeButton={false}\`: \`<Button nativeButton={false} render={<a href="/docs" />}>\`.
- Style states with Base UI's attributes, not Radix's \`data-[state=…]\`: \`data-open\`,
  \`data-closed\`, \`data-checked\`, \`data-highlighted\`, \`data-disabled\`, \`data-popup-open\`,
  \`data-panel-open\`, \`data-active\`. One exception: TableRow highlights a selected row
  from \`data-state="selected"\`, which you set.
- Checkbox: \`checked\` and \`onCheckedChange\`, plus a separate \`indeterminate\` boolean for
  a partly selected group.
- Data tables are \`table\` driven by @tanstack/react-table: data-table-01 brings it,
  with sorting, filter, paging, row selection, column visibility, column reordering
  (@dnd-kit) and row actions.
  TableFrame gives the bordered frame. For a list page in the default layout use
  dashboard-01's ResourceTable.
- Status badges: \`<Badge variant="outline">\` with a 6px dot
  (\`<span className="size-1.5 rounded-full bg-muted-foreground/50" />\`) and the label; Badge
  has no success or warning variant. The dot is neutral for a healthy state, bg-amber-500
  for a warning and bg-destructive for a fault (dashboard-01's StatusBadge).
- DialogContent and SheetContent show a close (X) button unless \`showCloseButton={false}\`;
  DialogFooter adds a Close button with \`showCloseButton\`. For Cancel, use
  \`<DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>\`.
- A side Sheet is \`data-[side=right]:w-3/4\` with \`sm:max-w-sm\`; override with the same
  variant, e.g. \`data-[side=right]:w-full data-[side=right]:sm:max-w-2xl\`. A plain
  \`w-full\` loses.
- Select: give \`<Select items={[{ value, label }]}>\` so \`<SelectValue />\` shows the label,
  not the raw value. \`onValueChange\` may pass null.
- Slider takes its value as an array (\`[50]\`); one number draws two thumbs.
- CommandDialog does not include Command: put \`<Command>\` inside it. Command filters by
  substring on each item's value and \`keywords\`.
- AlertDialogAction is a plain Button and does not close the dialog: control \`open\` yourself.
- PaginationLink renders an \`<a>\` and has no disabled state.
- Autocomplete does not filter or open on focus by itself.
- SidebarMenuSkeleton picks a random width while rendering, which differs between server
  and browser; give it a fixed width under SSR.
- Imports: \`@/components/ui/<name>\`, \`@/hooks/use-mobile\`, and \`cn\` from \`@/lib/utils\`
  (clsx + tailwind-merge), which the app provides. Icons are lucide-react.
- Charts: \`<ChartContainer config={{ cpu: { label: "CPU", color: "var(--primary-ink, var(--primary))" } }}>\`
  around Recharts, with ChartTooltip and ChartTooltipContent. The leading series takes
  \`var(--primary-ink, var(--primary))\` and a second one \`var(--muted-foreground)\`;
  \`var(--chart-1)\` to
  \`var(--chart-5)\` are for a chart that has to tell more series apart.
- Sizes follow shadcn base-nova: controls h-8 (sm h-7), text-sm. Radius tokens: rounded-sm
  4px, md 6px, lg 8px (buttons, fields), xl 10px (cards, dialogs), 2xl 12px, 3xl 14px,
  4xl 16px. Install \`@quadra-shadcn/theme\` for the same colours (light and dark) and radius.
- Images in installed examples load from this repository on GitHub; replace them with
  the app's own.
- Tailwind CSS 4 with the shadcn tokens (bg-background, text-muted-foreground, border,
  bg-card, bg-popover, primary, destructive, chart-1…5, sidebar-*). Dark mode is the \`dark\`
  class on <html>.
`

export async function writeLlms(items: Array<Item>, categories: Array<Category>, blockCategories: Array<Category>) {
  const url = (name: string) => `${REGISTRY_URL}/r/${name}.json`
  const ui = items.filter((i) => i.type === "registry:ui")
  const examples = items.filter((i) => i.type === "registry:component")
  const blocks = items.filter((i) => i.type === "registry:block")
  const lines: Array<string> = [
    "# Quadra shadcn",
    "",
    "> shadcn/ui components and blocks for React 19 and Tailwind CSS 4, on Base UI, with",
    "> lucide icons and Recharts. A shadcn registry served from GitHub: every item installs",
    "> with the shadcn CLI. App screens follow one default layout and style, the",
    "> dashboard-01 block: read \"Default layout and style\" before building a page.",
    "",
    "## Setup in an app",
    "",
    "The app needs shadcn's components.json and `cn` in `@/lib/utils`. Add the registry to",
    "components.json:",
    "",
    "```json",
    `{ "registries": { "@quadra-shadcn": "${REGISTRY_URL}/r/{name}.json" } }`,
    "```",
    "",
    "Then:",
    "",
    "```sh",
    "bunx --bun shadcn@latest add @quadra-shadcn/theme          # the colours (light and dark) and radius of the default layout",
    "bunx --bun shadcn@latest add @quadra-shadcn/button @quadra-shadcn/dialog",
    "bunx --bun shadcn@latest search @quadra-shadcn -q sidebar  # find items",
    "bunx --bun shadcn@latest view @quadra-shadcn/command-01    # read an item's code",
    "bunx --bun shadcn@latest mcp init --client claude          # shadcn's MCP server, which reads components.json",
    "```",
    "",
    `Without the namespace, add by URL: \`bunx --bun shadcn@latest add ${url("button")}\`.`,
    `Every item, with its title and description: ${url("registry")}.`,
    "An example or block brings the ui files it uses with it.",
    "",
    LAYOUT,
    RULES,
    "## Primitives (ui)",
    "",
    "Installed to components/ui/<name>.tsx; the parts are what the file exports.",
    "",
  ]
  for (const i of ui) lines.push(`- ${i.name}: ${i.description} Parts: ${(await partsOf(i.files[0].path)).join(", ") || "default export"}.`)
  lines.push("", "## Hooks", "")
  for (const i of items.filter((x) => x.type === "registry:hook")) lines.push(`- ${i.name}: ${i.description}`)
  lines.push("", "## Blocks", "", "Whole pages or sections, installed to components/quadra-shadcn/blocks/<name>/.", "")
  const blockTitle = new Map(blockCategories.map((c) => [c.name, c.title]))
  for (const b of blocks) lines.push(`- ${b.name} (${blockTitle.get(b.categories![0]) ?? b.categories![0]}): ${b.description}`)
  lines.push(
    "",
    "## Examples",
    "",
    "Ready-made uses of the primitives, named <category>-NN and installed to",
    "components/quadra-shadcn/<category>/. Each line is a category, then its examples.",
    ""
  )
  for (const c of categories) {
    const own = examples.filter((e) => e.categories?.[0] === c.name)
    if (!own.length) continue
    lines.push(`- ${c.title} (${own.length}): ${own.map((e) => `${e.name} ${e.title?.split(" - ").slice(1).join(" - ") ?? ""}`.trim()).join("; ")}`)
  }
  await Bun.write("public/llms.txt", lines.join("\n") + "\n")
}
