import { useMemo, useState } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"

import type { KEvent } from "@/examples/k8s/data"
import { events, formatAge } from "@/examples/k8s/data"
import { PageTitle, ResourceTable, SortHeader, StatusBadge, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/k8s/events")({
  validateSearch: validateOpen,
  component: EventsPage,
})

// The page that shows an event's object, for the kinds that have one.
const pageOf = {
  Pod: "/examples/k8s/pods",
  Deployment: "/examples/k8s/deployments",
  HorizontalPodAutoscaler: "/examples/k8s/deployments",
  Node: "/examples/k8s/nodes",
  Service: "/examples/k8s/services",
} as const

const columns: Array<ColumnDef<KEvent>> = [
  {
    accessorKey: "type",
    header: ({ column }) => <SortHeader column={column}>Type</SortHeader>,
    cell: ({ row }) => <StatusBadge tone={row.original.type === "Warning" ? "warn" : "idle"}>{row.original.type}</StatusBadge>,
  },
  { accessorKey: "reason", header: ({ column }) => <SortHeader column={column}>Reason</SortHeader>, cell: ({ getValue }) => <span className="font-medium">{getValue<string>()}</span> },
  {
    id: "object",
    accessorFn: (e) => `${e.kind}/${e.object}`,
    header: "Object",
    cell: ({ row }) => (
      <span className="block max-w-64 truncate font-mono text-xs">
        {row.original.kind.toLowerCase()}/{row.original.object}
      </span>
    ),
  },
  {
    accessorKey: "namespace",
    header: ({ column }) => <SortHeader column={column}>Namespace</SortHeader>,
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "message",
    header: "Message",
    cell: ({ getValue }) => (
      <span className="block max-w-xl truncate text-xs text-muted-foreground" title={getValue<string>()}>
        {getValue<string>()}
      </span>
    ),
  },
  { accessorKey: "count", header: ({ column }) => <SortHeader column={column}>Count</SortHeader>, cell: ({ getValue }) => <span className="font-mono text-xs tabular-nums">{getValue<number>()}</span> },
  {
    accessorKey: "lastSeen",
    header: ({ column }) => <SortHeader column={column}>Last seen</SortHeader>,
    cell: ({ getValue }) => <span className="whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">{formatAge(getValue<number>())} ago</span>,
  },
]

function EventsPage() {
  const { namespace } = useNamespace()
  const navigate = useNavigate()
  const [type, setType] = useState("all")
  const data = useMemo(
    () => events.filter((e) => (e.namespace === "—" || inNamespace(namespace, e)) && (type === "all" || e.type === type)),
    [namespace, type],
  )
  const warnings = events.filter((e) => e.type === "Warning").length

  return (
    <>
      <PageTitle title="Events" description={`${data.length} in the last day · ${data.filter((e) => e.type === "Warning").length} warnings · a row opens its object`} />
      <ResourceTable
        data={data}
        columns={columns}
        rowId={(e) => e.id}
        searchText={(e) => `${e.reason} ${e.object} ${e.message} ${e.namespace}`}
        placeholder="Filter events"
        noun="event"
        pageSize={15}
        onOpen={(e) => void navigate({ to: pageOf[e.kind], search: { open: e.object } })}
        filters={
          <ToggleGroup variant="outline" size="sm" spacing={0} value={[type]} onValueChange={(v) => v.length && setType(v[v.length - 1])}>
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="Warning">Warnings {warnings}</ToggleGroupItem>
            <ToggleGroupItem value="Normal">Normal</ToggleGroupItem>
          </ToggleGroup>
        }
      />
    </>
  )
}
