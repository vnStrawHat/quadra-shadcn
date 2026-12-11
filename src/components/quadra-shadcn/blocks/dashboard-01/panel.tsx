// The parts of a page in the dashboard frame: a padded title, then one card that runs
// edge to edge and is split into cells, with 1px gaps over the border colour drawing the
// lines between them. Opaque, so a nested grid's lines are no darker than the card's own.
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// ---- The panel ---------------------------------------------------------------

// The class names the parts below are made of. Pass them yourself where a part does not
// fit: `panel` (with `joined`) to a Card, `joined` to each grid inside it, `cell` to each
// grid child, `head` to a cell's CardHeader and `foot` to its CardFooter. Cells sit on the
// theme's --panel (the sidebar colour in an app whose theme has none); their headers sit
// on the card colour, the reverse of a plain card.
export const panel = "flex-1 gap-0 rounded-none border-t bg-(--panel,var(--sidebar)) py-0 ring-0"
export const joined = "gap-px bg-border"
export const cell = "flex min-w-0 flex-col gap-(--card-spacing) bg-(--panel,var(--sidebar)) pb-(--card-spacing) has-data-[slot=card-footer]:pb-0"
// A header is one 32px line, its title at text-sm, ruled off from its content; a footer,
// where there is one, as tall.
export const head = "h-8 content-center items-center border-b bg-card py-0 *:data-[slot=card-title]:text-sm [.border-b]:pb-0"
export const foot = "mt-auto h-8 py-0"

// Padded, above the page's edge-to-edge content. The description is one line of facts;
// the children are the page's own actions, at the right. A list's action is not here:
// it is the last item of the list's toolbar.
export function PageTitle({ title, description, children }: { title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3 p-4">
      <div className="flex min-w-0 flex-1 basis-80 flex-col gap-1">
        <h1 className="text-2xl font-medium">{title}</h1>
        {description && <div className="text-sm text-muted-foreground">{description}</div>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

// The body of a page: one card, edge to edge, whose rows are `Cells`. Give the last row
// `grow` so the panel fills the page. `fill`, in a `Fill` page: the panel, a row and a
// cell marked so are bounded by the window, and a list with `fill` in that cell scrolls
// its rows there.
// An Alert directly in it is a row of it: square, unbordered, on the page's edge.
export function Panel({ fill, className, children }: { fill?: boolean; className?: string; children: ReactNode }) {
  return (
    <Card
      className={cn(
        panel,
        joined,
        "[&>[data-slot=alert]]:rounded-none [&>[data-slot=alert]]:border-0 [&>[data-slot=alert]]:px-4",
        fill && "min-h-0",
        className,
      )}
    >
      {children}
    </Card>
  )
}

const columns = { 1: "", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }

// A row of cells. `grow`: the last row, taking the height that is left. A cell spans
// columns with its own className (`lg:col-span-2`).
export function Cells({
  cols = 1,
  grow,
  fill,
  className,
  children,
}: {
  cols?: 1 | 2 | 3 | 4
  grow?: boolean
  // Bounded by the window, for the cell that holds a filled list: implies `grow`.
  fill?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("grid", columns[cols], joined, (grow || fill) && "flex-1", fill && "min-h-0 lg:grid-rows-[minmax(0,1fr)]", className)}>
      {children}
    </div>
  )
}

// One cell: an optional 32px head (its title, a muted note on the same line, one action
// at the right), then its content, padded. `flush` is for a table, a list or `Facts`
// that runs to the cell's edges.
export function Cell({
  title,
  note,
  action,
  flush,
  span,
  fill,
  className,
  body,
  children,
}: {
  title?: ReactNode
  note?: ReactNode
  action?: ReactNode
  flush?: boolean
  // The columns of its row it takes, from lg up: the wide cell beside a narrow one.
  span?: 2 | 3
  // Bounded, in a `Cells fill`: its content scrolls inside it.
  fill?: boolean
  // On the cell itself, e.g. `lg:col-span-2`.
  className?: string
  // On the content under the head.
  body?: string
  children?: ReactNode
}) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col bg-(--panel,var(--sidebar))",
        span === 2 && "lg:col-span-2",
        span === 3 && "lg:col-span-3",
        fill && "min-h-0",
        className,
      )}
    >
      {title && (
        <CardHeader className={cn(head, "shrink-0 px-4")}>
          <CardTitle className="truncate">
            {title} {note && <span className="font-normal text-muted-foreground">{note}</span>}
          </CardTitle>
          {action && <CardAction className="row-span-1 self-center">{action}</CardAction>}
        </CardHeader>
      )}
      <div className={cn("flex min-w-0 flex-1 flex-col", fill && "min-h-0", !flush && "gap-4 p-4", body)}>{children}</div>
    </section>
  )
}

// A statistic is a number: its label, the figure, and one line of context below.
export function Stat({ label, value, children }: { label: ReactNode; value: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 bg-(--panel,var(--sidebar)) p-4">
      <h2 className="text-sm text-muted-foreground">{label}</h2>
      {/* A ratio as the figure is the figure's size and face */}
      <p className="text-2xl font-medium tabular-nums *:data-[slot=ratio]:font-sans *:data-[slot=ratio]:text-2xl">{value}</p>
      {children && <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">{children}</div>}
    </div>
  )
}

// One-line rows in a `flush` cell: a ranked list, the latest events. Their columns line
// up down the list: what the row is (`lead`, in mono, after a dot when it has a `tone`),
// the rest of the line (text, cut when long, or bars, which share it), and a figure at
// the right (`trail`).
export function Rows({ children }: { children: ReactNode }) {
  return <ul className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 px-4 py-2">{children}</ul>
}

export function Row({ tone, lead, trail, children }: { tone?: Tone; lead: ReactNode; trail?: ReactNode; children?: ReactNode }) {
  return (
    <li className="col-span-full grid h-8 grid-cols-subgrid items-center">
      <span className="flex items-center gap-2 font-mono text-xs whitespace-nowrap">
        {tone && <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", toneDot[tone])} />}
        {lead}
      </span>
      <span className="flex min-w-0 items-center gap-4 text-muted-foreground *:min-w-0 *:flex-1">
        {typeof children === "string" ? <span className="truncate">{children}</span> : children}
      </span>
      <span className="text-right font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">{trail}</span>
    </li>
  )
}

// The bar of a ranked row: as long as `total` is of the list's `most`, the part of it
// that is at fault (`bad`) in red.
export function ShareBar({ total, most, bad = 0 }: { total: number; most: number; bad?: number }) {
  return (
    <span className="block h-1.5">
      <span className="flex h-full overflow-hidden rounded-full bg-muted" style={{ width: `${(total / most) * 100}%` }}>
        <span className="bg-muted-foreground/60" style={{ flexGrow: total - bad }} />
        <span className="bg-destructive" style={{ flexGrow: bad }} />
      </span>
    </span>
  )
}

// Label and value pairs, one 32px row each, flush in a cell.
export function Facts({ rows }: { rows: Array<[label: ReactNode, value: ReactNode]> }) {
  return (
    <dl className="divide-y">
      {rows.map(([label, value], i) => (
        <div key={i} className="flex min-h-8 items-center justify-between gap-4 px-4 py-1">
          <dt className="shrink-0 text-muted-foreground">{label}</dt>
          <dd className="min-w-0 text-right break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

// "Nothing here" inside a cell or under a list's head: one sentence, no closing period.
export function Blank({ children }: { children: ReactNode }) {
  return <p className="px-4 py-8 text-center text-sm text-muted-foreground">{children}</p>
}

// ---- Tabs and pages as tall as the window ------------------------------------

// On the TabsList (variant="line") of a tabbed page or sheet: ruled above and below,
// starting at the page's 16px edge.
export const pageTabs = "w-full shrink-0 justify-start border-y px-4 *:flex-none *:px-2"
// On a TabsContent under `pageTabs`: its content (a Panel or a list) fills the page.
export const tabBody = "flex min-h-0 flex-col"

// The start of a tab's content: the tab's title and one line about it, on the page's
// edge and ruled below. `PageTabs` and `SheetTabs` put it there from a tab's `note`.
export function TabHead({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div data-slot="tab-head" className="shrink-0 border-b px-4 py-3">
      {title && <h2 className="text-base font-medium">{title}</h2>}
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  )
}

export type SectionTab = {
  value: string
  label: ReactNode
  // One line that says what the tab holds: the tab's head, under its label. A tab that
  // is a list with its own toolbar has none.
  note?: ReactNode
  // The tab's one body: a `Panel` of cells, a plain `Table`, or a list. Never loose
  // padded content.
  content: ReactNode
}

// The tabs of a page, under its PageTitle: the strip, then each tab: its head (the
// label and `note`), and under it the tab's body, which fills the page. The strip, the
// head and the rule over the body are sized and ruled here: give the tabs, nothing
// else. `value` and `onValueChange` hold the open tab outside, for a URL. In a sheet
// use `SheetTabs` (sheets.tsx), which is this with `inSheet`.
export function PageTabs({
  tabs,
  label,
  value,
  onValueChange,
  inSheet,
}: {
  tabs: Array<SectionTab>
  // What the tabs are sections of ("Service sections"), for a screen reader.
  label: string
  value?: string
  onValueChange?: (value: string) => void
  inSheet?: boolean
}) {
  return (
    <Tabs
      {...(value === undefined ? { defaultValue: tabs[0]?.value } : { value })}
      onValueChange={(next) => onValueChange?.(String(next))}
      className={cn(
        // What starts a tab or follows its head is ruled above already, by the strip or the head
        "flex-1 gap-0 [&_[data-slot=tab-head]+*]:border-t-0 [&_[data-slot=tabs-content]>:first-child]:border-t-0",
        // In a sheet the head is on the ground of the cells under it, and the sheet scrolls
        inSheet ? "[&_[data-slot=tab-head]]:bg-(--panel,var(--sidebar))" : "min-h-0",
      )}
    >
      {/* A sheet's head already rules the strip above */}
      <TabsList variant="line" className={cn(pageTabs, inSheet && "border-t-0")} aria-label={label}>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className={tabBody}>
          {tab.note && <TabHead title={tab.label}>{tab.note}</TabHead>}
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

// A page as tall as the window, from lg up: its title, bars and pager stay put and the
// rows of the list in it (`fill`) scroll. 3rem is the frame's header. An alert directly
// in it gets the page's padding.
export function Fill({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col lg:h-[calc(100svh-3rem)] lg:flex-none [&>[data-slot=alert]]:mx-4 [&>[data-slot=alert]]:mb-4 [&>[data-slot=alert]]:w-auto">
      {children}
    </div>
  )
}

// The entry picked in a list, beside it (under it below lg): a 40px head level with the
// list's toolbar, then its content, which scrolls. Put it after a list with `fill`
// in a `<div className={split}>`; `title` names what is shown, `note` which one.
export const split = "flex min-h-0 flex-1 flex-col lg:flex-row [&>[data-slot=table-frame]]:min-w-0 [&>[data-slot=table-frame]]:flex-1"

export function Pane({ title, note, children }: { title: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <aside className="flex min-h-0 shrink-0 flex-col border-t bg-(--panel,var(--sidebar)) lg:w-80 lg:border-l xl:w-96 2xl:w-md">
      <h2 className="flex h-10 shrink-0 items-center gap-2 border-b bg-muted/30 px-4 text-sm font-medium">
        {title} {note && <span className="font-mono text-xs font-normal text-muted-foreground">{note}</span>}
      </h2>
      {/* Facts are ruled off from what follows; a snippet keeps the pane's margin */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto [&>dl]:border-b [&>pre]:m-4">{children}</div>
    </aside>
  )
}

// ---- Status and figures ------------------------------------------------------

// One map of colours for statuses, row actions and anything else that takes a tone. A
// tone is never the only signal: a badge keeps its dot and its label.
export type Tone = "ok" | "warn" | "bad" | "severe" | "info" | "idle"

// The dot of a status. The state colours are the theme's (--success, --warning, their
// inks, --severe); without the theme they fall back to Tailwind's palette.
export const toneDot: Record<Tone, string> = {
  ok: "bg-(--success,var(--color-emerald-500))",
  warn: "bg-(--warning,var(--color-amber-500))",
  bad: "bg-destructive",
  severe: "bg-white",
  info: "bg-(--primary-ink,var(--primary))",
  idle: "bg-muted-foreground/50",
}

// Ground and text of a badge in a tone; `severe` is filled, `idle` has none.
export const toneTint: Record<Tone, string> = {
  ok: "bg-(--success,var(--color-emerald-500))/10 text-(--success-ink,var(--color-emerald-700)) dark:bg-(--success,var(--color-emerald-500))/15 dark:text-(--success-ink,var(--color-emerald-400))",
  warn: "bg-(--warning,var(--color-amber-500))/10 text-(--warning-ink,var(--color-amber-800)) dark:bg-(--warning,var(--color-amber-500))/15 dark:text-(--warning-ink,var(--color-amber-400))",
  bad: "bg-destructive/10 text-(--destructive-ink,var(--color-red-700)) dark:bg-destructive/20 dark:text-(--destructive-ink,var(--destructive))",
  severe: "bg-(--severe,var(--color-red-700)) text-white",
  info: "bg-(--primary-ink,var(--primary))/10 text-(--primary-ink,var(--primary)) dark:bg-(--primary-ink,var(--primary))/20",
  idle: "",
}

// A status: a dot and a label on the tint of its tone. Green is healthy, amber a
// warning, red a fault, the primary's ink in progress, grey idle; `severe` is filled red.
export function StatusBadge({ tone, className, children }: { tone: Tone; className?: string; children: ReactNode }) {
  return (
    <Badge variant="outline" className={cn("whitespace-nowrap", tone !== "idle" && "border-transparent", toneTint[tone], className)}>
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", toneDot[tone])} />
      {children}
    </Badge>
  )
}

// A bar on a Progress stays neutral until it means something: amber from 75%, red
// from 90%. Pass it as the Progress className.
export function barTone(value: number) {
  return value >= 90
    ? "[&_[data-slot=progress-indicator]]:bg-destructive"
    : value >= 75
      ? "[&_[data-slot=progress-indicator]]:bg-(--warning,var(--color-amber-500))"
      : "[&_[data-slot=progress-indicator]]:bg-muted-foreground/60"
}

// A percentage as a thin bar with its number.
export function UsageBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex min-w-28 items-center gap-2", className)}>
      <Progress value={value} aria-label={`${value}%`} className={cn("flex-1 [&_[data-slot=progress-track]]:h-1.5", barTone(value))} />
      <span className="w-9 text-right font-mono text-xs tabular-nums text-muted-foreground">{value}%</span>
    </div>
  )
}

// Ready over desired. The count is red while it is short; pass `short` where fewer
// than all is no fault (a completed job's 0/1).
export function Ratio({ ready, of, short = ready < of, className }: { ready: number; of: number; short?: boolean; className?: string }) {
  return (
    <span data-slot="ratio" className={cn("font-mono text-xs whitespace-nowrap tabular-nums", className)}>
      <span className={cn(short && "text-destructive")}>{ready}</span>
      <span className="text-muted-foreground">/{of}</span>
    </span>
  )
}

// ---- Text --------------------------------------------------------------------

// A figure in a table cell (a name, a version, a count, a size, a date): mono, so
// columns of them line up.
export const figure = "font-mono text-xs whitespace-nowrap tabular-nums"

// What can be clicked in text is one colour, the primary's ink. The link or button that
// names a row: no rule until hovered.
export const rowLink = "font-medium text-(--primary-ink,var(--primary)) no-underline underline-offset-3 hover:underline"

// Any other link in text or in a table, on an <a> or a button: the ink on a hairline
// that fills in on hover.
export const textLink = "text-(--primary-ink,var(--primary)) underline decoration-current/35 underline-offset-3 transition-[text-decoration-color] hover:decoration-current"

// Long text in a table cell: one line, cut, with the whole of it in `title`:
// `<span className={clip} title={text}>{text}</span>`.
export const clip = "block max-w-80 truncate"

// A value too long for one line (a command, a path, a URL), where `figure` would not wrap.
export const figureWrap = "font-mono text-xs break-all"

// On the ChartContainer of the one chart in a cell: as wide as the cell, a fixed height.
export const chart = "aspect-auto h-72 w-full"

// A log, a command or a config to read or copy, on a <pre>.
export const snippet = "overflow-x-auto rounded-lg border bg-background p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap"

// On the row that is picked for a pane beside the list (the list's `selected`).
export const selectedRow = "bg-(--primary-ink,var(--primary))/10 hover:bg-(--primary-ink,var(--primary))/10"
