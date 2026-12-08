import type { ReactNode } from "react"

// The edge-to-edge pages of the DevOps and Kubernetes examples: one card split into
// cells, 1px gaps over the border colour drawing the lines between them. Opaque, so
// nested grids' lines are no darker than the card's own.
export const panel = "flex-1 gap-0 rounded-none border-t bg-sidebar py-0 ring-0"
export const joined = "gap-px bg-border"
export const cell = "flex min-w-0 flex-col gap-(--card-spacing) bg-sidebar pb-(--card-spacing) has-data-[slot=card-footer]:pb-0"
// The cells sit on the sidebar colour and their headers on the card colour, the
// reverse of a plain card. A header is one 32px line, its title at text-sm, ruled off
// from its content; a footer, where there is one, as tall.
export const head = "h-8 content-center items-center border-b bg-card py-0 *:data-[slot=card-title]:text-sm [.border-b]:pb-0"
export const foot = "mt-auto h-8 py-0"

// A statistic is a number: its label, the figure, and one line of context below.
export function Stat({ label, value, children }: { label: string; value: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 bg-sidebar p-4">
      <h2 className="text-sm text-muted-foreground">{label}</h2>
      <p className="text-2xl font-medium tabular-nums">{value}</p>
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">{children}</div>
    </div>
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
