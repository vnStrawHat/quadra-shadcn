import { useMemo } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts"
import { ArrowRight, TriangleAlert } from "lucide-react"

import type { ChartConfig } from "@/components/ui/chart"
import { deploymentTone, deployments, events, namespaces, nodeTone, nodes, pods, usage } from "@/examples/k8s/data"
import { EventList } from "@/examples/k8s/events"
import { Stat, cell, head, joined, panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { PageTitle, Ratio, StatusBadge, UsageBar, inNamespace, useNamespace, validateOpen } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const Route = createFileRoute("/examples/k8s/")({
  validateSearch: validateOpen,
  component: Overview,
})

// CPU leads in the theme's primary; memory is a neutral line beside it. The only other
// colours on the chart are the two thresholds the usage bars turn at.
const usageConfig = {
  cpu: { label: "CPU", color: "var(--primary)" },
  memory: { label: "Memory", color: "var(--muted-foreground)" },
} satisfies ChartConfig

// Where a usage bar turns amber, then red.
const thresholds = [
  { at: 75, color: "var(--color-amber-500)" },
  { at: 90, color: "var(--destructive)" },
]

const peak = (key: "cpu" | "memory") => Math.max(...usage.map((u) => u[key]))

// A muted note after a cell's title, on the same line
const aside = "font-normal text-muted-foreground"

const avg = (list: Array<number>) => Math.round(list.reduce((a, b) => a + b, 0) / Math.max(1, list.length))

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
  // Ranked by size. Failing leaves out the jobs that completed: those are not running
  // and not a fault.
  const byNamespace = namespaces
    .filter((ns) => namespace === "all" || ns === namespace)
    .map((ns) => {
      const own = pods.filter((p) => p.namespace === ns)
      const count = (test: (status: string) => boolean) => own.filter((p) => test(p.status)).length
      return {
        namespace: ns,
        total: own.length,
        running: count((st) => st === "Running"),
        failing: count((st) => st !== "Running" && st !== "Completed"),
      }
    })
    .sort((a, b) => b.total - a.total)
  const most = Math.max(1, ...byNamespace.map((r) => r.total))

  return (
    <>
      <PageTitle title="Cluster overview" description={`${nodes.length} nodes · ${ownPods.length} pods · ${problems} failing or pending`} />

      <Card className={cn(panel, joined)}>
        {attention.some((d) => d.status === "Degraded") && (
          <Alert variant="destructive" className="rounded-none border-0 px-4">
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

        <div className={cn("grid sm:grid-cols-2 xl:grid-cols-4", joined)}>
          <Stat label="Nodes ready" value={<Ratio ready={ready} of={nodes.length} className="font-sans" />}>
            <div className="flex flex-wrap gap-x-3">
              {nodes.every((n) => n.status === "Ready")
                ? "all schedulable"
                : nodes
                    .filter((n) => n.status !== "Ready")
                    .map((n) => (
                      <span key={n.name}>
                        {n.name} {n.status}
                      </span>
                    ))}
            </div>
          </Stat>
          <Stat label="Pods running" value={<Ratio ready={running} of={ownPods.length} short={problems > 0} className="font-sans" />}>
            <span className={problems ? "text-destructive" : undefined}>{problems} failing or pending</span>
          </Stat>
          <Stat label="CPU used" value={`${cpu}%`}>
            of allocatable · peak {peak("cpu")}% in 24h
          </Stat>
          <Stat label="Memory used" value={`${memory}%`}>
            of allocatable · peak {peak("memory")}% in 24h
          </Stat>
        </div>

        <div className={cn("grid lg:grid-cols-3", joined)}>
          <div className={cn(cell, "lg:col-span-2")}>
            <CardHeader className={head}>
              <CardTitle>
                Cluster usage <span className={aside}>of allocatable, last 24 hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={usageConfig} className="aspect-auto h-72 w-full">
                <ComposedChart data={usage} margin={{ left: -16, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="overview-cpu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-cpu)" stopOpacity={0.16} />
                      <stop offset="100%" stopColor="var(--color-cpu)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} interval={3} className="font-mono" />
                  <YAxis tickLine={false} axisLine={false} domain={[0, 100]} unit="%" className="font-mono" />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  {thresholds.map((t) => (
                    <ReferenceLine
                      key={t.at}
                      y={t.at}
                      stroke={t.color}
                      strokeDasharray="3 3"
                      label={{ value: `${t.at}%`, position: "insideBottomRight", fill: t.color, fontSize: 11, className: "font-mono" }}
                    />
                  ))}
                  <Line dataKey="memory" type="monotone" stroke="var(--color-memory)" strokeWidth={1.5} dot={false} />
                  <Area dataKey="cpu" type="monotone" stroke="var(--color-cpu)" strokeWidth={1.5} fill="url(#overview-cpu)" />
                  <ChartLegend content={<ChartLegendContent />} />
                </ComposedChart>
              </ChartContainer>
            </CardContent>
          </div>

          {/* Not a second chart: the namespaces ranked, each bar as long as its share of
              the largest, the failing pods the red end of it */}
          <div className={cn(cell, "gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Pods by namespace <span className={aside}>running of all</span>
              </CardTitle>
            </CardHeader>
            <ul className="py-2">
              {byNamespace.map((r) => (
                <li key={r.namespace} className="flex h-8 items-center gap-3 px-4">
                  <span className="w-28 shrink-0 truncate font-mono text-xs">{r.namespace}</span>
                  <span className="h-1.5 flex-1">
                    <span className="flex h-full overflow-hidden rounded-full bg-muted" style={{ width: `${(r.total / most) * 100}%` }}>
                      <span className="bg-muted-foreground/60" style={{ flexGrow: r.running }} />
                      <span className="bg-destructive" style={{ flexGrow: r.failing }} />
                    </span>
                  </span>
                  <Ratio ready={r.running} of={r.total} short={r.failing > 0} className="w-12 text-right text-xs" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The last row takes the rest of the page, so no gap shows the line colour */}
        <div className={cn("grid lg:grid-cols-2", joined, !attention.length && "flex-1")}>
          <div className={cell}>
            <CardHeader className={head}>
              <CardTitle>
                Recent warnings <span className={aside}>{warnings.length} in the last day</span>
              </CardTitle>
              <CardAction className="row-span-1 self-center">
                <Button variant="ghost" size="xs" nativeButton={false} render={<Link to="/examples/k8s/events" />}>
                  All events
                  <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <EventList events={warnings.slice(0, 5)} showObject />
            </CardContent>
          </div>

          {/* The table runs to the cell's edges, its rows 32px */}
          <div className={cn(cell, "gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Nodes <span className={aside}>CPU and memory of allocatable</span>
              </CardTitle>
              <CardAction className="row-span-1 self-center">
                <Button variant="ghost" size="xs" nativeButton={false} render={<Link to="/examples/k8s/nodes" />}>
                  All nodes
                  <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <Table className="[&_td]:h-8 [&_td]:py-0 [&_td:first-child]:pl-4 [&_td:last-child]:pr-4 [&_th]:h-8 [&_th:first-child]:pl-4 [&_th:last-child]:pr-4">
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
          </div>
        </div>

        {attention.length > 0 && (
          <div className={cn(cell, "flex-1 gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Workloads needing attention <span className={aside}>ready replicas short of desired</span>
              </CardTitle>
            </CardHeader>
            <ul className="py-2">
              {attention.map((d) => (
                <li key={d.name}>
                  <Link
                    to="/examples/k8s/deployments"
                    search={{ open: d.name }}
                    className="flex h-8 items-center gap-3 px-4 transition-colors hover:bg-muted"
                  >
                    <StatusBadge tone={deploymentTone[d.status]}>{d.status}</StatusBadge>
                    <span className="truncate font-mono text-xs">
                      {d.namespace}/{d.name}
                    </span>
                    <Ratio ready={d.ready} of={d.replicas} className="ml-auto text-xs" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </>
  )
}
