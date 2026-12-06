import { useState } from "react"
import { Link, Outlet, createFileRoute, useLocation } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BookOpen,
  Boxes,
  ChevronsUpDown,
  CloudCog,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Moon,
  Rocket,
  ScrollText,
  Server,
  Settings,
  Siren,
  Sun,
  UserRound,
  Users,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast as sonner } from "sonner"

import type { Env } from "@/examples/devops/data"
import { environments, healthDot, incidents, sonnerId, ticker } from "@/examples/devops/data"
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
import { Toaster } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/devops")({
  head: () => ({ meta: [{ title: "Nimbus Ops · DevOps console" }] }),
  component: DevopsLayout,
})

const openIncidents = incidents.filter((i) => i.status !== "resolved").length

type NavItem = { title: string; to: NonNullable<LinkProps["to"]>; icon: LucideIcon; badge?: number }

const nav: Array<{ label: string; items: Array<NavItem> }> = [
  {
    label: "Monitor",
    items: [
      { title: "Overview", to: "/examples/devops", icon: LayoutDashboard },
      { title: "Services", to: "/examples/devops/services", icon: Boxes },
      { title: "Metrics", to: "/examples/devops/metrics", icon: Activity },
      { title: "Logs", to: "/examples/devops/logs", icon: ScrollText },
    ],
  },
  {
    label: "Operate",
    items: [
      { title: "Deployments", to: "/examples/devops/deployments", icon: Rocket },
      { title: "Incidents", to: "/examples/devops/incidents", icon: Siren, badge: openIncidents },
      { title: "Infrastructure", to: "/examples/devops/infrastructure", icon: Server },
      { title: "On-call", to: "/examples/devops/on-call", icon: Users },
    ],
  },
  {
    label: "Configure",
    items: [{ title: "Settings", to: "/examples/devops/settings", icon: Settings }],
  },
]

const allItems = nav.flatMap((g) => g.items)

function isActive(pathname: string, to: string) {
  const path = pathname.replace(/\/$/, "")
  return to === "/examples/devops" ? path === to : path === to || path.startsWith(`${to}/`)
}

function DevopsLayout() {
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()
  const [env, setEnv] = useState<Env>("production")
  const current = [...allItems].reverse().find((item) => isActive(pathname, item.to))

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        {/* On the page background, on desktop and in the phone's sheet */}
        <div className="flex min-h-0 flex-1 flex-col bg-background">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" render={<Link to="/examples/devops" />}>
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <CloudCog className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left leading-tight">
                    <span className="truncate font-semibold">Nimbus Ops</span>
                    <span className="truncate text-xs text-muted-foreground">DevOps console</span>
                  </div>
                </SidebarMenuButton>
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
                        <SidebarMenuButton
                          tooltip={item.title}
                          isActive={isActive(pathname, item.to)}
                          render={<Link to={item.to} />}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {!!item.badge && (
                          <SidebarMenuBadge className="bg-destructive/10 text-destructive">{item.badge}</SidebarMenuBadge>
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
                      <AvatarFallback className="rounded-lg">PN</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">Priya Nair</span>
                      <span className="truncate text-xs text-muted-foreground">SRE · on call</span>
                    </div>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent side="top" align="start" className="w-56">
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
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => sonner("Signed out (demo)", { toasterId: sonnerId })}
                    >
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
          <Breadcrumb className="hidden sm:block">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link to="/examples/devops" />}>Nimbus Ops</BreadcrumbLink>
              </BreadcrumbItem>
              {current && current.to !== "/examples/devops" && (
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

        <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 md:p-6">
          <Outlet />
        </div>
      </SidebarInset>

      <SonnerToaster id={sonnerId} position="bottom-right" richColors />
      <Toaster position="top-right" />
    </SidebarProvider>
  )
}
