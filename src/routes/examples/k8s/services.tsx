import { useMemo } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import type { ColumnDef } from "@tanstack/react-table"
import { Copy } from "lucide-react"
import { toast } from "sonner"

import type { KService } from "@/examples/k8s/data"
import { eventsFor, formatAge, podTone, pods, services, sonnerId, toYaml } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Fields, PageTitle, ResourceSheet, ResourceTable, SortHeader, StatusBadge, figure, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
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
    header: ({ column }) => <SortHeader column={column}>Name</SortHeader>,
    cell: ({ getValue }) => <span className="font-mono text-xs font-medium whitespace-nowrap">{getValue<string>()}</span>,
  },
  {
    accessorKey: "namespace",
    header: ({ column }) => <SortHeader column={column}>Namespace</SortHeader>,
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "type",
    header: ({ column }) => <SortHeader column={column}>Type</SortHeader>,
    cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap">{getValue<string>()}</span>,
  },
  { accessorKey: "clusterIp", header: "Cluster IP", cell: ({ getValue }) => <span className="font-mono text-xs">{getValue<string>()}</span> },
  {
    accessorKey: "externalIp",
    header: "External",
    cell: ({ getValue }) => <span className="block max-w-48 truncate font-mono text-xs text-muted-foreground">{getValue<string>()}</span>,
  },
  { accessorKey: "ports", header: "Ports", cell: ({ getValue }) => <span className="font-mono text-xs whitespace-nowrap">{getValue<string>()}</span> },
  {
    accessorKey: "endpoints",
    header: ({ column }) => <SortHeader column={column}>Endpoints</SortHeader>,
    cell: ({ getValue }) => {
      const v = getValue<number>()
      return <span className={cn(figure, v === 0 && "text-destructive")}>{v}</span>
    },
  },
  {
    accessorKey: "age",
    header: ({ column }) => <SortHeader column={column}>Age</SortHeader>,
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
    <>
      <PageTitle title="Services" description={`${data.length} in view · ${data.filter((x) => x.endpoints === 0).length} without endpoints`} />
      <ResourceTable
        data={data}
        columns={columns}
        rowId={(s) => `${s.namespace}/${s.name}`}
        searchText={(s) => `${s.name} ${s.namespace} ${s.clusterIp} ${s.type}`}
        placeholder="Filter services"
        noun="service"
        onOpen={(s) => setOpen(s.name)}
      />
      {service && <ServiceSheet service={service} onClose={() => setOpen(undefined)} />}
    </>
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
      open
      onOpenChange={(o) => !o && onClose()}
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
          content: (
            <Fields
              items={[
                ["DNS name", <span className="font-mono text-xs">{dns}</span>],
                ["Cluster IP", <span className="font-mono">{s.clusterIp}</span>],
                ["External", <span className="font-mono text-xs">{s.externalIp}</span>],
                ["Ports", <span className="font-mono">{s.ports}</span>],
                ["Selector", <span className="font-mono">{s.selector}</span>],
                ["Age", formatAge(s.age)],
              ]}
            />
          ),
        },
        {
          value: "endpoints",
          label: `Endpoints (${s.endpoints})`,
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
                      <Link to="/examples/k8s/pods" search={{ open: p.name }} className="font-mono text-xs underline-offset-4 hover:underline">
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
            <p className="text-sm text-muted-foreground">Endpoints are the API servers, managed by the control plane.</p>
          ),
        },
        { value: "events", label: "Events", content: <EventList events={eventsFor("Service", s.name)} /> },
        { value: "yaml", label: "YAML", content: <CodeBlock code={toYaml(manifest)} language="yaml" filename={`${s.name}.yaml`} /> },
      ]}
    />
  )
}
