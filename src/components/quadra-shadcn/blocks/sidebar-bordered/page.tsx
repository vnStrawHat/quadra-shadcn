// A bordered sidebar for a CRM: a line between it and the page. The Quadra shadcn
// logo with the toggle at the top, search, counts, sections that fold away, a list
// that fades out as it scrolls, and the user's menu at the foot; separators set the
// top and the foot apart. It collapses to a rail of icons. The page is a skeleton.
import { Fragment, useEffect, useState } from "react"
import type { CSSProperties } from "react"
import {
  ArrowLeftRight,
  BadgeDollarSign,
  Bell,
  Calendar,
  ChevronDown,
  CircleHelp,
  FileSignature,
  FileText,
  Inbox,
  Keyboard,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  Moon,
  Network,
  NotebookPen,
  Presentation,
  Settings,
  Sparkles,
  SquareCheckBig,
  Target,
  UserRound,
  Users,
  Video,
} from "lucide-react"

import Logo from "@/assets/logo/logo"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"

type Item = { title: string; icon: typeof Inbox; count?: number }

const statuses = [
  { value: "online", label: "Online", color: "bg-emerald-500" },
  { value: "away", label: "Away", color: "bg-amber-400" },
  { value: "busy", label: "Do not disturb", color: "bg-red-500" },
]

const main: Array<Item> = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Inbox", icon: Inbox, count: 38 },
  { title: "Messages", icon: MessageSquare, count: 16 },
]

const sections: Array<{ label: string; items: Array<Item> }> = [
  {
    label: "Your Space",
    items: [
      { title: "Emails", icon: Mail, count: 5 },
      { title: "Meetings", icon: Video },
      { title: "Tasks", icon: SquareCheckBig, count: 15 },
      { title: "Notes", icon: NotebookPen },
      { title: "Whiteboards", icon: Presentation },
    ],
  },
  {
    label: "Company",
    items: [
      { title: "Leads", icon: Target, count: 8 },
      { title: "Customers", icon: Users },
      { title: "Quotes", icon: BadgeDollarSign },
      { title: "Contracts", icon: FileSignature },
      { title: "Network", icon: Network },
      { title: "Helpdesk", icon: CircleHelp },
      { title: "Documents", icon: FileText },
      { title: "Calendar", icon: Calendar },
    ],
  },
]

// Collapsed to its rail: 28px buttons 2px apart, centred in a 48px rail.
const rail = {
  pad: "group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-1",
  group: "group-data-[collapsible=icon]:px-1.5 group-data-[collapsible=icon]:py-1.5",
  // Between the groups only on the rail, where their labels are hidden.
  separator: "hidden group-data-[collapsible=icon]:block",
  menu: "gap-0.5 group-data-[collapsible=icon]:items-center",
  button: "group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-1.5!",
}

const badgeClass =
  "rounded-full bg-sidebar-accent px-1.5 text-sidebar-foreground/70 peer-data-active/menu-button:bg-background"

function NavItem({ item, active, onSelect }: { item: Item; active: string; onSelect: (title: string) => void }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active === item.title}
        tooltip={item.title}
        size="sm"
        className={`text-sm ${rail.button}`}
        onClick={() => onSelect(item.title)}
        render={<a href="#" />}
      >
        <item.icon />
        <span>{item.title}</span>
      </SidebarMenuButton>
      {item.count && <SidebarMenuBadge className={badgeClass}>{item.count}</SidebarMenuBadge>}
    </SidebarMenuItem>
  )
}

// The whole row at the foot opens the account menu beside the sidebar: status, links, dark mode.
function UserMenu() {
  const [status, setStatus] = useState("online")
  const [dark, setDark] = useState(false)
  const dot = statuses.find((s) => s.value === status)?.color
  const { isMobile } = useSidebar()

  // The page's own theme: the .dark class on <html>.
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), [])
  const toggleDark = () => {
    document.documentElement.classList.toggle("dark", !dark)
    setDark(!dark)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuButton className="data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-7! group-data-[collapsible=icon]:p-0.5!" />}
      >
        <Avatar size="sm">
          <AvatarImage src="/assets/profiles/jessica.webp" alt="" />
          <AvatarFallback>JM</AvatarFallback>
          <AvatarBadge className={dot} />
        </Avatar>
        <span className="truncate font-medium">Jane Moore</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" sideOffset={12} className="min-w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between uppercase">
            Signed in as
            <Badge variant="outline" className="normal-case">
              Admin
            </Badge>
          </DropdownMenuLabel>
          <div className="mx-1 mb-1 flex items-center gap-2 rounded-(--menu-item-radius,var(--radius-md)) bg-muted p-2">
            <Avatar>
              <AvatarImage src="/assets/profiles/jessica.webp" alt="" />
              <AvatarFallback>JM</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">Jane Moore</span>
              <span className="truncate text-xs text-muted-foreground">jane@harborpine.co</span>
            </div>
          </div>
        </DropdownMenuGroup>
        <DropdownMenuRadioGroup value={status} onValueChange={setStatus}>
          {statuses.map((s) => (
            <DropdownMenuRadioItem key={s.value} value={s.value}>
              <span className={`mx-1 size-2 rounded-full ${s.color}`} />
              {s.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserRound />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Bell />
          Notifications
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Keyboard />
          Keyboard shortcuts
          <DropdownMenuShortcut>⌘/</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CircleHelp />
          Help & support
        </DropdownMenuItem>
        <DropdownMenuItem closeOnClick={false} onClick={toggleDark}>
          <Moon />
          Dark mode
          <Switch checked={dark} tabIndex={-1} aria-hidden className="pointer-events-none ml-auto" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ArrowLeftRight />
          Switch account
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// The page beside the sidebar, as a skeleton for your own content. On phones the
// sidebar is a sheet, so the page has its own trigger.
function Content({ title }: { title: string }) {
  const { isMobile } = useSidebar()

  return (
    <SidebarInset className="min-w-0 dark:bg-[#0a0a0a]">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
        {isMobile && <SidebarTrigger />}
        <span className="text-sm font-medium">{title}</span>
      </header>
      <div className="flex gap-2 border-b px-4 py-2">
        <Skeleton className="h-7 w-20" />
        <Skeleton className="h-7 w-16" />
        <Skeleton className="h-7 w-16" />
      </div>
      <div className="flex flex-col gap-2 border-b p-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="flex flex-col">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-b px-4 py-3">
            <Skeleton className="size-4" />
            <Skeleton className="h-4 w-6" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-1/5" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </SidebarInset>
  )
}

const Page = () => {
  const [active, setActive] = useState("Leads")

  return (
    <SidebarProvider style={{ "--sidebar-width": "14rem", "--sidebar-width-icon": "3rem" } as CSSProperties}>
      {/* The default variant: a border on its right, collapsing to a rail of icons */}
      <Sidebar collapsible="icon" className="dark:[--sidebar:#0f0f10]">
        <SidebarHeader className={rail.pad}>
          {/* The wordmark open, the Q alone on the rail */}
          <div className="flex h-8 items-center justify-between gap-1 pl-1 group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-1 group-data-[collapsible=icon]:pl-0">
            <a href="#" aria-label="Quadra shadcn" className="flex items-center">
              <Logo className="h-7 w-auto group-data-[collapsible=icon]:hidden" />
              <img
                src="/assets/logo/logo-icon-black.svg"
                alt=""
                className="hidden size-7 group-data-[collapsible=icon]:block dark:group-data-[collapsible=icon]:hidden"
              />
              <img
                src="/assets/logo/logo-icon-white.svg"
                alt=""
                className="hidden size-7 dark:group-data-[collapsible=icon]:block"
              />
            </a>
            <SidebarTrigger className="text-muted-foreground" />
          </div>
        </SidebarHeader>

        <SidebarSeparator className="mx-0" />

        {/* The list fades out at the foot, where it scrolls under the footer */}
        <SidebarContent className="mask-[linear-gradient(to_bottom,black_calc(100%-3rem),transparent)] pb-8">
          <SidebarGroup className={rail.group}>
            <SidebarMenu className={rail.menu}>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={active === "Agents"}
                  tooltip="Agents"
                  size="sm"
                  className={`text-sm ${rail.button}`}
                  onClick={() => setActive("Agents")}
                  render={<a href="#" />}
                >
                  <Sparkles className="text-fuchsia-500" />
                  <span>Agents</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>Y</Kbd>
                  </KbdGroup>
                </SidebarMenuBadge>
              </SidebarMenuItem>
              {main.map((item) => (
                <NavItem key={item.title} item={item} active={active} onSelect={setActive} />
              ))}
            </SidebarMenu>
          </SidebarGroup>

          {sections.map((section) => (
            <Fragment key={section.label}>
              <SidebarSeparator className={rail.separator} />
              <Collapsible defaultOpen render={<SidebarGroup className={rail.group} />}>
                <SidebarGroupLabel
                  render={<CollapsibleTrigger />}
                  className="group/label w-fit gap-1 hover:text-sidebar-foreground"
                >
                  {section.label}
                  <ChevronDown className="-rotate-90 transition-transform group-data-panel-open/label:rotate-0" />
                </SidebarGroupLabel>
                <CollapsibleContent>
                  <SidebarMenu className={rail.menu}>
                    {section.items.map((item) => (
                      <NavItem key={item.title} item={item} active={active} onSelect={setActive} />
                    ))}
                  </SidebarMenu>
                </CollapsibleContent>
              </Collapsible>
            </Fragment>
          ))}
        </SidebarContent>

        <SidebarFooter className={rail.pad}>
          <UserMenu />
        </SidebarFooter>
      </Sidebar>

      <Content title={active} />
    </SidebarProvider>
  )
}

export default Page
