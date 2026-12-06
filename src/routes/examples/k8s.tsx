import { useEffect, useState } from "react"
import { Link, Outlet, createFileRoute, useLocation, useNavigate } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import {
  BookOpen,
  Boxes,
  Check,
  ChevronsUpDown,
  Container,
  LayoutDashboard,
  Layers,
  LogOut,
  Moon,
  Network,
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
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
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
const nav: Array<{ label: string; items: Array<NavItem> }> = [
  {
    label: "Cluster",
    items: [
      { title: "Overview", to: "/examples/k8s", icon: LayoutDashboard },
      { title: "Nodes", to: "/examples/k8s/nodes", icon: Server, badge: () => nodes.length },
      { title: "Events", to: "/examples/k8s/events", icon: TriangleAlert, badge: (ns) => events.filter((e) => e.type === "Warning" && (e.namespace === "—" || inNamespace(ns, e))).length, alert: true },
    ],
  },
  {
    label: "Workloads",
    items: [
      { title: "Pods", to: "/examples/k8s/pods", icon: Container, badge: count(pods) },
      { title: "Deployments", to: "/examples/k8s/deployments", icon: Layers, badge: count(deployments) },
    ],
  },
  {
    label: "Network",
    items: [{ title: "Services", to: "/examples/k8s/services", icon: Network, badge: count(services) }],
  },
]
const allItems = nav.flatMap((g) => g.items)

const namespaceItems = [{ value: "all", label: "All namespaces" }, ...namespaces.map((ns) => ({ value: ns, label: ns }))]

function isActive(pathname: string, to: string) {
  const path = pathname.replace(/\/$/, "")
  return to === "/examples/k8s" ? path === to : path === to || path.startsWith(`${to}/`)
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
      <SidebarProvider>
        <Sidebar collapsible="icon">
          {/* On the page background, on desktop and in the phone's sheet */}
          <div className="flex min-h-0 flex-1 flex-col bg-background">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                      <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Ship className="size-4" />
                      </div>
                      <div className="grid flex-1 text-left leading-tight">
                        <span className="truncate font-semibold">Fleet</span>
                        <span className="truncate font-mono text-xs text-muted-foreground">{cluster.label}</span>
                      </div>
                      <ChevronsUpDown className="ml-auto size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-64">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>Clusters</DropdownMenuLabel>
                        {clusters.map((c) => (
                          <DropdownMenuItem
                            key={c.value}
                            onClick={() => {
                              setCluster(c)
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
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              {nav.map((group) => (
                <SidebarGroup key={group.label}>
                  <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.to}>
                          <SidebarMenuButton tooltip={item.title} isActive={isActive(pathname, item.to)} render={<Link to={item.to} />}>
                            <item.icon />
                            <span>{item.title}</span>
                          </SidebarMenuButton>
                          {!!item.badge?.(namespace) && (
                            <SidebarMenuBadge className={item.alert ? "bg-destructive/10 text-destructive" : undefined}>
                              {item.badge(namespace)}
                            </SidebarMenuBadge>
                          )}
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                      <Avatar className="size-8 rounded-lg">
                        <AvatarFallback className="rounded-lg">MK</AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-medium">Mateo Kovač</span>
                        <span className="truncate text-xs text-muted-foreground">cluster-admin</span>
                      </div>
                      <ChevronsUpDown className="ml-auto size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="top" align="start" className="w-56">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>mateo@northwind.dev</DropdownMenuLabel>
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
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </div>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="min-w-0">
          <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
            <Tooltip>
              <TooltipTrigger render={<SidebarTrigger className="-ml-1" />} />
              <TooltipContent>
                Toggle sidebar <Kbd>Ctrl B</Kbd>
              </TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="mr-1 h-4! self-center!" />
            <Breadcrumb className="hidden min-w-0 md:block">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink className="font-mono" render={<Link to="/examples/k8s" />}>
                    {cluster.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <span className="font-mono">{namespace === "all" ? "all namespaces" : namespace}</span>
                </BreadcrumbItem>
                {current && (
                  <>
                    <BreadcrumbSeparator />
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
                <span className="hidden sm:inline">Search resources…</span>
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

          <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 md:p-6">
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
        <CommandInput placeholder="Search pods, deployments, nodes, services…" />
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
