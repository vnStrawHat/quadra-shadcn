import { createFileRoute } from "@tanstack/react-router"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Label, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import { deploysPerDay, services, statusCodes, traffic } from "@/examples/devops/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Route = createFileRoute("/examples/devops/metrics")({
  component: MetricsPage,
})

const trafficConfig = {
  requests: { label: "Requests", color: "var(--chart-3)" },
  errors: { label: "5xx", color: "var(--chart-1)" },
} satisfies ChartConfig

const latencyConfig = {
  p50: { label: "p50", color: "var(--chart-2)" },
  p95: { label: "p95", color: "var(--chart-4)" },
  p99: { label: "p99", color: "var(--chart-1)" },
} satisfies ChartConfig

const deployConfig = {
  succeeded: { label: "Succeeded", color: "var(--chart-2)" },
  failed: { label: "Failed", color: "var(--chart-1)" },
} satisfies ChartConfig

const codesConfig = {
  share: { label: "Share" },
  "2xx": { label: "2xx", color: "var(--chart-2)" },
  "3xx": { label: "3xx", color: "var(--chart-3)" },
  "4xx": { label: "4xx", color: "var(--chart-4)" },
  "5xx": { label: "5xx", color: "var(--chart-1)" },
} satisfies ChartConfig

const cpuConfig = {
  cpu: { label: "CPU %", color: "var(--chart-3)" },
} satisfies ChartConfig

const cpuByService = [...services].sort((a, b) => b.cpu - a.cpu).slice(0, 8).map((s) => ({ name: s.name, cpu: s.cpu }))

function MetricsPage() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Metrics</h1>
        <p className="text-sm text-muted-foreground">Golden signals for production, last 24 hours.</p>
      </div>

      <Card className="min-w-0">
        <Tabs defaultValue="traffic">
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div className="grid gap-1">
              <CardTitle>Golden signals</CardTitle>
              <CardDescription>All services, 1-hour buckets</CardDescription>
            </div>
            <TabsList>
              <TabsTrigger value="traffic">Traffic</TabsTrigger>
              <TabsTrigger value="latency">Latency</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
            <TabsContent value="traffic">
              <ChartContainer config={trafficConfig} className="aspect-auto h-72 w-full">
                <AreaChart data={traffic} margin={{ left: 0, right: 8, top: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval={2} />
                  <YAxis yAxisId="req" tickLine={false} axisLine={false} width={40} tickFormatter={(v: number) => `${v / 1000}k`} />
                  <YAxis yAxisId="err" orientation="right" tickLine={false} axisLine={false} width={32} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area yAxisId="req" dataKey="requests" type="monotone" stroke="var(--color-requests)" fill="var(--color-requests)" fillOpacity={0.15} />
                  <Area yAxisId="err" dataKey="errors" type="monotone" stroke="var(--color-errors)" fill="var(--color-errors)" fillOpacity={0.25} />
                </AreaChart>
              </ChartContainer>
            </TabsContent>
            <TabsContent value="latency">
              <ChartContainer config={latencyConfig} className="aspect-auto h-72 w-full">
                <LineChart data={traffic} margin={{ left: 0, right: 8, top: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} interval={2} />
                  <YAxis tickLine={false} axisLine={false} width={40} unit=" ms" />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line dataKey="p50" type="monotone" stroke="var(--color-p50)" strokeWidth={2} dot={false} />
                  <Line dataKey="p95" type="monotone" stroke="var(--color-p95)" strokeWidth={2} dot={false} />
                  <Line dataKey="p99" type="monotone" stroke="var(--color-p99)" strokeWidth={2} dot={false} strokeDasharray="4 4" />
                </LineChart>
              </ChartContainer>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Deployments this week</CardTitle>
            <CardDescription>
              {deploysPerDay.reduce((n, d) => n + d.succeeded, 0)} succeeded, {deploysPerDay.reduce((n, d) => n + d.failed, 0)} failed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={deployConfig} className="aspect-auto h-56 w-full">
              <BarChart data={deploysPerDay}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="succeeded" stackId="a" fill="var(--color-succeeded)" />
                <Bar dataKey="failed" stackId="a" fill="var(--color-failed)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Status codes</CardTitle>
            <CardDescription>Share of responses at the gateway</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={codesConfig} className="mx-auto aspect-square h-56">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="code" hideLabel />} />
                <Pie data={statusCodes} dataKey="share" nameKey="code" innerRadius={56} strokeWidth={4}>
                  <Label
                    content={({ viewBox }) =>
                      viewBox && "cx" in viewBox ? (
                        <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                          <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-2xl font-semibold">
                            94.1%
                          </tspan>
                          <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 20} className="fill-muted-foreground text-xs">
                            2xx
                          </tspan>
                        </text>
                      ) : null
                    }
                  />
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="code" />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Hottest services</CardTitle>
            <CardDescription>Average CPU utilisation</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={cpuConfig} className="aspect-auto h-56 w-full">
              <BarChart data={cpuByService} layout="vertical" margin={{ left: 8 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={110} />
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="cpu" fill="var(--color-cpu)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
