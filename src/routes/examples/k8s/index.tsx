import { useMemo } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ArrowRight, Container, Cpu, MemoryStick, Server, TriangleAlert } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import type { ChartConfig } from "@/components/ui/chart"
import { deploymentTone, deployments, events, nodeTone, nodes, podsByNamespace, pods, usage } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { PageTitle, StatusBadge, UsageBar, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute("/examples/k8s/")({
  validateSearch: validateOpen,
  component: Overview,
})

const usageConfig = {
  cpu: { label: "CPU", color: "var(--chart-1)" },
  memory: { label: "Memory", color: "var(--chart-2)" },
} satisfies ChartConfig

const podsConfig = {
  running: { label: "Running", color: "var(--chart-2)" },
  other: { label: "Not running", color: "var(--chart-5)" },
} satisfies ChartConfig

const avg = (list: Array<number>) => Math.round(list.reduce((a, b) => a + b, 0) / Math.max(1, list.length))

function Stat({ label, icon: Icon, value, of, children }: { label: string; icon: LucideIcon; value: ReactNode; of?: ReactNode; children: ReactNode }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription className="flex items-center gap-1.5">
          <Icon className="size-3.5" />
          {label}
        </CardDescription>
        <CardTitle className="text-2xl tabular-nums">
          {value}
          {of && <span className="text-base font-normal text-muted-foreground">{of}</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">{children}</CardContent>
    </Card>
  )
}

function Overview() {
  const { namespace } = useNamespace()
  const ownPods = useMemo(() => pods.filter((p) => inNamespace(namespace, p)), [namespace])
  const running = ownPods.filter((p) => p.status === "Running").length
  const problems = ownPods.filter((p) => p.status !== "Running" && p.status !== "Completed").length
  const ready = nodes.filter((n) => n.status === "Ready").length
  const live = nodes.filter((n) => n.status !== "NotReady")
  const cpu = avg(live.map((n) => n.cpu))
  const memory = avg(live.map((n) => n.memory))
  const warnings = events.filter((e) => e.type === "Warning" && (e.namespace === "—" || inNamespace(namespace, e)))
  const attention = deployments.filter((d) => d.status !== "Available" && inNamespace(namespace, d))
  const byNamespace = podsByNamespace().filter((r) => inNamespace(namespace, r))

  return (
    <>
      <PageTitle title="Cluster overview" description="Health of the nodes and workloads, and what needs attention." />

      {attention.some((d) => d.status === "Degraded") && (
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle>A deployment has no ready pods</AlertTitle>
          <AlertDescription>
            {attention.filter((d) => d.status === "Degraded").map((d) => `${d.namespace}/${d.name}`).join(", ")} is crash-looping;
            its service has no endpoints.
          </AlertDescription>
          <AlertAction>
            <Button size="xs" variant="outline" nativeButton={false} render={<Link to="/examples/k8s/deployments" search={{ open: "webhooks" }} />}>
              Inspect
            </Button>
          </AlertAction>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Nodes ready" icon={Server} value={ready} of={`/${nodes.length}`}>
          <div className="flex flex-wrap gap-1">
            {nodes
              .filter((n) => n.status !== "Ready")
              .map((n) => (
                <StatusBadge key={n.name} tone={nodeTone[n.status]}>
                  {n.name} {n.status}
                </StatusBadge>
              ))}
          </div>
        </Stat>
        <Stat label="Pods running" icon={Container} value={running} of={`/${ownPods.length}`}>
          <span className={problems ? "text-red-600 dark:text-red-400" : undefined}>{problems} failing or pending</span>
        </Stat>
        <Stat label="CPU used" icon={Cpu} value={`${cpu}%`}>
          <UsageBar value={cpu} className="[&>span]:sr-only" />
        </Stat>
        <Stat label="Memory used" icon={MemoryStick} value={`${memory}%`}>
          <UsageBar value={memory} className="[&>span]:sr-only" />
        </Stat>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Cluster usage</CardTitle>
            <CardDescription>Share of allocatable CPU and memory, last 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={usageConfig} className="aspect-auto h-64 w-full">
              <AreaChart data={usage} margin={{ left: -16, right: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} interval={3} />
                <YAxis tickLine={false} axisLine={false} domain={[0, 100]} unit="%" />
                <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                <Area dataKey="memory" type="monotone" fill="var(--color-memory)" fillOpacity={0.15} stroke="var(--color-memory)" strokeWidth={2} />
                <Area dataKey="cpu" type="monotone" fill="var(--color-cpu)" fillOpacity={0.15} stroke="var(--color-cpu)" strokeWidth={2} />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pods by namespace</CardTitle>
            <CardDescription>Running and not</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={podsConfig} className="aspect-auto h-64 w-full">
              <BarChart data={byNamespace} layout="vertical" margin={{ left: 8, right: 8 }}>
                <CartesianGrid horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="namespace" type="category" tickLine={false} axisLine={false} width={92} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="running" stackId="a" fill="var(--color-running)" radius={[4, 0, 0, 4]} />
                <Bar dataKey="other" stackId="a" fill="var(--color-other)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent warnings</CardTitle>
            <CardDescription>{warnings.length} in the last day</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/examples/k8s/events" />}>
                All events
                <ArrowRight />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <EventList events={warnings.slice(0, 5)} showObject />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nodes</CardTitle>
            <CardDescription>CPU and memory used of allocatable</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/examples/k8s/nodes" />}>
                All nodes
                <ArrowRight />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Node</TableHead>
                  <TableHead>CPU</TableHead>
                  <TableHead>Memory</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nodes
                  .filter((n) => n.role === "worker")
                  .map((n) => (
                    <TableRow key={n.name}>
                      <TableCell>
                        <Link to="/examples/k8s/nodes" search={{ open: n.name }} className="flex items-center gap-2 font-mono text-xs underline-offset-4 hover:underline">
                          <StatusBadge tone={nodeTone[n.status]}>{n.name}</StatusBadge>
                        </Link>
                      </TableCell>
                      <TableCell>
                        <UsageBar value={n.cpu} />
                      </TableCell>
                      <TableCell>
                        <UsageBar value={n.memory} />
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {attention.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Workloads needing attention</CardTitle>
            <CardDescription>Deployments whose ready replicas are short of desired</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {attention.map((d) => (
              <Button key={d.name} variant="outline" size="sm" nativeButton={false} render={<Link to="/examples/k8s/deployments" search={{ open: d.name }} />}>
                <StatusBadge tone={deploymentTone[d.status]}>{d.status}</StatusBadge>
                <span className="font-mono text-xs">
                  {d.namespace}/{d.name}
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {d.ready}/{d.replicas}
                </span>
              </Button>
            ))}
          </CardContent>
        </Card>
      )}
    </>
  )
}
