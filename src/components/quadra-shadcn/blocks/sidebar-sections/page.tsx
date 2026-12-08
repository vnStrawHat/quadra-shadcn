// Collapsible 02's dashboard sidebar as a whole page: sections that open on their
// own, icons on every item, counts, the active item in the primary colour. On
// ui/sidebar, so it slides away (Ctrl/⌘ B or the rail) and becomes a sheet on phones.
import { useState } from "react"
import {
  BarChart3,
  Bell,
  ChevronRight,
  ChevronsUpDown,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  Shield,
  UserRound,
  Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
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

type Section = {
  label: string
  icon: LucideIcon
  items: Array<{ label: string; icon: LucideIcon; badge?: string }>
}

const sections: Array<Section> = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    items: [
      { label: "Home", icon: LayoutDashboard },
      { label: "Analytics", icon: BarChart3 },
      { label: "Reports", icon: FileText },
    ],
  },
  {
    label: "Inbox",
    icon: Inbox,
    items: [
      { label: "Messages", icon: MessageSquare, badge: "4" },
      { label: "Notifications", icon: Bell, badge: "12" },
    ],
  },
  {
    label: "Workspace",
    icon: Users,
    items: [
      { label: "Members", icon: Users },
      { label: "Roles & Access", icon: Shield },
      { label: "Billing", icon: CreditCard },
    ],
  },
  {
    label: "Settings",
    icon: Settings,
    items: [
      { label: "General", icon: Settings },
      { label: "Security", icon: Shield },
    ],
  },
]

function UserMenu() {
  const { isMobile } = useSidebar()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <SidebarMenuButton
            size="lg"
            className="rounded-lg data-popup-open:bg-muted"
          />
        }
      >
        <Avatar className="size-8 rounded-lg">
          <AvatarImage src="/assets/profiles/linda.webp" alt="Linda Park" />
          <AvatarFallback className="rounded-lg">LP</AvatarFallback>
        </Avatar>
        <span className="grid flex-1 text-left leading-tight">
          <span className="truncate font-medium">Linda Park</span>
          <span className="truncate text-xs text-muted-foreground">
            linda@quadra-shadcn.com
          </span>
        </span>
        <ChevronsUpDown className="ml-auto size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-52"
        side={isMobile ? "top" : "right"}
        align="end"
        sideOffset={8}
      >
        <DropdownMenuItem>
          <UserRound />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const Page = () => {
  const [active, setActive] = useState("Analytics")

  return (
    <SidebarProvider>
      <Sidebar>
        {/* Collapsible 02's page background, on desktop and in the phone's sheet */}
        <div className="flex min-h-0 flex-1 flex-col bg-background">
          <SidebarHeader className="border-b px-4 py-3.5">
            <a href="#" className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                S
              </span>
              <span className="flex flex-col">
                <span className="text-sm leading-none font-semibold">
                  Quadra shadcn
                </span>
                <span className="mt-0.5 text-xs text-muted-foreground">
                  Pro plan
                </span>
              </span>
            </a>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu className="gap-1">
                {sections.map((section) => (
                  <Collapsible
                    key={section.label}
                    defaultOpen={section.items.some((i) => i.label === active)}
                    render={<SidebarMenuItem />}
                  >
                    <CollapsibleTrigger
                      render={
                        <SidebarMenuButton className="h-9 gap-2.5 rounded-lg px-2.5 font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-panel-open:text-foreground" />
                      }
                    >
                      <section.icon />
                      <span>{section.label}</span>
                      <ChevronRight className="ml-auto size-3.5! transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
                      {/* The line runs through the middle of the section icon; the items start under its label */}
                      <SidebarMenuSub className="mx-0 ml-[16.5px] gap-0.5 border-border py-0 pr-0 pb-1 pl-2">
                        {section.items.map((item) => (
                          <SidebarMenuSubItem key={item.label}>
                            <SidebarMenuSubButton
                              href="#"
                              isActive={active === item.label}
                              onClick={() => setActive(item.label)}
                              className="h-8 gap-2.5 px-2.5 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-(--primary-ink,var(--primary))/10 data-active:font-medium data-active:text-(--primary-ink,var(--primary)) [&>svg]:size-3.5 [&>svg]:text-current"
                            >
                              <item.icon />
                              <span className="flex-1">{item.label}</span>
                              {item.badge && (
                                <Badge
                                  variant="secondary"
                                  className="h-4 min-w-4 px-1 text-[10px] font-semibold"
                                >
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
          </SidebarContent>

          <SidebarFooter className="border-t">
            <SidebarMenu>
              <SidebarMenuItem>
                <UserMenu />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </div>
        <SidebarRail />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">{active}</span>
        </header>
        <main className="grid flex-1 auto-rows-min gap-4 p-4 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-28 rounded-xl border bg-muted/40" />
          ))}
          <div className="min-h-80 rounded-xl border bg-muted/40 md:col-span-3" />
        </main>
      </div>
    </SidebarProvider>
  )
}

export default Page
