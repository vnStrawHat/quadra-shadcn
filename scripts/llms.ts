// Writes public/llms.txt: what an AI agent in another app needs to find, install and
// use these components. Built with the registry, so it lists what public/r serves.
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
- Data tables are \`table\` driven by @tanstack/react-table: the data-table examples
  (data-table-01 … 05) bring it, and data-table-05 has sorting, filter, paging, row
  selection, column visibility and row actions. TableFrame gives the bordered frame.
- Status badges: \`<Badge variant="outline">\` with a coloured dot
  (\`<span className="size-1.5 rounded-full bg-emerald-500" />\`) and the label; Badge has
  no success or warning variant.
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
- Charts: \`<ChartContainer config={{ cpu: { label: "CPU", color: "var(--chart-1)" } }}>\`
  around Recharts, with ChartTooltip and ChartTooltipContent.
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
    "> with the shadcn CLI.",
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
    "bunx --bun shadcn@latest add @quadra-shadcn/theme          # optional: colours and radius",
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
