// A destructive step asks first. The title is the question, the description what is
// lost, the action named after what it does; deleting what others depend on asks for
// the record's name. What is undone with one click does not ask.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { Trash2 } from "lucide-react"

import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { services as seed, statusTone } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Fill, PageTitle, StatusBadge, figure } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable, RowAction } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { ConfirmDialog } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"
import { cn } from "@/lib/utils"

export default function Page() {
  const [services, setServices] = useState(seed)
  // Open on the first paint, so the preview shows the dialog
  const [deleting, setDeleting] = useState<Service | undefined>(seed.find((s) => s.name === "billing"))

  const columns = useMemo<Array<ColumnDef<Service>>>(() => [
    { accessorKey: "name", header: "Service", enableHiding: false, meta: { className: cn(figure, "font-medium") } },
    { accessorKey: "team", header: "Team", meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge> },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
  ], [])

  return (
    <Frame active="Services" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Services" description={`${services.length} in view`} />
        <ResourceTable
          fill
          data={services}
          columns={columns}
          rowId={(s) => s.name}
          searchText={(s) => `${s.name} ${s.team}`}
          placeholder="Filter services"
          noun="service"
          actions={(s) => (
            <RowAction label="Delete" tone="danger" onClick={() => setDeleting(s)}>
              <Trash2 aria-hidden="true" />
            </RowAction>
          )}
        />
      </Fill>
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(next) => !next && setDeleting(undefined)}
        title={`Delete ${deleting?.name ?? ""}?`}
        description="Its replicas stop and its routes are removed. This cannot be undone."
        action="Delete service"
        // Others depend on a service: the name is typed before the button works
        typeToConfirm={deleting?.name}
        onConfirm={() => setServices(services.filter((s) => s.name !== deleting!.name))}
      />
    </Frame>
  )
}
