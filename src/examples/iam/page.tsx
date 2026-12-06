import type { UserStatus } from "@/examples/iam/data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Title row every IAM page starts with; actions go on the right.
export function PageHeader({
  title,
  description,
  children,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  )
}

const statusStyles: Record<UserStatus, string> = {
  active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  invited: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  suspended: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
}

export function StatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge variant="secondary" className={cn("capitalize", statusStyles[status])}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  )
}
