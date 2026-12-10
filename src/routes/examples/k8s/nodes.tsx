import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Ban, CircleCheck, Droplets } from "lucide-react"
import { toast } from "sonner"

import type { KNode } from "@/examples/k8s/data"
import { eventsFor, formatAge, nodeTone, nodes, podTone, pods, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Cell, Cells, Facts, Fill, PageTitle, Panel, ResourceSheet, ResourceTable, Sole, StatusBadge, UsageBar, figure, rowLink, textLink, validateOpen } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute("/examples/k8s/nodes")({
  validateSearch: validateOpen,
  component: NodesPage,
})

const podsOn = (node: string) => pods.filter((p) => p.node === node)

const columns: Array<ColumnDef<KNode>> = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ getValue }) => <span className="font-mono text-xs font-medium whitespace-nowrap">{getValue<string>()}</span>,
  },
  {
    accessorKey: "instance",
    header: "Instance",
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "zone",
    header: "Zone",
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge tone={nodeTone[row.original.status]}>{row.original.status}</StatusBadge>,
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
  },
  { accessorKey: "cpu", header: "CPU", cell: ({ getValue }) => <UsageBar value={getValue<number>()} /> },
  { accessorKey: "memory", header: "Memory", cell: ({ getValue }) => <UsageBar value={getValue<number>()} /> },
  {
    id: "pods",
    accessorFn: (n) => podsOn(n.name).length,
    header: "Pods",
    cell: ({ row, getValue }) => (
      <span className="font-mono text-xs tabular-nums">
        {getValue<number>()}
        <span className="text-muted-foreground">/{row.original.podCapacity}</span>
      </span>
    ),
  },
  { accessorKey: "version", header: "Kubelet", cell: ({ getValue }) => <span className={figure}>{getValue<string>()}</span> },
  {
    accessorKey: "age",
    header: "Age",
    cell: ({ getValue }) => <span className="whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">{formatAge(getValue<number>())}</span>,
  },
]

function NodesPage() {
  const { open } = Route.useSearch()
  const navigate = Route.useNavigate()
  const setOpen = (name?: string) => void navigate({ search: { open: name }, replace: true })
  const node = open ? nodes.find((n) => n.name === open) : undefined
  const ready = nodes.filter((n) => n.status === "Ready").length

  return (
    <Fill>
      <PageTitle title="Nodes" description={`${ready} of ${nodes.length} ready · CPU and memory as a share of each node's allocatable`} />
      <ResourceTable
        fill
        data={nodes}
        columns={columns}
        rowId={(n) => n.name}
        searchText={(n) => `${n.name} ${n.zone} ${n.instance} ${n.role}`}
        placeholder="Filter nodes"
        noun="node"
        onOpen={(n) => setOpen(n.name)}
      />
      {node && <NodeSheet node={node} onClose={() => setOpen(undefined)} />}
    </Fill>
  )
}

function NodeSheet({ node: n, onClose }: { node: KNode; onClose: () => void }) {
  const own = podsOn(n.name)
  const conditions = [
    ["Ready", n.status === "NotReady" ? "False" : "True", n.status === "NotReady" ? "Kubelet stopped posting node status" : "kubelet is posting ready status"],
    ["MemoryPressure", n.memory >= 85 ? "True" : "False", n.memory >= 85 ? "kubelet has insufficient memory available" : "kubelet has sufficient memory available"],
    ["DiskPressure", "False", "kubelet has no disk pressure"],
    ["PIDPressure", "False", "kubelet has sufficient PID available"],
  ] as const
  const manifest = {
    apiVersion: "v1",
    kind: "Node",
    metadata: { name: n.name, labels: { "kubernetes.io/role": n.role, "topology.kubernetes.io/zone": n.zone, "node.kubernetes.io/instance-type": n.instance } },
    spec: n.status === "SchedulingDisabled" ? { unschedulable: true } : {},
    status: {
      capacity: { cpu: String(n.cpuCores), memory: `${n.memoryGi}Gi`, pods: String(n.podCapacity) },
      nodeInfo: { kubeletVersion: n.version, kernelVersion: n.kernel, containerRuntimeVersion: n.runtime },
      addresses: [{ type: "InternalIP", address: n.internalIp }],
    },
  }

  return (
    <ResourceSheet
      onClose={onClose}
      kind="Node"
      name={n.name}
      status={<StatusBadge tone={nodeTone[n.status]}>{n.status}</StatusBadge>}
      actions={
        n.status === "SchedulingDisabled" ? (
          <Button size="sm" variant="outline" onClick={() => toast.success(`Uncordoned ${n.name}`, { toasterId: sonnerId })}>
            <CircleCheck />
            Uncordon
          </Button>
        ) : (
          <>
            <Button size="sm" variant="outline" onClick={() => toast(`Cordoned ${n.name}`, { toasterId: sonnerId, description: "No new pods will be scheduled here." })}>
              <Ban />
              Cordon
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.warning(`Draining ${n.name}`, { toasterId: sonnerId, description: `${own.length} pods will be evicted.` })}>
              <Droplets />
              Drain
            </Button>
          </>
        )
      }
      tabs={[
        {
          value: "overview",
          label: "Overview",
          note: "What the node is, what it uses and what it reports",
          content: (
            <Panel>
              <Cells cols={2}>
                <Cell title="CPU" note={`${n.cpuCores} cores`}>
                  <UsageBar value={n.cpu} />
                </Cell>
                <Cell title="Memory" note={`${n.memoryGi} GiB`}>
                  <UsageBar value={n.memory} />
                </Cell>
              </Cells>
              <Cells>
                <Cell title="Details" flush>
                  <Facts
                    rows={[
                      ["Role", n.role],
                      ["Instance type", <span className={figure}>{n.instance}</span>],
                      ["Zone", <span className={figure}>{n.zone}</span>],
                      ["Internal IP", <span className={figure}>{n.internalIp}</span>],
                      ["Kubelet", <span className={figure}>{n.version}</span>],
                      ["Runtime", <span className={figure}>{n.runtime}</span>],
                      ["Kernel", <span className={figure}>{n.kernel}</span>],
                      ["Age", <span className={figure}>{formatAge(n.age)}</span>],
                    ]}
                  />
                </Cell>
              </Cells>
              <Cells grow>
                <Cell title="Conditions" flush>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Condition</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Message</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {conditions.map(([type, status, message]) => {
                        const bad = type === "Ready" ? status === "False" : status === "True"
                        return (
                          <TableRow key={type}>
                            <TableCell className="font-medium">{type}</TableCell>
                            <TableCell>
                              <StatusBadge tone={bad ? "bad" : "ok"}>{status}</StatusBadge>
                            </TableCell>
                            <TableCell className="text-xs whitespace-normal text-muted-foreground">{message}</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </Cell>
              </Cells>
            </Panel>
          ),
        },
        {
          value: "pods",
          label: `Pods (${own.length})`,
          note: "The pods scheduled on this node",
          content: (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pod</TableHead>
                  <TableHead>Namespace</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>CPU</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {own.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell>
                      <Link to="/examples/k8s/pods" search={{ open: p.name }} className={cn(figure, rowLink)}>
                        {p.name}
                      </Link>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{p.namespace}</TableCell>
                    <TableCell>
                      <StatusBadge tone={podTone[p.status]}>{p.status}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs tabular-nums">{p.cpu ? `${p.cpu}m` : "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ),
        },
        {
          value: "events",
          label: "Events",
          note: "What the cluster reported about this node in the last hour",
          content: (
            <Sole>
              <EventList events={eventsFor("Node", n.name)} />
            </Sole>
          ),
        },
        {
          value: "yaml",
          label: "YAML",
          note: "The manifest as the API server holds it",
          content: (
            <Sole>
              <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${n.name}.yaml`} />
            </Sole>
          ),
        },
      ]}
    />
  )
}
