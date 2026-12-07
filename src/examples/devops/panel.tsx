import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

// The edge-to-edge pages (Overview, a service): one card split into cells, 1px gaps
// over the border colour drawing the lines between them. Opaque, so nested grids'
// lines are no darker than the card's own.
export const panel = "flex-1 gap-0 rounded-none border-t bg-sidebar py-0 ring-0"
export const joined = "gap-px bg-border"
export const cell = "flex min-w-0 flex-col gap-(--card-spacing) bg-sidebar pb-(--card-spacing) has-data-[slot=card-footer]:pb-0"
// The cells sit on the sidebar colour and their headers on the card colour, the
// reverse of a plain card. A header is one 32px line, its title at text-sm, ruled off
// from its content; a footer, where there is one, as tall.
export const head = "h-8 content-center items-center border-b bg-card py-0 *:data-[slot=card-title]:text-sm [.border-b]:pb-0"
export const foot = "mt-auto h-8 py-0"

// Card 03's statistic: the label with its icon in a ring, the value, a line below.
export function Stat({ label, value, icon: Icon, children }: { label: string; value: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 bg-sidebar p-4">
      <div className="flex items-start justify-between">
        <h2 className="text-sm font-medium">{label}</h2>
        <div className="rounded-full p-3 text-primary outline outline-border">
          <Icon className="size-4" />
        </div>
      </div>
      <p className="text-xl font-semibold tabular-nums">{value}</p>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}
