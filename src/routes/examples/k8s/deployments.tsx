import { useMemo, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Minus, Plus, RotateCw } from "lucide-react"
import { toast } from "sonner"

import type { Deployment } from "@/examples/k8s/data"
import { deploymentTone, deployments, eventsFor, formatAge, podTone, pods, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Fields, PageTitle, ResourceSheet, ResourceTable, SortHeader, StatusBadge, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { CodeBlock } from "@/components/ui/code-block"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute("/examples/k8s/deployments")({
  validateSearch: validateOpen,
  component: DeploymentsPage,
})

const statusItems = [
  { value: "all", label: "Any status" },
  { value: "Available", label: "Available" },
  { value: "Progressing", label: "Progressing" },
  { value: "Degraded", label: "Degraded" },
]

function DeploymentsPage() {
  const { namespace } = useNamespace()
  const { open } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [status, setStatus] = useState("all")
  const setOpen = (name?: string) => void navigate({ search: { open: name }, replace: true })

  const data = useMemo(
    () => deployments.filter((d) => inNamespace(namespace, d) && (status === "all" || d.status === status)),
    [namespace, status],
  )

  const columns: Array<ColumnDef<Deployment>> = [
    {
      accessorKey: "name",
      header: ({ column }) => <SortHeader column={column}>Name</SortHeader>,
      cell: ({ row }) => (
        <div className="flex min-w-44 flex-col">
          <span className="font-mono text-xs font-medium">{row.original.name}</span>
          <span className="text-xs text-muted-foreground">{row.original.namespace}</span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => <SortHeader column={column}>Status</SortHeader>,
      cell: ({ row }) => <StatusBadge tone={deploymentTone[row.original.status]}>{row.original.status}</StatusBadge>,
    },
    {
      id: "ready",
      accessorFn: (d) => d.ready / d.replicas,
      header: ({ column }) => <SortHeader column={column}>Ready</SortHeader>,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="w-10 tabular-nums">
            {row.original.ready}/{row.original.replicas}
          </span>
          <Progress value={Math.round((row.original.ready / row.original.replicas) * 100)} aria-label="Ready replicas" className="w-16" />
        </div>
      ),
    },
    { accessorKey: "upToDate", header: "Up to date", cell: ({ getValue }) => <span className="tabular-nums">{getValue<number>()}</span> },
    {
      accessorKey: "image",
      header: "Image",
      cell: ({ getValue }) => <span className="block max-w-64 truncate font-mono text-xs text-muted-foreground">{getValue<string>().split("/").pop()}</span>,
    },
    {
      accessorKey: "age",
      header: ({ column }) => <SortHeader column={column}>Age</SortHeader>,
      cell: ({ getValue }) => <span className="whitespace-nowrap tabular-nums text-muted-foreground">{formatAge(getValue<number>())}</span>,
    },
  ]

  const deployment = open ? deployments.find((d) => d.name === open) : undefined

  return (
    <>
      <PageTitle title="Deployments" description="Desired and ready replicas of every deployment. Scale or restart one from its sheet." />
      <ResourceTable
        data={data}
        columns={columns}
        rowId={(d) => `${d.namespace}/${d.name}`}
        searchText={(d) => `${d.name} ${d.namespace} ${d.image}`}
        placeholder="Filter by name or image…"
        noun="deployment"
        initialSort={[{ id: "ready", desc: false }]}
        onOpen={(d) => setOpen(d.name)}
        filters={
          <Select items={statusItems} value={status} onValueChange={(v) => setStatus(v ?? "all")}>
            <SelectTrigger size="sm" className="w-36" aria-label="Status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {statusItems.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        }
      />
      {deployment && <DeploymentSheet key={deployment.name} deployment={deployment} onClose={() => setOpen(undefined)} />}
    </>
  )
}

function DeploymentSheet({ deployment: d, onClose }: { deployment: Deployment; onClose: () => void }) {
  const [replicas, setReplicas] = useState(d.replicas)
  const own = pods.filter((p) => p.owner === d.name)
  const scale = () =>
    toast.success(`Scaled ${d.name} to ${replicas}`, { toasterId: sonnerId, description: `kubectl scale deployment/${d.name} --replicas=${replicas} (demo)` })
  const manifest = {
    apiVersion: "apps/v1",
    kind: "Deployment",
    metadata: { name: d.name, namespace: d.namespace, labels: d.labels },
    spec: {
      replicas: d.replicas,
      strategy: { type: d.strategy },
      selector: { matchLabels: { app: d.name } },
      template: {
        metadata: { labels: { app: d.name } },
        spec: { containers: [{ name: d.name, image: d.image, resources: { requests: { cpu: `${d.cpuRequest}m`, memory: `${d.memoryRequest}Mi` } } }] },
      },
    },
    status: { replicas: d.replicas, readyReplicas: d.ready, updatedReplicas: d.upToDate },
  }

  return (
    <ResourceSheet
      open
      onOpenChange={(o) => !o && onClose()}
      kind="Deployment"
      name={d.name}
      namespace={d.namespace}
      status={<StatusBadge tone={deploymentTone[d.status]}>{d.status}</StatusBadge>}
      actions={
        <>
          <ButtonGroup aria-label="Replicas">
            <Button variant="outline" size="icon-sm" aria-label="One fewer replica" disabled={replicas === 0} onClick={() => setReplicas(replicas - 1)}>
              <Minus />
            </Button>
            <ButtonGroupText className="w-10 justify-center text-xs tabular-nums">{replicas}</ButtonGroupText>
            <Button variant="outline" size="icon-sm" aria-label="One more replica" onClick={() => setReplicas(replicas + 1)}>
              <Plus />
            </Button>
          </ButtonGroup>
          <Button size="sm" disabled={replicas === d.replicas} onClick={scale}>
            Scale
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success(`Rollout restart of ${d.name} started`, { toasterId: sonnerId, description: "Pods are replaced one at a time." })}
          >
            <RotateCw />
            Restart
          </Button>
        </>
      }
      tabs={[
        {
          value: "overview",
          label: "Overview",
          content: (
            <div className="flex flex-col gap-5">
              <Fields
                items={[
                  ["Replicas", `${d.ready} ready of ${d.replicas}, ${d.upToDate} up to date`],
                  ["Strategy", d.strategy],
                  ["Image", <span className="font-mono text-xs">{d.image}</span>],
                  ["Requests", `${d.cpuRequest}m CPU · ${d.memoryRequest}Mi memory`],
                  ["Selector", <span className="font-mono">app={d.name}</span>],
                  ["Age", formatAge(d.age)],
                ]}
              />
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(d.labels).map(([k, v]) => (
                  <Badge key={k} variant="secondary" className="font-mono">
                    {k}={v}
                  </Badge>
                ))}
              </div>
            </div>
          ),
        },
        {
          value: "pods",
          label: `Pods (${own.length})`,
          content: (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pod</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Node</TableHead>
                  <TableHead>Age</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {own.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell>
                      <Link to="/examples/k8s/pods" search={{ open: p.name }} className="font-mono text-xs underline-offset-4 hover:underline">
                        {p.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={podTone[p.status]}>{p.status}</StatusBadge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.node}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">{formatAge(p.age)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ),
        },
        { value: "events", label: "Events", content: <EventList events={eventsFor("Deployment", d.name)} /> },
        { value: "yaml", label: "YAML", content: <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${d.name}.yaml`} /> },
      ]}
    />
  )
}
