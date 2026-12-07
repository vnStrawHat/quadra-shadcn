import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Status = "live" | "deploying" | "queued" | "failed" | "paused"

const statuses: Record<Status, { label: string; dot: string; text: string }> = {
  live: { label: "Live", dot: "bg-emerald-400", text: "text-emerald-600 dark:text-emerald-400" },
  deploying: { label: "Deploying", dot: "bg-amber-400", text: "text-amber-600 dark:text-amber-400" },
  queued: { label: "Queued", dot: "bg-sky-400", text: "text-sky-600 dark:text-sky-400" },
  failed: { label: "Failed", dot: "bg-orange-500", text: "text-orange-600 dark:text-orange-500" },
  paused: { label: "Paused", dot: "bg-muted-foreground", text: "text-muted-foreground" },
}

const deployments: Array<{ name: string; branch: string; when: string; status: Status }> = [
  { name: "marketing-site", branch: "main", when: "2m ago", status: "live" },
  { name: "dashboard", branch: "feat/billing", when: "now", status: "deploying" },
  { name: "mobile-api", branch: "main", when: "5m ago", status: "queued" },
  { name: "docs", branch: "fix/search", when: "12m ago", status: "failed" },
]

// A status badge whose dot pings.
function StatusBadge({ status }: { status: Status }) {
  const s = statuses[status]
  return (
    <Badge variant="outline" className={cn("gap-1.5", s.text)}>
      <span className="relative flex size-2">
        <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", s.dot)} />
        <span className={cn("relative inline-flex size-2 rounded-full", s.dot)} />
      </span>
      {s.label}
    </Badge>
  )
}

const LiveStatusDotsDemo = () => (
  <div className="flex w-full max-w-md flex-col gap-4">
    <div className="flex flex-wrap gap-2">
      {(Object.keys(statuses) as Array<Status>).map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
    <ul className="divide-y rounded-lg border">
      {deployments.map((d) => (
        <li key={d.name} className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{d.name}</p>
            <p className="truncate font-mono text-xs text-muted-foreground">{d.branch}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-xs text-muted-foreground">{d.when}</span>
            <StatusBadge status={d.status} />
          </div>
        </li>
      ))}
    </ul>
  </div>
)

export default LiveStatusDotsDemo
