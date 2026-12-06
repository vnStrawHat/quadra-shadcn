// A compact list of events, for the overview and every resource's Events tab.
import { CircleCheck, TriangleAlert } from "lucide-react"

import type { KEvent } from "@/examples/k8s/data"
import { formatAge } from "@/examples/k8s/data"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export function EventList({ events, showObject = false }: { events: Array<KEvent>; showObject?: boolean }) {
  if (!events.length)
    return (
      <Empty className="border py-8">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CircleCheck />
          </EmptyMedia>
          <EmptyTitle>No events</EmptyTitle>
          <EmptyDescription>Nothing has been reported for this resource in the last hour.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  return (
    <ul className="flex flex-col divide-y">
      {events.map((e) => (
        <li key={e.id} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
          {e.type === "Warning" ? (
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-500" />
          ) : (
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sm font-medium">{e.reason}</span>
              {showObject && (
                <span className="truncate font-mono text-xs text-muted-foreground">
                  {e.kind.toLowerCase()}/{e.object}
                </span>
              )}
              <span className="ml-auto text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                {e.count > 1 && `×${e.count} · `}
                {formatAge(e.lastSeen)} ago
              </span>
            </div>
            <p className="text-sm break-words text-muted-foreground">{e.message}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
