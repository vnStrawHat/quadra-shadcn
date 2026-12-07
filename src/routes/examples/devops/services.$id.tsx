import { useState } from "react"
import { Link, createFileRoute, notFound } from "@tanstack/react-router"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { ChevronDown, GitBranch, History, Layers, RotateCw, ScrollText, ShieldCheck, Timer, TriangleAlert } from "lucide-react"
import { toast as sonner } from "sonner"

import type { ChartConfig } from "@/components/ui/chart"
import {
  deployments,
  endpoints,
  healthDot,
  healthLabel,
  serviceConfig,
  serviceSeries,
  services,
  sonnerId,
} from "@/examples/devops/data"
import { Stat, cell, foot, head, joined, panel } from "@/examples/devops/panel"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { CodeBlock } from "@/components/ui/code-block"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"

export const Route = createFileRoute("/examples/devops/services/$id")({
  loader: ({ params }) => {
    const service = services.find((s) => s.id === params.id)
    if (!service) throw notFound()
    return service
  },
  notFoundComponent: () => (
    <div className="p-4 text-sm text-muted-foreground">
      No such service.{" "}
      <Link to="/examples/devops/services" className="underline">
        Back to services
      </Link>
    </div>
  ),
  component: ServicePage,
})

const usageConfig = {
  cpu: { label: "CPU %", color: "var(--chart-1)" },
  memory: { label: "Memory %", color: "var(--chart-3)" },
} satisfies ChartConfig

// Line 10 of the manifest is `replicas:`; a constant keeps CodeBlock's effect from re-running.
const highlightReplicas = [10]

const methodClass: Record<string, string> = {
  GET: "text-sky-600 dark:text-sky-400",
  POST: "text-emerald-600 dark:text-emerald-400",
  DELETE: "text-red-600 dark:text-red-400",
}

function ServicePage() {
  const service = Route.useLoaderData()
  const [replicas, setReplicas] = useState(service.replicas)
  const [draft, setDraft] = useState(service.replicas)
  const [rollbackOpen, setRollbackOpen] = useState(false)
  const history = deployments.filter((d) => d.service === service.id)
  const previous = history.find((d) => d.status === "succeeded" && d.version !== service.version)

  const applyScale = () => {
    const target = draft
    void toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
      loading: { title: `Scaling ${service.name}`, description: `${replicas} → ${target} replicas` },
      success: () => {
        setReplicas(target)
        return { title: `${service.name} scaled`, description: `${target} replicas ready` }
      },
    })
  }

  return (
    <>
      <div className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{service.name}</h1>
            <Badge variant="outline">
              <span className={cn("size-1.5 rounded-full", healthDot[service.health])} />
              {healthLabel[service.health]}
            </Badge>
            <Badge variant="secondary">{service.version}</Badge>
            {service.tier === "critical" && <Badge variant="destructive">critical</Badge>}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <GitBranch className="size-3" />
            {service.repo} · {service.team} · {service.region} · deployed {service.lastDeploy}
          </p>
        </div>

        <ButtonGroup>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" size="sm" />}>
              <Layers />
              Scale · {replicas}
            </PopoverTrigger>
            <PopoverContent align="end" className="w-72">
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <p className="font-medium">Replicas</p>
                  <span className="text-2xl font-semibold tabular-nums">{draft}</span>
                </div>
                <Slider
                  min={1}
                  max={service.maxReplicas}
                  value={[draft]}
                  onValueChange={(v) => setDraft(Array.isArray(v) ? v[0] : (v as number))}
                />
                <p className="text-xs text-muted-foreground">HPA bounds: 2 – {service.maxReplicas}. Manual changes hold for 1 hour.</p>
                <Button size="sm" disabled={draft === replicas} onClick={applyScale}>
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          <Button
            variant="outline"
            size="sm"
            onClick={() => sonner.success(`Rolling restart of ${service.name} started`, { toasterId: sonnerId })}
          >
            <RotateCw />
            Restart
          </Button>
          <AlertDialog open={rollbackOpen} onOpenChange={setRollbackOpen}>
            <AlertDialogTrigger render={<Button variant="outline" size="sm" disabled={!previous} />}>
              <History />
              Roll back
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Roll back {service.name} to {previous?.version}?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Traffic shifts back to the previous image ({previous?.commit}) over about two minutes. The current release stays available
                  for redeploy.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    setRollbackOpen(false)
                    sonner.warning(`Rolling back ${service.name} to ${previous?.version}`, { toasterId: sonnerId })
                  }}
                >
                  Roll back
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </ButtonGroup>
      </div>

      <Card className={cn(panel, joined)}>
        <div className={cn("grid sm:grid-cols-2 lg:grid-cols-4", joined)}>
          {[
            { label: "Availability (30d)", value: `${service.availability.toFixed(3)}%`, hint: `SLO ${service.sloTarget}%`, icon: ShieldCheck },
            { label: "p95 latency", value: `${service.latencyP95} ms`, hint: "target 300 ms", icon: Timer },
            { label: "Error rate", value: `${service.errorRate.toFixed(2)}%`, hint: "5xx / all", icon: TriangleAlert },
            { label: "Replicas", value: `${replicas}`, hint: `max ${service.maxReplicas}`, icon: Layers },
          ].map((m) => (
            <Stat key={m.label} label={m.label} value={m.value} icon={m.icon}>
              <span className="text-xs text-muted-foreground">{m.hint}</span>
            </Stat>
          ))}
        </div>

        {/* The tabs on a 32px bar like the cells' headers, their panels below */}
        <Tabs defaultValue="overview" className="flex-1 gap-0 bg-sidebar">
          <TabsList variant="line" className="w-full justify-start rounded-none border-b bg-card px-2">
            <TabsTrigger value="overview" className="flex-none">Overview</TabsTrigger>
            <TabsTrigger value="config" className="flex-none">Configuration</TabsTrigger>
            <TabsTrigger value="history" className="flex-none">Deployments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className={cn("grid min-w-0 lg:grid-cols-2", joined)}>
            <div className={cell}>
              <CardHeader className={head}>
                <CardTitle>Resource usage</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={usageConfig} className="aspect-auto h-56 w-full">
                  <LineChart data={serviceSeries(service)} margin={{ left: 0, right: 8, top: 8 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="t" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis domain={[0, 100]} tickLine={false} axisLine={false} width={32} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line dataKey="cpu" type="monotone" stroke="var(--color-cpu)" strokeWidth={2} dot={false} />
                    <Line dataKey="memory" type="monotone" stroke="var(--color-memory)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </div>

            {/* Its header folds the table away */}
            <Collapsible defaultOpen className="flex min-w-0 flex-col bg-sidebar">
              <CollapsibleTrigger
                render={<CardHeader className={cn(head, "group grid-cols-[1fr_auto] text-left")} />}
                nativeButton={false}
              >
                <CardTitle>Endpoints ({endpoints.default.length})</CardTitle>
                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-panel-open:rotate-180" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <Table className="[&_td]:h-8 [&_td]:py-0 [&_th]:h-8">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-4">Route</TableHead>
                      <TableHead className="text-right">p95</TableHead>
                      <TableHead className="pr-4 text-right">req/s</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {endpoints.default.map((e) => (
                      <TableRow key={`${e.method} ${e.path}`}>
                        <TableCell className="pl-4 font-mono text-xs">
                          <span className={cn("mr-2 font-semibold", methodClass[e.method])}>{e.method}</span>
                          {e.path}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">{e.p95} ms</TableCell>
                        <TableCell className="pr-4 text-right tabular-nums">{e.rps}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CollapsibleContent>
            </Collapsible>
          </TabsContent>

          <TabsContent value="config" className="p-4">
            <CodeBlock
              code={serviceConfig({ ...service, replicas })}
              language="yaml"
              filename={`k8s/${service.name}.yaml`}
              showLineNumbers
              scrollable
              maxHeight={480}
              highlightLines={highlightReplicas}
              bodyClassName="bg-muted/30"
            />
          </TabsContent>

          <TabsContent value="history" className={cn(cell, "flex-none")}>
            <Table className="[&_td]:h-8 [&_td]:py-0 [&_th]:h-8">
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Version</TableHead>
                  <TableHead>Change</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-4 text-right">Started</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="h-20 text-center text-muted-foreground">
                      No deployments in the last 7 days.
                    </TableCell>
                  </TableRow>
                )}
                {history.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="pl-4 font-mono text-xs">{d.version}</TableCell>
                    <TableCell>
                      {d.message}
                      <span className="ml-2 font-mono text-xs text-muted-foreground">{d.commit}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={d.status === "failed" || d.status === "rolled back" ? "destructive" : "outline"}>{d.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-4 text-right text-muted-foreground">{d.started}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <CardFooter className={foot}>
              <Button variant="link" size="sm" className="px-0" nativeButton={false} render={<Link to="/examples/devops/logs" />}>
                <ScrollText />
                Open logs
              </Button>
            </CardFooter>
          </TabsContent>
        </Tabs>
      </Card>
    </>
  )
}
