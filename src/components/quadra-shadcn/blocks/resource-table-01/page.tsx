// A page whose content is one list: as tall as the window, its toolbar, header and foot
// in place while the rows scroll. The search, a filter, then "Columns" and the list's
// one action at the right; a row's actions as icon buttons at its end.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { Pencil, Plus, RotateCw, Trash2 } from "lucide-react"

import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { services, statusTone } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Fill, PageTitle, Ratio, StatusBadge, UsageBar, figure, rowLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable, RowAction } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const statuses = [{ value: "all", label: "All statuses" }, ...Object.keys(statusTone).map((s) => ({ value: s, label: s }))]

export default function Page() {
  const [status, setStatus] = useState("all")
  const rows = status === "all" ? services : services.filter((s) => s.status === status)

  // Memoised: a cell is a component, and a new one each render would mount it again
  const columns = useMemo<Array<ColumnDef<Service>>>(() => [
    {
      accessorKey: "name",
      header: "Service",
      enableHiding: false,
      // The cell that names the row opens the record
      cell: ({ row }) => (
        <button type="button" className={cn(figure, rowLink)}>
          {row.original.name}
        </button>
      ),
    },
    { accessorKey: "team", header: "Team", meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge> },
    {
      id: "ready",
      header: "Ready",
      // Sorted by the raw value, not by the text shown
      accessorFn: (s) => s.ready / s.replicas,
      cell: ({ row }) => <Ratio ready={row.original.ready} of={row.original.replicas} />,
    },
    { accessorKey: "cpu", header: "CPU", cell: ({ row }) => <UsageBar value={row.original.cpu} /> },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
    { accessorKey: "deployed", header: "Deployed", enableSorting: false, meta: { className: cn(figure, "text-muted-foreground") } },
  ], [])

  return (
    <Frame active="Services" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Services" description={`${rows.length} in view · ${rows.filter((s) => s.status !== "Healthy").length} not healthy · busiest first`} />
        <ResourceTable
          fill
          data={rows}
          columns={columns}
          rowId={(s) => s.name}
          searchText={(s) => `${s.name} ${s.team} ${s.status}`}
          placeholder="Filter services"
          noun="service"
          initialSort={[{ id: "cpu", desc: true }]}
          filters={
            <Select items={statuses} value={status} onValueChange={(v) => setStatus(v ?? "all")}>
              <SelectTrigger size="sm" aria-label="Status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {statuses.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          }
          action={
            <Button size="sm">
              <Plus aria-hidden="true" />
              Create service
            </Button>
          }
          // Neutral first, what starts something next, what removes last
          actions={() => (
            <>
              <RowAction label="Edit">
                <Pencil aria-hidden="true" />
              </RowAction>
              <RowAction label="Restart" tone="run">
                <RotateCw aria-hidden="true" />
              </RowAction>
              <RowAction label="Delete" tone="danger">
                <Trash2 aria-hidden="true" />
              </RowAction>
            </>
          )}
        />
      </Fill>
    </Frame>
  )
}
