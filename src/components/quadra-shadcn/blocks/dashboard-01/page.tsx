// The frame of an app or a dashboard, and two pages in it. A bordered sidebar, 224px
// wide, of sections that fold away, collapsing to a 48px rail of icons; a 48px header
// with the breadcrumb; pages that run edge to edge: a padded title, then either one
// card split into ruled cells (Overview) or a table of one-line 32px rows (Services).
// Colour marks only what is not healthy. The navigation here is state; give each item
// your router's link in `render`.
import { Fragment, useState } from "react"
import type { CSSProperties } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  ArrowRight,
  Boxes,
  ChevronRight,
  CloudCog,
  FolderOpen,
  Gauge,
  House,
  LayoutDashboard,
  LogOut,
  Moon,
  Rocket,
  ScrollText,
  Settings,
  Siren,
  SlidersHorizontal,
  Sun,
  TriangleAlert,
  UserRound,
  Wrench,
} from "lucide-react"
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { deploys, services, statusTone, usage } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Kbd } from "@/components/ui/kbd"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// ---- Navigation --------------------------------------------------------------

type NavItem = { title: string; icon: LucideIcon; badge?: number }

// On its own at the top, then the sections.
const overview: NavItem = { title: "Overview", icon: LayoutDashboard }
const failing = services.filter((s) => s.status === "Degraded" || s.status === "Down")

const nav: Array<{ label: string; icon: LucideIcon; items: Array<NavItem> }> = [
  {
    label: "Monitor",
    icon: Gauge,
    items: [
      { title: "Services", icon: Boxes, badge: failing.length },
      { title: "Metrics", icon: Activity },
      { title: "Logs", icon: ScrollText },
    ],
  },
  {
    label: "Operate",
    icon: Wrench,
    items: [
      { title: "Deployments", icon: Rocket },
      { title: "Incidents", icon: Siren },
    ],
  },
  { label: "Configure", icon: SlidersHorizontal, items: [{ title: "Settings", icon: Settings }] },
]

// Collapsed to its rail: 28px buttons, centred in a 48px rail.
const rail = {
  pad: "group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-1",
  button: "group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-1.5!",
}
// A row of the open sidebar: 32px for a section or a page on its own, 28px for a page
// in a section. Quiet until hovered; the active page in the primary colour.
const row = "gap-2 px-2 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-primary/10 data-active:text-primary"

// The page's own theme: the .dark class on <html>. Use your theme provider instead.
const toggleDark = () => document.documentElement.classList.toggle("dark")

// The whole row at the foot opens the account menu beside the sidebar.
function UserMenu() {
  const { isMobile } = useSidebar()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuButton className="data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-0.5!" />}
      >
        <Avatar size="sm">
          <AvatarFallback>PN</AvatarFallback>
        </Avatar>
        <span className="truncate font-medium">Priya Nair</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" sideOffset={12} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>priya@quadra-shadcn.com</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserRound />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={toggleDark}>
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
            Toggle theme
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AppSidebar({ active, onSelect }: { active: string; onSelect: (title: string) => void }) {
  return (
    // Set off from the page by its border; collapses to a rail of icons
    <Sidebar collapsible="icon">
      {/* 48px open or on the rail, so its separator meets the page header's line */}
      <SidebarHeader className={cn(rail.pad, "group-data-[collapsible=icon]:py-2")}>
        <a
          href="#"
          className="flex h-8 min-w-0 items-center gap-2 pl-1 group-data-[collapsible=icon]:pl-0"
          onClick={() => onSelect(overview.title)}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <CloudCog className="size-4" />
          </span>
          <span className="truncate font-medium group-data-[collapsible=icon]:hidden">Relay</span>
        </a>
      </SidebarHeader>

      {/* Runs to the border, in line with the page header's */}
      <SidebarSeparator className="mx-0" />

      <SidebarContent>
        {/* Open: sections that fold away, their pages on a line from the section icon */}
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarMenu className="gap-0.5">
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={active === overview.title}
                render={<a href="#" />}
                onClick={() => onSelect(overview.title)}
                className={cn(row, "h-8 rounded-lg font-medium")}
              >
                <overview.icon />
                <span>{overview.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            {nav.map((section) => (
              <Collapsible key={section.label} defaultOpen render={<SidebarMenuItem />}>
                <CollapsibleTrigger
                  render={<SidebarMenuButton className={cn(row, "h-8 rounded-lg font-medium data-panel-open:text-foreground")} />}
                >
                  <section.icon />
                  <span>{section.label}</span>
                  <ChevronRight className="ml-auto size-3.5! transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
                </CollapsibleTrigger>
                <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
                  <SidebarMenuSub className="mx-0 ml-[14.5px] gap-0 border-border py-0 pr-0 pb-0.5 pl-2">
                    {section.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton
                          isActive={active === item.title}
                          render={<a href="#" />}
                          onClick={() => onSelect(item.title)}
                          className={cn(row, "h-7 data-active:font-medium [&>svg]:size-3.5 [&>svg]:text-current")}
                        >
                          <item.icon />
                          <span className="flex-1">{item.title}</span>
                          {/* A count is mono text, red because it counts faults */}
                          {!!item.badge && <span className="font-mono text-xs text-destructive tabular-nums">{item.badge}</span>}
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* On the rail: every page as an icon, the sections set apart by separators */}
        {[{ label: overview.title, items: [overview] }, ...nav].map((section, i) => (
          <Fragment key={section.label}>
            {i > 0 && <SidebarSeparator className="hidden group-data-[collapsible=icon]:block" />}
            <SidebarGroup className="hidden px-1.5 py-1.5 group-data-[collapsible=icon]:flex">
              <SidebarMenu className="items-center gap-0.5">
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={active === item.title}
                      className={rail.button}
                      render={<a href="#" />}
                      onClick={() => onSelect(item.title)}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </Fragment>
        ))}
      </SidebarContent>

      <SidebarFooter className={rail.pad}>
        <UserMenu />
      </SidebarFooter>

      {/* The toggle under the user, ruled off and to the right (centred on the rail) */}
      <SidebarSeparator className="mx-0" />
      <SidebarFooter className={cn("items-end", rail.pad)}>
        <Tooltip>
          <TooltipTrigger render={<SidebarTrigger className="text-muted-foreground" />} />
          <TooltipContent side="right">
            Toggle sidebar <Kbd>Ctrl B</Kbd>
          </TooltipContent>
        </Tooltip>
      </SidebarFooter>
    </Sidebar>
  )
}

// ---- Overview: one card split into cells -------------------------------------

// The series that leads is in the primary; the other is a neutral line. The only other
// colours on the chart are the two thresholds a usage bar turns at.
const usageConfig = {
  cpu: { label: "CPU", color: "var(--primary)" },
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

// ---- The frame ---------------------------------------------------------------

const Page = () => {
  const [active, setActive] = useState(overview.title)

  return (
    <SidebarProvider style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" } as CSSProperties}>
      <AppSidebar active={active} onSelect={setActive} />

      <SidebarInset className="min-w-0">
        {/* As tall as the sidebar's header */}
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1 md:hidden" />
          <Separator orientation="vertical" className="mr-1 h-4! self-center! md:hidden" />
          {/* Home with its icon, slashes between */}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<a href="#" />} onClick={() => setActive(overview.title)} className="flex items-center gap-2">
                  <House className="size-4" />
                  Relay
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator> / </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>{active}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon-sm" aria-label="Toggle theme" onClick={toggleDark}>
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </Button>
          </div>
        </header>

        {/* Every page runs edge to edge: a padded title, then a panel or a table */}
        <div className="flex min-w-0 flex-1 flex-col">
          {active === "Overview" ? <Overview onOpen={setActive} /> : active === "Services" ? <Services /> : <Blank title={active} />}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default Page
