import { useMemo } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Copy } from "lucide-react"
import { toast } from "sonner"

import type { KService } from "@/examples/k8s/data"
import { eventsFor, formatAge, podTone, pods, services, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Blank, Cell, Cells, Facts, Fill, PageTitle, Panel, ResourceSheet, ResourceTable, Sole, StatusBadge, figure, inNamespace, rowLink, textLink, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute("/examples/k8s/services")({
  validateSearch: validateOpen,
  component: ServicesPage,
})

const columns: Array<ColumnDef<KService>> = [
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
    accessorKey: "type",
    header: "Type",
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap">{getValue<string>()}</span>,
  },
  { accessorKey: "clusterIp", header: "Cluster IP", cell: ({ getValue }) => <span className={figure}>{getValue<string>()}</span> },
  {
    accessorKey: "externalIp",
    header: "External",
    cell: ({ getValue }) => <span className="block max-w-48 truncate font-mono text-xs text-muted-foreground">{getValue<string>()}</span>,
  },
  { accessorKey: "ports", header: "Ports", cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap">{getValue<string>()}</span> },
  {
    accessorKey: "endpoints",
    header: "Endpoints",
    cell: ({ getValue }) => {
      const v = getValue<number>()
      return <span className={cn(figure, v === 0 && "text-destructive")}>{v}</span>
    },
  },
  {
    accessorKey: "age",
    header: "Age",
    cell: ({ getValue }) => <span className="whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">{formatAge(getValue<number>())}</span>,
  },
]

function ServicesPage() {
  const { namespace } = useNamespace()
  const { open } = Route.useSearch()
  const navigate = Route.useNavigate()
  const setOpen = (name?: string) => void navigate({ search: { open: name }, replace: true })
  const data = useMemo(() => services.filter((s) => inNamespace(namespace, s)), [namespace])
  const service = open ? services.find((s) => s.name === open) : undefined

  return (
    <Fill>
      <PageTitle title="Services" description={`${data.length} in view · ${data.filter((x) => x.endpoints === 0).length} without endpoints`} />
      <ResourceTable
        fill
        data={data}
        columns={columns}
        rowId={(s) => `${s.namespace}/${s.name}`}
        searchText={(s) => `${s.name} ${s.namespace} ${s.clusterIp} ${s.type}`}
        placeholder="Filter services"
        noun="service"
        onOpen={(s) => setOpen(s.name)}
      />
      {service && <ServiceSheet service={service} onClose={() => setOpen(undefined)} />}
    </Fill>
  )
}

function ServiceSheet({ service: s, onClose }: { service: KService; onClose: () => void }) {
  const app = s.selector.replace(/^app=/, "")
  const backing = pods.filter((p) => p.owner === app || p.owner === `${app}-controller`)
  const dns = `${s.name}.${s.namespace}.svc.cluster.local`
  const manifest = {
    apiVersion: "v1",
    kind: "Service",
    metadata: { name: s.name, namespace: s.namespace },
    spec: { type: s.type, clusterIP: s.clusterIp, selector: s.selector === "—" ? {} : { app }, ports: s.ports.split(", ").map((p) => ({ port: Number(p.split(/[:/]/)[0]), protocol: p.split("/")[1] })) },
  }

  return (
    <ResourceSheet
      onClose={onClose}
      kind="Service"
      name={s.name}
      namespace={s.namespace}
      status={<StatusBadge tone="idle">{s.type}</StatusBadge>}
      actions={
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            void navigator.clipboard.writeText(dns)
            toast(`Copied ${dns}`, { toasterId: sonnerId })
          }}
        >
          <Copy />
          Copy DNS name
        </Button>
      }
      tabs={[
        {
          value: "overview",
          label: "Overview",
          note: "How the service is reached and which pods it selects",
          content: (
            <Panel>
              <Cells grow>
                <Cell title="Details" flush>
                  <Facts
                    rows={[
                ["DNS name", <span className={figure}>{dns}</span>],
                ["Cluster IP", <span className={figure}>{s.clusterIp}</span>],
                ["External", <span className={figure}>{s.externalIp}</span>],
                ["Ports", <span className={figure}>{s.ports}</span>],
                ["Selector", <span className={figure}>{s.selector}</span>],
                ["Age", <span className={figure}>{formatAge(s.age)}</span>],
                    ]}
                  />
                </Cell>
              </Cells>
            </Panel>
          ),
        },
        {
          value: "endpoints",
          label: `Endpoints (${s.endpoints})`,
          note: "The pods that answer for this service",
          content: backing.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pod</TableHead>
                  <TableHead>IP</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {backing.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell>
                      <Link to="/examples/k8s/pods" search={{ open: p.name }} className={cn(figure, rowLink)}>
                        {p.name}
                      </Link>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{p.ip}</TableCell>
                    <TableCell>
                      <StatusBadge tone={podTone[p.status]}>{p.status === "Running" ? "Ready" : "Not ready"}</StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Blank>Endpoints are the API servers, managed by the control plane</Blank>
          ),
        },
        {
          value: "events",
          label: "Events",
          note: "What the cluster reported about this service in the last hour",
          content: (
            <Sole>
              <EventList events={eventsFor("Service", s.name)} />
            </Sole>
          ),
        },
        {
          value: "yaml",
          label: "YAML",
          note: "The manifest as the API server holds it",
          content: (
            <Sole>
              <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${s.name}.yaml`} />
            </Sole>
          ),
        },
      ]}
    />
  )
}
