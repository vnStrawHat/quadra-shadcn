import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, AreaChart, CartesianGrid, PolarAngleAxis, RadialBar, RadialBarChart, XAxis, YAxis } from "recharts"
import { Activity, Megaphone, Rocket, Siren, Timer, TrendingDown, TrendingUp, TriangleAlert } from "lucide-react"

import type { ChartConfig } from "@/components/ui/chart"
import { deployments, healthDot, healthLabel, incidents, releases, services, traffic } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export const Route = createFileRoute("/examples/devops/")({
  component: Overview,
})

const trafficConfig = {
  requests: { label: "Requests", color: "var(--chart-3)" },
} satisfies ChartConfig

const budgetConfig = {
  budget: { label: "Error budget left", color: "var(--chart-2)" },
} satisfies ChartConfig

const budgetData = [{ name: "budget", budget: 62, fill: "var(--color-budget)" }]

const kpis = [
  { label: "Requests / min", value: "24.8k", delta: "+6.2%", up: true, good: true, icon: Activity },
  { label: "Error rate", value: "0.42%", delta: "+0.18 pp", up: true, good: false, icon: TriangleAlert },
  { label: "p95 latency", value: "138 ms", delta: "−12 ms", up: false, good: true, icon: Timer },
  { label: "Deploys today", value: String(deployments.length), delta: "1 running", up: true, good: true, icon: Rocket },
]

// One edge-to-edge card split into cells: 1px gaps over the border colour draw the lines between them.
// Opaque, so the nested grids' lines are no darker than the card's own.
const joined = "gap-px bg-border"
const cell = "flex min-w-0 flex-col gap-(--card-spacing) bg-card pb-(--card-spacing) has-data-[slot=card-footer]:pb-0"
// Each cell's header: one 32px line on the page and sidebar background, ruled off from its content;
// a footer, where there is one, as tall.
const head = "h-8 content-center items-center border-b bg-sidebar py-0 [.border-b]:pb-0"
const foot = "mt-auto h-8 py-0"

const critical = services.filter((s) => s.tier === "critical")

function Overview() {
  const running = deployments.filter((d) => d.status === "running").length
  const open = incidents.filter((i) => i.status !== "resolved").length

  return (
    <>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Friday, 14:14 UTC · {open} open incidents, {running} deployment rolling out, {services.length} services watched.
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

      <Card className={cn("flex-1 gap-0 rounded-none border-t py-0 ring-0", joined)}>
        <div className={cn("grid sm:grid-cols-2 lg:grid-cols-4", joined)}>
          {kpis.map((k) => (
            <div key={k.label} className="flex flex-col gap-1 bg-card p-4">
              <div className="flex items-start justify-between">
                <h2 className="text-sm font-medium">{k.label}</h2>
                <div className="rounded-full p-3 text-primary outline outline-border">
                  <k.icon className="size-4" />
                </div>
              </div>
              <p className="text-xl font-semibold tabular-nums">{k.value}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Last 24 hours</span>
                <Badge className={cn("text-muted-foreground", k.good ? "bg-teal-400/10" : "bg-orange-400/10")}>
                  {k.delta}
                  {k.up ? <TrendingUp /> : <TrendingDown />}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className={cn("grid min-w-0 flex-1 lg:grid-cols-3", joined)}>
          <div className={cn(cell, "lg:col-span-2")}>
            <CardHeader className={head}>
              <CardTitle>Traffic</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={trafficConfig} className="aspect-auto h-64 w-full">
                <AreaChart data={traffic} margin={{ left: 0, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="overview-requests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-requests)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-requests)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval={3} />
                  <YAxis tickLine={false} axisLine={false} width={36} tickFormatter={(v: number) => `${v / 1000}k`} />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  <Area dataKey="requests" type="monotone" stroke="var(--color-requests)" strokeWidth={2} fill="url(#overview-requests)" />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </div>

          <div className={cell}>
            <CardHeader className={head}>
              <CardTitle>Error budget</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="relative mx-auto">
                <ChartContainer config={budgetConfig} className="aspect-square h-40">
                  <RadialBarChart data={budgetData} innerRadius="75%" outerRadius="100%" startAngle={90} endAngle={-270}>
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar dataKey="budget" background cornerRadius={8} />
                  </RadialBarChart>
                </ChartContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-semibold tabular-nums">62%</span>
                  <span className="text-xs text-muted-foreground">remaining</span>
                </div>
              </div>
              {critical.map((s) => {
                const allowed = 100 - s.sloTarget
                const burnt = Math.min(100, Math.round(((100 - s.availability) / allowed) * 100))
                return (
                  <Progress key={s.id} value={burnt} className="gap-1.5">
                    <ProgressLabel className="text-xs">{s.name}</ProgressLabel>
                    <ProgressValue className="text-xs">{() => `${burnt}% burnt`}</ProgressValue>
                  </Progress>
                )
              })}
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
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                >
                  <span className={cn("size-2 rounded-full", healthDot[s.health])} />
                  <span className="font-medium">{s.name}</span>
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
              <CardTitle>What&apos;s new in the platform</CardTitle>
              <CardAction className="row-span-1 flex gap-1 self-center">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <CarouselContent>
                {releases.map((r) => (
                  <CarouselItem key={r.title} className="sm:basis-1/2">
                    <div className="overflow-hidden rounded-lg border">
                      <AspectRatio ratio={16 / 7} className={cn("bg-gradient-to-br to-transparent", r.accent)}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Megaphone className="size-8 text-foreground/40" />
                        </div>
                        <Badge variant="secondary" className="absolute top-3 left-3">
                          {r.tag}
                        </Badge>
                      </AspectRatio>
                      <div className="p-3">
                        <p className="font-medium">{r.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{r.body}</p>
                      </div>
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
