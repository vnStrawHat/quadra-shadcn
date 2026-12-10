// The frame of an app or a dashboard: a bordered sidebar, 224px wide, of sections that
// fold away, collapsing to a 48px rail of icons, and a 48px header with the breadcrumb.
// Pages go in as children and run edge to edge. The navigation here is state; give
// each item your router's link in `render`.
import { Fragment } from "react"
import type { CSSProperties, ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Boxes,
  ChevronRight,
  CloudCog,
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
  UserRound,
  Wrench,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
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

type NavItem = { title: string; icon: LucideIcon }

// On its own at the top, then the sections.
const overview: NavItem = { title: "Overview", icon: LayoutDashboard }

const nav: Array<{ label: string; icon: LucideIcon; items: Array<NavItem> }> = [
  {
    label: "Monitor",
    icon: Gauge,
    items: [
      { title: "Services", icon: Boxes },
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
const row = "gap-2 px-2 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-(--primary-ink,var(--primary))/10 data-active:text-(--primary-ink,var(--primary))"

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

function AppSidebar({ active, onSelect: select, badges = {} }: { active: string; onSelect: (title: string) => void; badges?: Record<string, number> }) {
  // On a phone the sidebar is a sheet over the page: picking a page closes it. With a
  // router, close it when the path changes instead.
  const { setOpenMobile } = useSidebar()
  const onSelect = (title: string) => {
    select(title)
    setOpenMobile(false)
  }

  return (
    // Set off from the page by its border; collapses to a rail of icons
    <Sidebar collapsible="icon">
      {/* 47px and its separator, open or on the rail: the separator is the page header's 48th pixel */}
      <SidebarHeader className={cn(rail.pad, "h-[47px] justify-center py-0 group-data-[collapsible=icon]:py-0")}>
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
          <SidebarMenu className="gap-0.5" aria-label="Main">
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
                          {!!badges[item.title] && (
                          <span className="font-mono text-xs text-destructive tabular-nums">{badges[item.title]}</span>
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

      {/* The toggle under the user, to the right (centred on the rail): 40px under its
          separator, which meets the upper rule of a list's foot at the window's bottom */}
      <SidebarSeparator className="mx-0" />
      <SidebarFooter className={cn("items-end", rail.pad, "h-10 justify-center py-0 group-data-[collapsible=icon]:py-0")}>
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

// ---- The frame ---------------------------------------------------------------

// The page the logo and the breadcrumb's first item lead to.
export const home = overview.title

export function Frame({
  active,
  onSelect,
  badges,
  children,
}: {
  // The title of the page in view, which the sidebar marks and the breadcrumb names.
  active: string
  onSelect: (title: string) => void
  // Counts beside pages in the sidebar, by title: red mono text, for what needs attention.
  badges?: Record<string, number>
  children: ReactNode
}) {
  return (
    <SidebarProvider style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" } as CSSProperties}>
      <AppSidebar active={active} onSelect={onSelect} badges={badges} />

      <SidebarInset className="min-w-0">
        {/* As tall as the sidebar's header */}
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1 md:hidden" />
          <Separator orientation="vertical" className="mr-1 h-4! self-center! md:hidden" />
          {/* Home with its icon, slashes between */}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<a href="#" />} onClick={() => onSelect(home)} className="flex items-center gap-2">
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
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
