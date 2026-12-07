import { Fragment, useState } from "react"
import type { CSSProperties } from "react"
import { Link, Outlet, createFileRoute, useLocation } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BookOpen,
  Boxes,
  ChevronRight,
  CloudCog,
  Gauge,
  House,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Moon,
  Rocket,
  ScrollText,
  Server,
  Settings,
  Siren,
  SlidersHorizontal,
  Sun,
  UserRound,
  Users,
  Wrench,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast as sonner } from "sonner"

import type { Env } from "@/examples/devops/data"
import { environments, healthDot, incidents, sonnerId, ticker } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { Marquee } from "@/components/ui/marquee"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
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
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Toaster } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/devops")({
  head: () => ({ meta: [{ title: "Nimbus Ops · DevOps console" }] }),
  component: DevopsLayout,
})

const openIncidents = incidents.filter((i) => i.status !== "resolved").length

type NavItem = { title: string; to: NonNullable<LinkProps["to"]>; icon: LucideIcon; badge?: number }

// On its own at the top, then the sections.
const overview: NavItem = { title: "Overview", to: "/examples/devops", icon: LayoutDashboard }

const nav: Array<{ label: string; icon: LucideIcon; items: Array<NavItem> }> = [
  {
    label: "Monitor",
    icon: Gauge,
    items: [
      { title: "Services", to: "/examples/devops/services", icon: Boxes },
      { title: "Metrics", to: "/examples/devops/metrics", icon: Activity },
      { title: "Logs", to: "/examples/devops/logs", icon: ScrollText },
    ],
  },
  {
    label: "Operate",
    icon: Wrench,
    items: [
      { title: "Deployments", to: "/examples/devops/deployments", icon: Rocket },
      { title: "Incidents", to: "/examples/devops/incidents", icon: Siren, badge: openIncidents },
      { title: "Infrastructure", to: "/examples/devops/infrastructure", icon: Server },
      { title: "On-call", to: "/examples/devops/on-call", icon: Users },
    ],
  },
  {
    label: "Configure",
    icon: SlidersHorizontal,
    items: [{ title: "Settings", to: "/examples/devops/settings", icon: Settings }],
  },
]

const allItems = [overview, ...nav.flatMap((g) => g.items)]

function isActive(pathname: string, to: string) {
  const path = pathname.replace(/\/$/, "")
  return to === "/examples/devops" ? path === to : path === to || path.startsWith(`${to}/`)
}

// Collapsed to its rail: 28px buttons, centred in a 48px rail.
const rail = {
  pad: "group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-1",
  button: "group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-1.5!",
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
          <AvatarFallback>PN</AvatarFallback>
        </Avatar>
        <span className="truncate font-medium">Priya Nair</span>
        <span className="ml-auto truncate text-xs text-muted-foreground">SRE · on call</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" sideOffset={12} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>priya@nimbus.dev</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserRound />
            Profile
          </DropdownMenuItem>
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
        <DropdownMenuItem variant="destructive" onClick={() => sonner("Signed out (demo)", { toasterId: sonnerId })}>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function DevopsLayout() {
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()
  const [env, setEnv] = useState<Env>("production")
  const current = [...allItems].reverse().find((item) => isActive(pathname, item.to))
  // A page below its menu item, such as a service: the rest of the path, after a slash
  const detail = current && current.to !== overview.to ? pathname.replace(/\/$/, "").slice(current.to.length + 1) : ""

  return (
    // Sidebar Bordered's dark sidebar colour, set here rather than on the Sidebar so the
    // cell headers on the pages, which read --sidebar too, stay the same colour
    <SidebarProvider className="dark:[--sidebar:#0f0f10]" style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" } as CSSProperties}>
      {/* Set off from the page by its border; collapses to a rail of icons */}
      <Sidebar collapsible="icon">
        {/* 48px open or on the rail, so its separator meets the page header's line */}
        <SidebarHeader className={cn(rail.pad, "group-data-[collapsible=icon]:py-2")}>
          <Link to="/examples/devops" className="flex h-8 min-w-0 items-center gap-2 pl-1 group-data-[collapsible=icon]:pl-0">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <CloudCog className="size-4" />
            </span>
            <span className="truncate font-semibold group-data-[collapsible=icon]:hidden">Nimbus Ops</span>
          </Link>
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
                      {section.items.map((item) => (
                        <SidebarMenuSubItem key={item.to}>
                          <SidebarMenuSubButton
                            isActive={isActive(pathname, item.to)}
                            render={<Link to={item.to} />}
                            className="h-7 gap-2 px-2 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-primary/10 data-active:font-medium data-active:text-primary [&>svg]:size-3.5 [&>svg]:text-current"
                          >
                            <item.icon />
                            <span className="flex-1">{item.title}</span>
                            {!!item.badge && (
                              <Badge variant="destructive" className="h-4 min-w-4 px-1 text-[10px] font-semibold">
                                {item.badge}
                              </Badge>
                            )}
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

      {/* Sidebar Bordered's dark page colour, as a variable so the sticky header follows */}
      <SidebarInset className="min-w-0 dark:[--background:#0a0a0a]">
        {/* As tall as the sidebar's header */}
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1 md:hidden" />
          <Separator orientation="vertical" className="mr-1 h-4! self-center! md:hidden" />
          {/* Breadcrumb 02: home with its icon, slashes between */}
          <Breadcrumb className="hidden sm:block">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  render={<Link to="/examples/devops" activeOptions={{ exact: true }} />}
                  className="flex items-center gap-2"
                >
                  <House className="size-4" />
                  Nimbus Ops
                </BreadcrumbLink>
              </BreadcrumbItem>
              {current && (
                <>
                  <BreadcrumbSeparator> / </BreadcrumbSeparator>
                  <BreadcrumbItem>
                    {detail ? (
                      <BreadcrumbLink render={<Link to={current.to} activeOptions={{ exact: true }} />}>{current.title}</BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage>{current.title}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                </>
              )}
              {detail && (
                <>
                  <BreadcrumbSeparator> / </BreadcrumbSeparator>
                  <BreadcrumbItem>
                    <BreadcrumbPage>{detail}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>

          <div className="ml-auto flex items-center gap-2">
            <NavigationMenu align="end" className="hidden md:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-8">Resources</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-80 gap-1 p-1">
                      <li>
                        <NavigationMenuLink render={<Link to="/docs" />} className="items-start">
                          <BookOpen className="mt-0.5" />
                          <div>
                            <div className="font-medium">Component docs</div>
                            <p className="text-xs text-muted-foreground">Every ui primitive this console is built from.</p>
                          </div>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink render={<Link to="/examples/devops/incidents" />} className="items-start">
                          <LifeBuoy className="mt-0.5" />
                          <div>
                            <div className="font-medium">Runbooks</div>
                            <p className="text-xs text-muted-foreground">Incident response and postmortem templates.</p>
                          </div>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink render={<Link to="/examples/iam" />} className="items-start">
                          <Users className="mt-0.5" />
                          <div>
                            <div className="font-medium">IAM admin</div>
                            <p className="text-xs text-muted-foreground">The sibling example: users, roles and policies.</p>
                          </div>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Select
              items={environments}
              value={env}
              onValueChange={(value) => {
                if (!value) return
                setEnv(value)
                sonner.info(`Switched to ${value}`, { toasterId: sonnerId })
              }}
            >
              <SelectTrigger size="sm" className="w-36" aria-label="Environment">
                <span
                  className={cn(
                    "size-2 rounded-full",
                    env === "production" ? "bg-red-500" : env === "staging" ? "bg-amber-500" : "bg-emerald-500",
                  )}
                />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {environments.map((e) => (
                    <SelectItem key={e.value} value={e.value}>
                      {e.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/docs" />}>
              <BookOpen />
              <span className="hidden sm:inline">Docs</span>
            </Button>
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

        <div className="border-b bg-muted/30">
          <Marquee pauseOnHover className="py-1.5 [--duration:50s]">
            {ticker.map((t) => (
              <div key={t.label} className="flex items-center gap-2 text-xs whitespace-nowrap">
                <span className={cn("size-1.5 rounded-full", healthDot[t.health])} />
                <span className="font-medium">{t.label}</span>
                <span className="text-muted-foreground">{t.value}</span>
              </div>
            ))}
          </Marquee>
        </div>

        {/* Every page runs edge to edge: a padded title, then one card split into cells */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Outlet />
        </div>
      </SidebarInset>

      <SonnerToaster id={sonnerId} position="bottom-right" richColors />
      <Toaster position="top-right" />
    </SidebarProvider>
  )
}
