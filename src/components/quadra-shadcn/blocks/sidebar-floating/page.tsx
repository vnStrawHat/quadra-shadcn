// A floating sidebar that collapses to icons: team switcher, nested groups that open
// in place, and the signed-in user's menu at the foot. Ctrl/⌘ B or the rail toggles it.
import { useState } from "react"
import {
  BadgeCheck,
  Bell,
  BookOpen,
  ChartNoAxesCombined,
  ChevronRight,
  ChevronsUpDown,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings2,
  Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

type NavItem = {
  title: string
  icon: LucideIcon
  children?: Array<string>
}

const teams = [
  { name: "Northwind", plan: "Enterprise", initials: "NW", color: "bg-blue-500" },
  { name: "Acme Labs", plan: "Pro", initials: "AL", color: "bg-emerald-500" },
  { name: "Side Project", plan: "Free", initials: "SP", color: "bg-orange-500" },
]

const groups: Array<{ label: string; items: Array<NavItem> }> = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", icon: LayoutDashboard },
      {
        title: "Projects",
        icon: FolderKanban,
        children: ["Active", "Backlog", "Archived"],
      },
      {
        title: "Reports",
        icon: ChartNoAxesCombined,
        children: ["Revenue", "Retention", "Funnels"],
      },
    ],
  },
  {
    label: "Organization",
    items: [
      { title: "Members", icon: Users },
      { title: "Docs", icon: BookOpen, children: ["Guides", "API", "Changelog"] },
      {
        title: "Settings",
        icon: Settings2,
        children: ["General", "Billing", "Integrations"],
      },
    ],
  },
]

const itemClass = "h-9 rounded-xl px-3 text-sm font-medium"

function TeamSwitcher() {
  const [team, setTeam] = useState(teams[0])
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="rounded-xl data-popup-open:bg-sidebar-accent"
              />
            }
          >
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold text-white ${team.color}`}
            >
              {team.initials}
            </span>
            <span className="grid flex-1 text-left leading-tight">
              <span className="truncate font-semibold">{team.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {team.plan}
              </span>
            </span>
            <ChevronsUpDown className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-xl"
            side={isMobile ? "bottom" : "right"}
            align="start"
            sideOffset={8}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>Teams</DropdownMenuLabel>
              {teams.map((t, i) => (
                <DropdownMenuItem
                  key={t.name}
                  onClick={() => setTeam(t)}
                  className="gap-2"
                >
                  <span
                    className={`flex size-6 items-center justify-center rounded-md text-[10px] font-semibold text-white ${t.color}`}
                  >
                    {t.initials}
                  </span>
                  {t.name}
                  <DropdownMenuShortcut>⌘{i + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2">
              <Plus />
              Add team
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function UserMenu() {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="rounded-xl data-popup-open:bg-sidebar-accent"
              />
            }
          >
            <Avatar className="size-8 rounded-lg">
              <AvatarImage src="/assets/profiles/jessica.webp" alt="Jessica Ford" />
              <AvatarFallback className="rounded-lg">JF</AvatarFallback>
            </Avatar>
            <span className="grid flex-1 text-left leading-tight">
              <span className="truncate font-semibold">Jessica Ford</span>
              <span className="truncate text-xs text-muted-foreground">
                jessica@northwind.io
              </span>
            </span>
            <ChevronsUpDown className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-xl"
            side={isMobile ? "top" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuItem>
                <BadgeCheck />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function NavCollapsible({
  item,
  active,
  onSelect,
}: {
  item: NavItem
  active: string
  onSelect: (at: string) => void
}) {
  const children = item.children ?? []
  const [open, setOpen] = useState(children.some((c) => `${item.title}/${c}` === active))
  const sidebar = useSidebar()

  return (
    <Collapsible
      open={open}
      // In icon mode the sub-items are hidden: open the sidebar and the group.
      onOpenChange={(next) => {
        if (sidebar.state === "collapsed") {
          sidebar.setOpen(true)
          setOpen(true)
        } else setOpen(next)
      }}
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger
        render={<SidebarMenuButton tooltip={item.title} className={itemClass} />}
      >
        <item.icon />
        <span>{item.title}</span>
        <ChevronRight className="ml-auto transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub>
          {children.map((child) => (
            <SidebarMenuSubItem key={child}>
              <SidebarMenuSubButton
                href="#"
                isActive={active === `${item.title}/${child}`}
                onClick={() => onSelect(`${item.title}/${child}`)}
              >
                <span>{child}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

function NavGroups() {
  const [active, setActive] = useState("Overview")

  return groups.map((group) => (
    <SidebarGroup key={group.label}>
      <SidebarGroupLabel className="text-xs font-medium uppercase">
        {group.label}
      </SidebarGroupLabel>
      <SidebarMenu className="gap-0.5">
        {group.items.map((item) =>
          item.children ? (
            <NavCollapsible
              key={item.title}
              item={item}
              active={active}
              onSelect={setActive}
            />
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={active === item.title}
                className={itemClass}
                onClick={() => setActive(item.title)}
                render={<a href="#" />}
              >
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroup>
  ))
}

const Page = () => {
  return (
    <SidebarProvider>
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>
          <TeamSwitcher />
        </SidebarHeader>
        <SidebarContent>
          <NavGroups />
        </SidebarContent>
        <SidebarFooter>
          <UserMenu />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Overview</span>
        </header>
        <main className="grid flex-1 auto-rows-min gap-4 p-4 pt-0 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="aspect-video rounded-xl bg-muted/60" />
          ))}
          <div className="min-h-80 rounded-xl bg-muted/60 md:col-span-3" />
        </main>
      </div>
    </SidebarProvider>
  )
}

export default Page
