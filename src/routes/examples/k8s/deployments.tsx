import { useMemo, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Minus, Plus, RotateCw } from "lucide-react"
import { toast } from "sonner"

import type { Deployment } from "@/examples/k8s/data"
import { deploymentTone, deployments, eventsFor, formatAge, podTone, pods, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Cell, Cells, Facts, Fill, PageTitle, Panel, Ratio, ResourceSheet, ResourceTable, Sole, StatusBadge, figure, inNamespace, rowLink, textLink, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { CodeBlock } from "@/components/ui/code-block"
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
      header: "Name",
      cell: ({ getValue }) => <span className="font-mono text-xs font-medium whitespace-nowrap">{getValue<string>()}</span>,
    },
    {
      accessorKey: "namespace",
      header: "Namespace",
      cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge tone={deploymentTone[row.original.status]}>{row.original.status}</StatusBadge>,
    },
    {
      id: "ready",
      accessorFn: (d) => d.ready / d.replicas,
      header: "Ready",
      cell: ({ row }) => <Ratio ready={row.original.ready} of={row.original.replicas} className="text-xs" />,
    },
    { accessorKey: "upToDate", header: "Up to date", cell: ({ getValue }) => <span className="font-mono text-xs tabular-nums">{getValue<number>()}</span> },
    {
      accessorKey: "image",
      header: "Image",
      cell: ({ getValue }) => <span className="block max-w-64 truncate font-mono text-xs text-muted-foreground">{getValue<string>().split("/").pop()}</span>,
    },
    {
      accessorKey: "age",
      header: "Age",
      cell: ({ getValue }) => <span className="whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">{formatAge(getValue<number>())}</span>,
    },
  ]

  const deployment = open ? deployments.find((d) => d.name === open) : undefined

  return (
    <Fill>
      <PageTitle title="Deployments" description={`${data.length} in view · ${data.filter((d) => d.ready < d.replicas).length} short of their desired replicas`} />
      <ResourceTable
        fill
        data={data}
        columns={columns}
        rowId={(d) => `${d.namespace}/${d.name}`}
        searchText={(d) => `${d.name} ${d.namespace} ${d.image}`}
        placeholder="Filter deployments"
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
    </Fill>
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
      onClose={onClose}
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
            <ButtonGroupText className="w-10 justify-center font-mono text-xs tabular-nums">{replicas}</ButtonGroupText>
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
          note: "What the deployment runs and how it rolls out",
          content: (
            <Panel>
              <Cells>
                <Cell title="Details" flush>
                  <Facts
                    rows={[
                      ["Replicas", <span className={figure}>{`${d.ready} ready of ${d.replicas}, ${d.upToDate} up to date`}</span>],
                      ["Strategy", d.strategy],
                      ["Image", <span className="font-mono text-xs break-all">{d.image}</span>],
                      ["Requests", <span className={figure}>{`${d.cpuRequest}m CPU · ${d.memoryRequest}Mi memory`}</span>],
                      ["Selector", <span className={figure}>app={d.name}</span>],
                      ["Age", <span className={figure}>{formatAge(d.age)}</span>],
                    ]}
                  />
                </Cell>
              </Cells>
              <Cells grow>
                <Cell title="Labels">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(d.labels).map(([k, v]) => (
                      <Badge key={k} variant="secondary" className="font-mono">
                        {k}={v}
                      </Badge>
                    ))}
                  </div>
                </Cell>
              </Cells>
            </Panel>
          ),
        },
        {
          value: "pods",
          label: `Pods (${own.length})`,
          note: "The pods this deployment owns",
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
                      <Link to="/examples/k8s/pods" search={{ open: p.name }} className={cn(figure, rowLink)}>
                        {p.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={podTone[p.status]}>{p.status}</StatusBadge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.node}</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs tabular-nums">{formatAge(p.age)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ),
        },
        {
          value: "events",
          label: "Events",
          note: "What the cluster reported about this deployment in the last hour",
          content: (
            <Sole>
              <EventList events={eventsFor("Deployment", d.name)} />
            </Sole>
          ),
        },
        {
          value: "yaml",
          label: "YAML",
          note: "The manifest as the API server holds it",
          content: (
            <Sole>
              <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${d.name}.yaml`} />
            </Sole>
          ),
        },
      ]}
    />
  )
}
