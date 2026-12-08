import { Fragment, useEffect, useState } from "react"
import type { CSSProperties } from "react"
import { Link, Outlet, createFileRoute, useLocation, useNavigate } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import {
  BookOpen,
  Boxes,
  Check,
  ChevronRight,
  ChevronsUpDown,
  Container,
  Globe,
  House,
  LayoutDashboard,
  Layers,
  LogOut,
  Moon,
  Network,
  Package,
  Search,
  Server,
  Ship,
  Sun,
  TriangleAlert,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"

import type { NamespaceFilter } from "@/examples/k8s/ui"
import { clusters, deployments, events, namespaces, nodes, pods, services, sonnerId } from "@/examples/k8s/data"
import { NamespaceContext, inNamespace } from "@/examples/k8s/ui"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/k8s")({
  head: () => ({ meta: [{ title: "Fleet · Kubernetes dashboard" }] }),
  component: K8sLayout,
})

type To = NonNullable<LinkProps["to"]>
type NavItem = { title: string; to: To; icon: LucideIcon; badge?: (ns: NamespaceFilter) => number; alert?: boolean }

// Badges count what each page shows for the namespace picked.
const count = (list: Array<{ namespace: string }>) => (ns: NamespaceFilter) => list.filter((x) => inNamespace(ns, x)).length

// On its own at the top, then the sections.
const overview: NavItem = { title: "Overview", to: "/examples/k8s", icon: LayoutDashboard }

const nav: Array<{ label: string; icon: LucideIcon; items: Array<NavItem> }> = [
  {
    label: "Cluster",
    icon: Boxes,
    items: [
      { title: "Nodes", to: "/examples/k8s/nodes", icon: Server, badge: () => nodes.length },
      { title: "Events", to: "/examples/k8s/events", icon: TriangleAlert, badge: (ns) => events.filter((e) => e.type === "Warning" && (e.namespace === "—" || inNamespace(ns, e))).length, alert: true },
    ],
  },
  {
    label: "Workloads",
    icon: Package,
    items: [
      { title: "Pods", to: "/examples/k8s/pods", icon: Container, badge: count(pods) },
      { title: "Deployments", to: "/examples/k8s/deployments", icon: Layers, badge: count(deployments) },
    ],
  },
  {
    label: "Network",
    icon: Globe,
    items: [{ title: "Services", to: "/examples/k8s/services", icon: Network, badge: count(services) }],
  },
]
const allItems = [overview, ...nav.flatMap((g) => g.items)]

const namespaceItems = [{ value: "all", label: "All namespaces" }, ...namespaces.map((ns) => ({ value: ns, label: ns }))]

function isActive(pathname: string, to: string) {
  const path = pathname.replace(/\/$/, "")
  return to === "/examples/k8s" ? path === to : path === to || path.startsWith(`${to}/`)
}

// Collapsed to its rail: 28px buttons, centred in a 48px rail.
const rail = {
  pad: "group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-1",
  button: "group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-1.5!",
}

// The cluster in context, switched from the sidebar's header: the logo alone on the rail.
function ClusterSwitcher({ cluster, onChange }: { cluster: (typeof clusters)[number]; onChange: (c: (typeof clusters)[number]) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuButton className="gap-2 pl-1 data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-0.5!" />}
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Ship className="size-4" />
        </span>
        <span className="font-medium">Fleet</span>
        <span className="truncate font-mono text-xs text-muted-foreground">{cluster.label}</span>
        <ChevronsUpDown className="ml-auto size-3.5! text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Clusters</DropdownMenuLabel>
          {clusters.map((c) => (
            <DropdownMenuItem
              key={c.value}
              onClick={() => {
                onChange(c)
                toast(`Switched context to ${c.label}`, { toasterId: sonnerId, description: "The data stays the demo's." })
              }}
            >
              <Boxes />
              <div className="grid flex-1 leading-tight">
                <span className="font-mono">{c.label}</span>
                <span className="text-xs text-muted-foreground">
                  {c.region} · {c.version}
                </span>
              </div>
              {c.value === cluster.value && <Check />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function UserMenu() {
  const { isMobile } = useSidebar()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuButton className="data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-0.5!" />}
      >
        <Avatar size="sm">
          <AvatarFallback>MK</AvatarFallback>
        </Avatar>
        <span className="truncate font-medium">Mateo Kovač</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" sideOffset={12} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="grid gap-0.5">
            mateo@northwind.dev
            <span className="font-mono text-xs font-normal text-muted-foreground">cluster-admin</span>
          </DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
            Toggle theme
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link to="/docs" />}>
            <BookOpen />
            Component docs
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => toast("Signed out (demo)", { toasterId: sonnerId })}>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function K8sLayout() {
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()
  const [namespace, setNamespace] = useState<NamespaceFilter>("all")
  const [cluster, setCluster] = useState(clusters[0])
  const [paletteOpen, setPaletteOpen] = useState(false)
  const current = [...allItems].reverse().find((item) => isActive(pathname, item.to))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <NamespaceContext.Provider value={{ namespace, setNamespace }}>
      {/* The DevOps console's frame: a near-black sidebar set to the variable here, so the
          cell headers on the pages, which read --sidebar too, stay the same colour */}
      <SidebarProvider className="dark:[--sidebar:#0f0f10]" style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" } as CSSProperties}>
        {/* Set off from the page by its border; collapses to a rail of icons */}
        <Sidebar collapsible="icon">
          {/* 48px open or on the rail, so its separator meets the page header's line */}
          <SidebarHeader className={cn(rail.pad, "group-data-[collapsible=icon]:py-2")}>
            <SidebarMenu>
              <SidebarMenuItem>
                <ClusterSwitcher cluster={cluster} onChange={setCluster} />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          {/* Runs to the border, in line with the page header's */}
          <SidebarSeparator className="mx-0" />

          <SidebarContent>
            {/* Open: sections that fold away, their pages on a line from the section icon */}
            <SidebarGroup className="group-data-[collapsible=icon]:hidden">
              <SidebarMenu className="gap-0.5">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={isActive(pathname, overview.to)}
                    render={<Link to={overview.to} />}
                    className="h-8 gap-2 rounded-lg px-2 font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-primary/10 data-active:text-primary"
                  >
                    <overview.icon />
                    <span>{overview.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                {nav.map((section) => (
                  <Collapsible key={section.label} defaultOpen render={<SidebarMenuItem />}>
                    <CollapsibleTrigger
                      render={
                        <SidebarMenuButton className="h-8 gap-2 rounded-lg px-2 font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-panel-open:text-foreground" />
                      }
                    >
                      <section.icon />
                      <span>{section.label}</span>
                      <ChevronRight className="ml-auto size-3.5! transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
                      <SidebarMenuSub className="mx-0 ml-[14.5px] gap-0 border-border py-0 pr-0 pb-0.5 pl-2">
                        {section.items.map((item) => {
                          const badge = item.badge?.(namespace)
                          return (
                            <SidebarMenuSubItem key={item.to}>
                              <SidebarMenuSubButton
                                isActive={isActive(pathname, item.to)}
                                render={<Link to={item.to} />}
                                className="h-7 gap-2 px-2 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-primary/10 data-active:font-medium data-active:text-primary [&>svg]:size-3.5 [&>svg]:text-current"
                              >
                                <item.icon />
                                <span className="flex-1">{item.title}</span>
                                {!!badge && (
                                  <span className={cn("font-mono text-xs tabular-nums", item.alert ? "text-destructive" : "text-muted-foreground")}>{badge}</span>
                                )}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            {/* On the rail: every page as an icon, the sections set apart by separators */}
            {[{ label: "Overview", items: [overview] }, ...nav].map((section, i) => (
              <Fragment key={section.label}>
                {i > 0 && <SidebarSeparator className="hidden group-data-[collapsible=icon]:block" />}
                <SidebarGroup className="hidden px-1.5 py-1.5 group-data-[collapsible=icon]:flex">
                  <SidebarMenu className="items-center gap-0.5">
                    {section.items.map((item) => (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton
                          tooltip={item.title}
                          isActive={isActive(pathname, item.to)}
                          className={rail.button}
                          render={<Link to={item.to} />}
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

        {/* The near-black page, as a variable so the sticky header follows */}
        <SidebarInset className="min-w-0 dark:[--background:#0a0a0a]">
          {/* As tall as the sidebar's header */}
          <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
            <SidebarTrigger className="-ml-1 md:hidden" />
            <Separator orientation="vertical" className="mr-1 h-4! self-center! md:hidden" />
            {/* Breadcrumb 02: the cluster with the home icon, slashes between */}
            <Breadcrumb className="hidden min-w-0 md:block">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    render={<Link to="/examples/k8s" activeOptions={{ exact: true }} />}
                    className="flex items-center gap-2 font-mono"
                  >
                    <House className="size-4" />
                    {cluster.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator> / </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <span className="font-mono">{namespace === "all" ? "all namespaces" : namespace}</span>
                </BreadcrumbItem>
                {current && (
                  <>
                    <BreadcrumbSeparator> / </BreadcrumbSeparator>
                    <BreadcrumbItem>
                      <BreadcrumbPage>{current.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>

            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="w-9 justify-start text-muted-foreground sm:w-56"
                onClick={() => setPaletteOpen(true)}
                aria-label="Search resources"
              >
                <Search />
                <span className="hidden sm:inline">Search</span>
                <KbdGroup className="ml-auto hidden sm:inline-flex">
                  <Kbd>Ctrl</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </Button>
              <Select items={namespaceItems} value={namespace} onValueChange={(v) => setNamespace(v ?? "all")}>
                <SelectTrigger size="sm" className="w-40 font-mono" aria-label="Namespace">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="all">All namespaces</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Namespaces</SelectLabel>
                    {namespaces.map((ns) => (
                      <SelectItem key={ns} value={ns} className="font-mono">
                        {ns}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Toggle theme"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              >
                <Sun className="hidden dark:block" />
                <Moon className="dark:hidden" />
              </Button>
            </div>
          </header>

          {/* Every page runs edge to edge: a padded title, then one card split into cells */}
          <div className="flex min-w-0 flex-1 flex-col">
            <Outlet />
          </div>
        </SidebarInset>

        <Palette open={paletteOpen} onOpenChange={setPaletteOpen} setNamespace={setNamespace} />
        <SonnerToaster id={sonnerId} position="bottom-right" richColors />
      </SidebarProvider>
    </NamespaceContext.Provider>
  )
}

// ⌘K: jump to a page or straight to a resource's sheet.
function Palette({
  open,
  onOpenChange,
  setNamespace,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  setNamespace: (ns: NamespaceFilter) => void
}) {
  const navigate = useNavigate()
  const go = (to: To, name?: string) => {
    onOpenChange(false)
    void navigate({ to, search: name ? { open: name } : {} })
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search the cluster" description="Pages, workloads, nodes and services.">
      <Command>
        <CommandInput placeholder="Search the cluster" />
        <CommandList>
          <CommandEmpty>No resource by that name.</CommandEmpty>
          <CommandGroup heading="Pages">
            {allItems.map((item) => (
              <CommandItem key={item.to} value={`page ${item.title}`} onSelect={() => go(item.to)}>
                <item.icon />
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Namespaces">
            {namespaces.map((ns) => (
              <CommandItem
                key={ns}
                value={`namespace ${ns}`}
                onSelect={() => {
                  setNamespace(ns)
                  onOpenChange(false)
                }}
              >
                <Boxes />
                <span className="font-mono">{ns}</span>
                <CommandShortcut>switch</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Deployments">
            {deployments.map((d) => (
              <CommandItem key={d.name} value={`deployment ${d.namespace}/${d.name}`} onSelect={() => go("/examples/k8s/deployments", d.name)}>
                <Layers />
                <span className="font-mono">{d.name}</span>
                <CommandShortcut>{d.namespace}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Nodes">
            {nodes.map((n) => (
              <CommandItem key={n.name} value={`node ${n.name}`} onSelect={() => go("/examples/k8s/nodes", n.name)}>
                <Server />
                <span className="font-mono">{n.name}</span>
                <CommandShortcut>{n.status}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Services">
            {services.map((s) => (
              <CommandItem key={`${s.namespace}/${s.name}`} value={`service ${s.namespace}/${s.name}`} onSelect={() => go("/examples/k8s/services", s.name)}>
                <Network />
                <span className="font-mono">{s.name}</span>
                <CommandShortcut>{s.namespace}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Pods">
            {pods.map((p) => (
              <CommandItem key={p.name} value={`pod ${p.namespace}/${p.name}`} onSelect={() => go("/examples/k8s/pods", p.name)}>
                <Container />
                <span className="truncate font-mono">{p.name}</span>
                <CommandShortcut>{p.status}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
