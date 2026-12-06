import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, AreaChart, CartesianGrid, PolarAngleAxis, RadialBar, RadialBarChart, XAxis, YAxis } from "recharts"
import { ArrowDownRight, ArrowUpRight, Megaphone, Rocket, Siren, TriangleAlert } from "lucide-react"

import type { ChartConfig } from "@/components/ui/chart"
import { deployments, healthDot, healthLabel, incidents, releases, services, traffic } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import AnimatedGridPattern from "@/components/ui/animated-grid-pattern"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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
  { label: "Requests / min", value: "24.8k", delta: "+6.2%", up: true, good: true },
  { label: "Error rate", value: "0.42%", delta: "+0.18 pp", up: true, good: false },
  { label: "p95 latency", value: "138 ms", delta: "−12 ms", up: false, good: true },
  { label: "Deploys today", value: String(deployments.length), delta: "1 running", up: true, good: true },
]

const sev1 = incidents.find((i) => i.severity === "SEV1" && i.status !== "resolved")
const critical = services.filter((s) => s.tier === "critical")

function Overview() {
  const running = deployments.filter((d) => d.status === "running").length
  const open = incidents.filter((i) => i.status !== "resolved").length

  return (
    <>
      <div className="relative overflow-hidden rounded-xl border bg-card p-6">
        <AnimatedGridPattern
          numSquares={24}
          maxOpacity={0.15}
          duration={3}
          className="text-primary [mask-image:radial-gradient(400px_circle_at_right,white,transparent)]"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Friday, 14:14 UTC · production</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">Good afternoon, Priya</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {open} open incidents, {running} deployment rolling out, {services.length} services watched.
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
      </div>

      {sev1 && (
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle>
            {sev1.id} · {sev1.title}
          </AlertTitle>
          <AlertDescription>{sev1.impact}</AlertDescription>
          <AlertAction>
            <Button size="xs" variant="destructive" nativeButton={false} render={<Link to="/examples/devops/incidents" />}>
              Open
            </Button>
          </AlertAction>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} size="sm">
            <CardHeader>
              <CardDescription>{k.label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums">{k.value}</CardTitle>
              <CardAction>
                <Badge
                  variant="outline"
                  className={cn(k.good ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}
                >
                  {k.up ? <ArrowUpRight /> : <ArrowDownRight />}
                  {k.delta}
                </Badge>
              </CardAction>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader>
            <CardTitle>Traffic</CardTitle>
            <CardDescription>Requests per minute across all services, last 24 hours</CardDescription>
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
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Error budget</CardTitle>
            <CardDescription>30-day window, critical services</CardDescription>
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
        </Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Service health</CardTitle>
            <CardDescription>
              {services.filter((s) => s.health === "healthy").length} of {services.length} healthy
            </CardDescription>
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
          <CardFooter>
            <Button variant="link" size="sm" className="px-0" nativeButton={false} render={<Link to="/examples/devops/services" />}>
              All services
            </Button>
          </CardFooter>
        </Card>

        <Card className="min-w-0 lg:col-span-2">
          <Carousel opts={{ align: "start" }} className="flex flex-col gap-4">
            <CardHeader>
              <CardTitle>What&apos;s new in the platform</CardTitle>
              <CardDescription>Changes from the Platform team this week</CardDescription>
              <CardAction className="flex gap-1">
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
        </Card>
      </div>
    </>
  )
}
