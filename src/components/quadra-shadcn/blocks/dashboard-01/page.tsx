// Two pages in the frame (frame.tsx), and one with nothing yet. A page runs edge to
// edge: a padded title, then either one card split into ruled cells (Overview) or a
// table of one-line 32px rows (Services). Colour marks only what is not healthy.
import { useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { ArrowRight, FolderOpen, Rocket, TriangleAlert } from "lucide-react"
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { deploys, services, statusTone, usage } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame, home } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import {
  PageTitle,
  Ratio,
  Stat,
  StatusBadge,
  UsageBar,
  cell,
  figure,
  head,
  joined,
  panel,
  toneDot,
} from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable, SortHeader } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { cn } from "@/lib/utils"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const failing = services.filter((s) => s.status === "Degraded" || s.status === "Down")

// ---- Overview: one card split into cells -------------------------------------

// The series that leads is in the primary; the other is a neutral line. The only other
// colours on the chart are the two thresholds a usage bar turns at.
const usageConfig = {
  cpu: { label: "CPU", color: "var(--primary-ink, var(--primary))" },
  memory: { label: "Memory", color: "var(--muted-foreground)" },
} satisfies ChartConfig

const thresholds = [
  { at: 75, color: "var(--color-amber-500)" },
  { at: 90, color: "var(--destructive)" },
]

// A muted note after a cell's title, on the same line
const aside = "font-normal text-muted-foreground"

const now = usage[usage.length - 1]
const peak = (key: "cpu" | "memory") => Math.max(...usage.map((u) => u[key]))
const healthy = services.filter((s) => s.status === "Healthy").length
const ready = services.reduce((sum, s) => sum + s.ready, 0)
const replicas = services.reduce((sum, s) => sum + s.replicas, 0)

// Ranked by size, the failing services the red end of each bar.
const byTeam = [...new Set(services.map((s) => s.team))]
  .map((team) => {
    const own = services.filter((s) => s.team === team)
    const bad = own.filter((s) => s.status === "Degraded" || s.status === "Down").length
    return { team, total: own.length, ok: own.length - bad, bad }
  })
  .sort((a, b) => b.total - a.total)
const most = Math.max(...byTeam.map((t) => t.total))

function Overview({ onOpen }: { onOpen: (title: string) => void }) {
  const down = services.filter((s) => s.status === "Down")

  return (
    <>
      <PageTitle title="Overview" description={`${services.length} services · ${failing.length} degraded or down · last 24 hours`} />

      <Card className={cn(panel, joined)}>
        {down.length > 0 && (
          <Alert variant="destructive" className="rounded-none border-0 px-4">
            <TriangleAlert />
            <AlertTitle>A service has no ready replicas</AlertTitle>
            <AlertDescription>{down.map((s) => s.name).join(", ")} is crash-looping since its last deployment.</AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline" onClick={() => onOpen("Services")}>
                Inspect
              </Button>
            </AlertAction>
          </Alert>
        )}

        <div className={cn("grid sm:grid-cols-2 xl:grid-cols-4", joined)}>
          <Stat label="Services healthy" value={<Ratio ready={healthy} of={services.length} className="font-sans" />}>
            <span className={failing.length ? "text-destructive" : undefined}>{failing.length} degraded or down</span>
          </Stat>
          <Stat label="Replicas ready" value={<Ratio ready={ready} of={replicas} className="font-sans" />}>
            across {byTeam.length} teams
          </Stat>
          <Stat label="CPU used" value={`${now.cpu}%`}>
            of allocatable · peak {peak("cpu")}% in 24h
          </Stat>
          <Stat label="Memory used" value={`${now.memory}%`}>
            of allocatable · peak {peak("memory")}% in 24h
          </Stat>
        </div>

        {/* The one chart of the page, wide, beside a ranked list: not a second chart */}
        <div className={cn("grid lg:grid-cols-3", joined)}>
          <div className={cn(cell, "lg:col-span-2")}>
            <CardHeader className={head}>
              <CardTitle>
                Fleet usage <span className={aside}>of allocatable, last 24 hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={usageConfig} className="aspect-auto h-72 w-full">
                <ComposedChart data={usage} margin={{ left: -16, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="dashboard-01-cpu" x1="0" y1="0" x2="0" y2="1">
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
                  <Area dataKey="cpu" type="monotone" stroke="var(--color-cpu)" strokeWidth={1.5} fill="url(#dashboard-01-cpu)" />
                  <ChartLegend content={<ChartLegendContent />} />
                </ComposedChart>
              </ChartContainer>
            </CardContent>
          </div>

          <div className={cn(cell, "gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Services by team <span className={aside}>healthy of all</span>
              </CardTitle>
            </CardHeader>
            <ul className="py-2">
              {byTeam.map((t) => (
                <li key={t.team} className="flex h-8 items-center gap-3 px-4">
                  <span className="w-24 shrink-0 truncate font-mono text-xs">{t.team}</span>
                  <span className="h-1.5 flex-1">
                    <span className="flex h-full overflow-hidden rounded-full bg-muted" style={{ width: `${(t.total / most) * 100}%` }}>
                      <span className="bg-muted-foreground/60" style={{ flexGrow: t.ok }} />
                      <span className="bg-destructive" style={{ flexGrow: t.bad }} />
                    </span>
                  </span>
                  <Ratio ready={t.ok} of={t.total} className="w-10 text-right text-xs" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The last row takes the rest of the page, so no gap shows the line colour */}
        <div className={cn("grid flex-1 lg:grid-cols-2", joined)}>
          <div className={cn(cell, "gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Recent deployments <span className={aside}>{deploys.length} today</span>
              </CardTitle>
              <CardAction className="row-span-1 self-center">
                <Button variant="ghost" size="xs" onClick={() => onOpen("Deployments")}>
                  All deployments
                  <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <ul className="py-2">
              {deploys.map((d) => (
                <li key={d.service} className="flex h-8 items-center gap-3 px-4 text-sm">
                  <span className={cn("size-1.5 shrink-0 rounded-full", toneDot[d.tone])} />
                  <span className="font-mono text-xs whitespace-nowrap">
                    {d.service} <span className="text-muted-foreground">{d.version}</span>
                  </span>
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{d.note}</span>
                  <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
                    {d.by} · {d.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* A list in a cell runs to the cell's edges, its rows 32px */}
          <div className={cn(cell, "gap-0 pb-0")}>
            <CardHeader className={head}>
              <CardTitle>
                Busiest services <span className={aside}>CPU and memory of their limit</span>
              </CardTitle>
              <CardAction className="row-span-1 self-center">
                <Button variant="ghost" size="xs" onClick={() => onOpen("Services")}>
                  All services
                  <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <ul className="py-2">
              {[...services]
                .sort((a, b) => b.cpu - a.cpu)
                .slice(0, 5)
                .map((s) => (
                  <li key={s.name} className="flex h-8 items-center gap-4 px-4">
                    <span className="w-32 shrink-0 truncate font-mono text-xs">{s.name}</span>
                    <UsageBar value={s.cpu} className="flex-1" />
                    <UsageBar value={s.memory} className="flex-1" />
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </Card>
    </>
  )
}

// ---- Services: a table edge to edge ------------------------------------------

const teams = [{ value: "all", label: "All teams" }, ...[...new Set(services.map((s) => s.team))].sort().map((t) => ({ value: t, label: t }))]

// Names and figures in mono; a status as a badge with a dot; ready over desired.
const columns: Array<ColumnDef<Service>> = [
  {
    accessorKey: "name",
    header: ({ column }) => <SortHeader column={column}>Service</SortHeader>,
    cell: ({ row }) => <span className="font-mono text-xs font-medium">{row.original.name}</span>,
  },
  {
    accessorKey: "team",
    header: "Team",
    cell: ({ row }) => <span className="font-mono text-xs text-muted-foreground">{row.original.team}</span>,
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortHeader column={column}>Status</SortHeader>,
    cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge>,
  },
  {
    id: "ready",
    header: "Ready",
    cell: ({ row }) => <Ratio ready={row.original.ready} of={row.original.replicas} className="text-xs" />,
  },
  {
    accessorKey: "cpu",
    header: ({ column }) => <SortHeader column={column}>CPU</SortHeader>,
    cell: ({ row }) => <UsageBar value={row.original.cpu} />,
  },
  {
    accessorKey: "memory",
    header: ({ column }) => <SortHeader column={column}>Memory</SortHeader>,
    cell: ({ row }) => <UsageBar value={row.original.memory} />,
  },
  { accessorKey: "version", header: "Version", cell: ({ row }) => <span className={figure}>{row.original.version}</span> },
  {
    accessorKey: "deployed",
    header: "Deployed",
    cell: ({ row }) => <span className={cn(figure, "text-muted-foreground")}>{row.original.deployed}</span>,
  },
]

function Services() {
  const [team, setTeam] = useState("all")
  const rows = team === "all" ? services : services.filter((s) => s.team === team)

  return (
    <>
      <PageTitle
        title="Services"
        description={`${rows.length} in view · ${rows.filter((s) => s.status !== "Healthy").length} not healthy · busiest first`}
      >
        <Button size="sm">
          <Rocket />
          Deploy
        </Button>
      </PageTitle>
      <ResourceTable
        data={rows}
        columns={columns}
        rowId={(s) => s.name}
        searchText={(s) => `${s.name} ${s.team} ${s.status}`}
        placeholder="Filter services"
        noun="service"
        initialSort={[{ id: "cpu", desc: true }]}
        filters={
          <Select items={teams} value={team} onValueChange={(v) => setTeam(v ?? "all")}>
            <SelectTrigger size="sm" className="w-36 font-mono" aria-label="Team">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {teams.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        }
      />
    </>
  )
}

// ---- A page with nothing yet -------------------------------------------------

function Blank({ title }: { title: string }) {
  return (
    <>
      <PageTitle title={title} description="Nothing here yet" />
      <Card className={cn(panel, "justify-center")}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpen />
            </EmptyMedia>
            <EmptyTitle>No {title.toLowerCase()} to show</EmptyTitle>
            <EmptyDescription>This page is yours to build: a panel of cells, or a table.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    </>
  )
}

// ---- The pages in the frame --------------------------------------------------

const Page = () => {
  const [active, setActive] = useState(home)

  return (
    <Frame active={active} onSelect={setActive} badges={{ Services: failing.length }}>
      {active === "Overview" ? <Overview onOpen={setActive} /> : active === "Services" ? <Services /> : <Blank title={active} />}
    </Frame>
  )
}

export default Page
