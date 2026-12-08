import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts"
import { Rocket, Siren } from "lucide-react"

import type { ChartConfig } from "@/components/ui/chart"
import { deployments, healthDot, healthLabel, incidents, releases, services, traffic } from "@/examples/devops/data"
import { Stat, barTone, cell, foot, head, joined, panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export const Route = createFileRoute("/examples/devops/")({
  component: Overview,
})

// Requests in the theme's primary, 5xx in red: the one colour on the page that means
// something is wrong.
const trafficConfig = {
  requests: { label: "Requests", color: "var(--primary)" },
  errors: { label: "5xx", color: "var(--destructive)" },
} satisfies ChartConfig

const kpis = [
  { label: "Requests / min", value: "24.8k", delta: "+6.2%", good: true },
  { label: "Error rate", value: "0.42%", delta: "+0.18 pp", good: false },
  { label: "p95 latency", value: "138 ms", delta: "−12 ms", good: true },
]

// Share of each service's 30-day error budget already spent: the six worst.
const budgets = services
  .map((s) => ({ id: s.id, name: s.name, burnt: Math.min(100, Math.round(((100 - s.availability) / (100 - s.sloTarget)) * 100)) }))
  .sort((a, b) => b.burnt - a.burnt)
  .slice(0, 6)

function Overview() {
  const running = deployments.filter((d) => d.status === "running").length
  const open = incidents.filter((i) => i.status !== "resolved")
  // The open incident that started inside the chart's window, pinned on its hour.
  const pinned = open.find((i) => i.severity === "SEV1")

  return (
    <>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Friday, 14:14 UTC · {open.length} open incidents, {running} deployment rolling out, {services.length} services watched
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" nativeButton={false} render={<Link to="/examples/devops/incidents" />}>
            <Siren />
            Incidents
          </Button>
          <Button nativeButton={false} render={<Link to="/examples/devops/deployments" />}>
            <Rocket />
            New deployment
          </Button>
        </div>
      </div>

      <Card className={cn(panel, joined)}>
        <div className={cn("grid grid-cols-2 lg:grid-cols-4", joined)}>
          {kpis.map((k) => (
            <Stat key={k.label} label={k.label} value={k.value}>
              <span className={k.good ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}>{k.delta}</span>
              vs previous 24h
            </Stat>
          ))}
          <Stat label="Deploys today" value={String(deployments.length)}>
            {running} rolling out
          </Stat>
        </div>

        <div className={cn("grid min-w-0 flex-1 lg:grid-cols-3", joined)}>
          <div className={cn(cell, "lg:col-span-2")}>
            <CardHeader className={head}>
              <CardTitle>Traffic</CardTitle>
              <CardAction className="row-span-1 self-center font-mono text-xs text-muted-foreground">last 24 hours, UTC</CardAction>
            </CardHeader>
            <CardContent>
              <ChartContainer config={trafficConfig} className="aspect-auto h-80 w-full">
                <ComposedChart data={traffic} margin={{ left: 0, right: 0, top: 16 }}>
                  <defs>
                    <linearGradient id="overview-requests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-requests)" stopOpacity={0.16} />
                      <stop offset="100%" stopColor="var(--color-requests)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval={3} className="font-mono" />
                  <YAxis yAxisId="requests" tickLine={false} axisLine={false} width={36} tickFormatter={(v: number) => `${v / 1000}k`} className="font-mono" />
                  <YAxis yAxisId="errors" orientation="right" tickLine={false} axisLine={false} width={36} className="font-mono" />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  {pinned && (
                    <ReferenceLine
                      yAxisId="requests"
                      x={`${pinned.started.slice(0, 2)}:00`}
                      stroke="var(--color-errors)"
                      strokeDasharray="3 3"
                      label={{ value: pinned.id, position: "insideTopLeft", fill: "var(--color-errors)", fontSize: 11, className: "font-mono" }}
                    />
                  )}
                  <Area yAxisId="requests" dataKey="requests" type="monotone" stroke="var(--color-requests)" strokeWidth={1.5} fill="url(#overview-requests)" />
                  <Line yAxisId="errors" dataKey="errors" type="monotone" stroke="var(--color-errors)" strokeWidth={1.5} dot={false} />
                  <ChartLegend content={<ChartLegendContent />} />
                </ComposedChart>
              </ChartContainer>
            </CardContent>
          </div>

          <div className={cell}>
            <CardHeader className={head}>
              <CardTitle>Error budget spent</CardTitle>
              <CardAction className="row-span-1 self-center font-mono text-xs text-muted-foreground">30 days</CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {budgets.map((b) => (
                <Progress key={b.name} value={b.burnt} className={cn("gap-2", barTone(b.burnt))}>
                  <ProgressLabel className="font-mono text-xs font-normal">
                    <Link to="/examples/devops/services/$id" params={{ id: b.id }} className="hover:underline">
                      {b.name}
                    </Link>
                  </ProgressLabel>
                  <ProgressValue className="font-mono text-xs">{() => `${b.burnt}%`}</ProgressValue>
                </Progress>
              ))}
              <p className="text-xs text-muted-foreground">The six worst of {services.length} services. At 100% a service has spent its budget and should freeze risky deploys.</p>
            </CardContent>
          </div>

          <div className={cell}>
            <CardHeader className={head}>
              <CardTitle>Service health</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-1">
              {services.slice(0, 7).map((s) => (
                <Link
                  key={s.id}
                  to="/examples/devops/services/$id"
                  params={{ id: s.id }}
                  className="flex h-8 items-center gap-2 rounded-md px-2 text-sm transition-colors hover:bg-muted"
                >
                  <span className={cn("size-1.5 rounded-full", healthDot[s.health])} />
                  <span className="font-mono text-xs">{s.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{healthLabel[s.health]}</span>
                </Link>
              ))}
            </CardContent>
            <CardFooter className={foot}>
              <Button variant="link" size="sm" className="px-0" nativeButton={false} render={<Link to="/examples/devops/services" />}>
                All services
              </Button>
            </CardFooter>
          </div>

          <Carousel opts={{ align: "start" }} className={cn(cell, "lg:col-span-2")}>
            <CardHeader className={head}>
              <CardTitle>Platform changes</CardTitle>
              <CardAction className="row-span-1 flex gap-1 self-center">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <CarouselContent>
                {releases.map((r) => (
                  <CarouselItem key={r.title} className="sm:basis-1/2">
                    <div className="flex h-full flex-col gap-2 rounded-lg border bg-card p-4">
                      <span className="font-mono text-xs text-muted-foreground">{r.tag}</span>
                      <p className="font-medium">{r.title}</p>
                      <p className="text-sm text-muted-foreground">{r.body}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </CardContent>
          </Carousel>
        </div>
      </Card>
    </>
  )
}
