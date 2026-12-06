import { useMemo, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Ellipsis, FileText, RotateCw, Terminal, Trash2 } from "lucide-react"
import { toast } from "sonner"

import type { Pod, PodStatus } from "@/examples/k8s/data"
import { eventsFor, formatAge, logsFor, pods, podTone, replicaSetOf, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Fields, PageTitle, ResourceSheet, ResourceTable, SortHeader, StatusBadge, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/k8s/pods")({
  validateSearch: validateOpen,
  component: PodsPage,
})

const phases = ["all", "running", "problem", "done"] as const
type Phase = (typeof phases)[number]
const phaseOf = (s: PodStatus): Phase =>
  s === "Running" ? "running" : s === "Completed" ? "done" : "problem"

const restart = (pod: Pod) =>
  toast.success(`Deleted ${pod.name}`, { toasterId: sonnerId, description: `${pod.owner} will schedule a replacement.` })

function PodActions({ pod, onOpen }: { pod: Pod; onOpen: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-xs" aria-label={`Actions for ${pod.name}`} />}>
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={onOpen}>
          <FileText />
          Describe
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast(`kubectl exec -it ${pod.name} -- sh`, { toasterId: sonnerId, description: "Copied to the clipboard (demo)." })}>
          <Terminal />
          Exec shell
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => restart(pod)}>
          <Trash2 />
          Delete pod
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function PodsPage() {
  const { namespace } = useNamespace()
  const { open } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [phase, setPhase] = useState<Phase>("all")
  const setOpen = (name?: string) => void navigate({ search: { open: name }, replace: true })

  const data = useMemo(
    () => pods.filter((p) => inNamespace(namespace, p) && (phase === "all" || phaseOf(p.status) === phase)),
    [namespace, phase],
  )
  const counts = useMemo(() => {
    const own = pods.filter((p) => inNamespace(namespace, p))
    return Object.fromEntries(phases.map((ph) => [ph, ph === "all" ? own.length : own.filter((p) => phaseOf(p.status) === ph).length]))
  }, [namespace])

  const columns: Array<ColumnDef<Pod>> = [
    {
      accessorKey: "name",
      header: ({ column }) => <SortHeader column={column}>Name</SortHeader>,
      cell: ({ row }) => (
        <div className="flex max-w-80 min-w-56 flex-col">
          <span className="truncate font-mono text-xs font-medium">{row.original.name}</span>
          <span className="text-xs text-muted-foreground">{row.original.namespace}</span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => <SortHeader column={column}>Status</SortHeader>,
      cell: ({ row }) => <StatusBadge tone={podTone[row.original.status]}>{row.original.status}</StatusBadge>,
    },
    { accessorKey: "ready", header: "Ready", cell: ({ getValue }) => <span className="tabular-nums">{getValue<string>()}</span> },
    {
      accessorKey: "restarts",
      header: ({ column }) => <SortHeader column={column}>Restarts</SortHeader>,
      cell: ({ getValue }) => {
        const v = getValue<number>()
        return <span className={cn("tabular-nums", v >= 5 && "font-medium text-red-600 dark:text-red-400")}>{v}</span>
      },
    },
    {
      accessorKey: "cpu",
      header: ({ column }) => <SortHeader column={column}>CPU</SortHeader>,
      cell: ({ getValue }) => <span className="tabular-nums text-muted-foreground">{getValue<number>() ? `${getValue<number>()}m` : "—"}</span>,
    },
    {
      accessorKey: "memory",
      header: ({ column }) => <SortHeader column={column}>Memory</SortHeader>,
      cell: ({ getValue }) => <span className="tabular-nums text-muted-foreground">{getValue<number>() ? `${getValue<number>()}Mi` : "—"}</span>,
    },
    { accessorKey: "node", header: "Node", cell: ({ getValue }) => <span className="font-mono text-xs">{getValue<string>()}</span> },
    {
      accessorKey: "age",
      header: ({ column }) => <SortHeader column={column}>Age</SortHeader>,
      cell: ({ getValue }) => <span className="whitespace-nowrap tabular-nums text-muted-foreground">{formatAge(getValue<number>())}</span>,
    },
    { id: "actions", enableSorting: false, cell: ({ row }) => <PodActions pod={row.original} onOpen={() => setOpen(row.original.name)} /> },
  ]

  const pod = open ? pods.find((p) => p.name === open) : undefined

  return (
    <>
      <PageTitle title="Pods" description="Every pod in view, with its status, restarts and usage. Sort a column, or click a row." />
      <ResourceTable
        data={data}
        columns={columns}
        rowId={(p) => p.name}
        searchText={(p) => `${p.name} ${p.namespace} ${p.node} ${p.owner}`}
        placeholder="Filter by name, node, owner…"
        noun="pod"
        initialSort={[{ id: "restarts", desc: true }]}
        onOpen={(p) => setOpen(p.name)}
        filters={
          <ToggleGroup variant="outline" size="sm" spacing={0} value={[phase]} onValueChange={(v) => v.length && setPhase(v[v.length - 1] as Phase)}>
            <ToggleGroupItem value="all">All {counts.all}</ToggleGroupItem>
            <ToggleGroupItem value="running">Running {counts.running}</ToggleGroupItem>
            <ToggleGroupItem value="problem">Problems {counts.problem}</ToggleGroupItem>
            <ToggleGroupItem value="done">Completed {counts.done}</ToggleGroupItem>
          </ToggleGroup>
        }
      />
      {pod && <PodSheet pod={pod} onClose={() => setOpen(undefined)} />}
    </>
  )
}

function PodSheet({ pod, onClose }: { pod: Pod; onClose: () => void }) {
  const manifest = {
    apiVersion: "v1",
    kind: "Pod",
    metadata: { name: pod.name, namespace: pod.namespace, labels: { app: pod.owner }, ownerReferences: [{ kind: pod.ownerKind === "Deployment" ? "ReplicaSet" : pod.ownerKind, name: pod.ownerKind === "Deployment" ? replicaSetOf(pod.name) : pod.owner }] },
    spec: {
      nodeName: pod.node,
      containers: pod.containers.map((c) => ({ name: c.name, image: c.image, resources: { requests: { cpu: "100m", memory: "128Mi" } } })),
    },
    status: { phase: pod.status === "Running" || pod.status === "CrashLoopBackOff" ? "Running" : pod.status === "Completed" ? "Succeeded" : pod.status === "Error" ? "Failed" : "Pending", podIP: pod.ip },
  }
  return (
    <ResourceSheet
      open
      onOpenChange={(o) => !o && onClose()}
      kind="Pod"
      name={pod.name}
      namespace={pod.namespace}
      status={<StatusBadge tone={podTone[pod.status]}>{pod.status}</StatusBadge>}
      actions={
        <Button variant="outline" size="sm" onClick={() => restart(pod)}>
          <RotateCw />
          Restart
        </Button>
      }
      tabs={[
        {
          value: "overview",
          label: "Overview",
          content: (
            <Fields
              items={[
                ["Owner", pod.ownerKind === "Deployment" ? <Link to="/examples/k8s/deployments" search={{ open: pod.owner }} className="font-mono underline-offset-4 hover:underline">{pod.owner}</Link> : <span className="font-mono">{pod.owner}</span>],
                ["Kind", pod.ownerKind],
                ["Node", pod.node === "—" ? "Not scheduled" : <Link to="/examples/k8s/nodes" search={{ open: pod.node }} className="font-mono underline-offset-4 hover:underline">{pod.node}</Link>],
                ["Pod IP", <span className="font-mono">{pod.ip}</span>],
                ["Ready", pod.ready],
                ["Restarts", pod.restarts],
                ["CPU", pod.cpu ? `${pod.cpu}m` : "—"],
                ["Memory", pod.memory ? `${pod.memory}Mi` : "—"],
                ["Age", formatAge(pod.age)],
                ["QoS class", "Burstable"],
              ]}
            />
          ),
        },
        {
          value: "containers",
          label: `Containers (${pod.containers.length})`,
          content: (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead>Restarts</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pod.containers.map((c) => (
                  <TableRow key={c.name}>
                    <TableCell>
                      <div className="font-mono text-xs font-medium">{c.name}</div>
                      <div className="max-w-72 truncate font-mono text-xs text-muted-foreground">{c.image}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={c.state.startsWith("Running") ? "secondary" : c.state.includes("Completed") ? "outline" : "destructive"}>{c.state}</Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">{c.restarts}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ),
        },
        {
          value: "logs",
          label: "Logs",
          content: (
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-5">
              {logsFor(pod).map((line) => (
                <div key={line} className={cn(/ERROR|FATAL/.test(line) && "text-red-600 dark:text-red-400")}>
                  {line}
                </div>
              ))}
            </pre>
          ),
        },
        { value: "events", label: "Events", content: <EventList events={eventsFor("Pod", pod.name)} /> },
        { value: "yaml", label: "YAML", content: <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${pod.name}.yaml`} /> },
      ]}
    />
  )
}
