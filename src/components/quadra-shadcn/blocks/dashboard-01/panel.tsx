// The parts of a page in the dashboard frame: a padded title, then one card that runs
// edge to edge and is split into cells, with 1px gaps over the border colour drawing the
// lines between them. Opaque, so a nested grid's lines are no darker than the card's own.
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

// ---- The panel ---------------------------------------------------------------

// Pass these as className: `panel` (with `joined`) to the Card, `joined` to each grid
// inside it, `cell` to each grid child, `head` to a cell's CardHeader and `foot` to its
// CardFooter. Cells sit on the theme's --panel (the sidebar colour in an app whose theme
// has none); their headers sit on the card colour, the reverse of a plain card.
export const panel = "flex-1 gap-0 rounded-none border-t bg-(--panel,var(--sidebar)) py-0 ring-0"
export const joined = "gap-px bg-border"
export const cell = "flex min-w-0 flex-col gap-(--card-spacing) bg-(--panel,var(--sidebar)) pb-(--card-spacing) has-data-[slot=card-footer]:pb-0"
// A header is one 32px line, its title at text-sm, ruled off from its content; a footer,
// where there is one, as tall.
export const head = "h-8 content-center items-center border-b bg-card py-0 *:data-[slot=card-title]:text-sm [.border-b]:pb-0"
export const foot = "mt-auto h-8 py-0"

// Padded, above the page's edge-to-edge content. The description is a line of facts.
export function PageTitle({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 p-4">
      <div>
        <h1 className="text-2xl font-medium">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}

// A statistic is a number: its label, the figure, and one line of context below.
export function Stat({ label, value, children }: { label: string; value: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 bg-(--panel,var(--sidebar)) p-4">
      <h2 className="text-sm text-muted-foreground">{label}</h2>
      <p className="text-2xl font-medium tabular-nums">{value}</p>
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">{children}</div>
    </div>
  )
}

// ---- Status and figures ------------------------------------------------------

// A dot is coloured only when the state is not the healthy one: ok is as quiet as idle.
export type Tone = "ok" | "warn" | "bad" | "info" | "idle"
export const toneDot: Record<Tone, string> = {
  ok: "bg-muted-foreground/50",
  warn: "bg-amber-500",
  bad: "bg-destructive",
  info: "bg-sky-500",
  idle: "bg-muted-foreground/50",
}

export function StatusBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <Badge variant="outline" className="whitespace-nowrap">
      <span className={cn("size-1.5 rounded-full", toneDot[tone])} />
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
      ? "[&_[data-slot=progress-indicator]]:bg-amber-500"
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
    <span className={cn("font-mono whitespace-nowrap tabular-nums", className)}>
      <span className={cn(short && "text-destructive")}>{ready}</span>
      <span className="text-muted-foreground">/{of}</span>
    </span>
  )
}

// A figure in a table cell: mono, so columns of them line up.
export const figure = "font-mono text-xs whitespace-nowrap tabular-nums"
