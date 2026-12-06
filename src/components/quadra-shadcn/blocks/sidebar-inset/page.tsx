// An inset sidebar for an issue tracker: the page sits on the sidebar as a rounded
// card. Counts on the inbox, projects with their own menu, and the plan's usage.
import { useState } from "react"
import {
  Archive,
  CircleDot,
  Inbox,
  Link2,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  SquarePen,
  Star,
  Trash2,
  UserRound,
} from "lucide-react"

import Logo from "@/assets/logo/logo"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { Progress } from "@/components/ui/progress"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

const inbox = [
  { title: "Inbox", icon: Inbox, count: 12 },
  { title: "My issues", icon: UserRound, count: 4 },
  { title: "Starred", icon: Star },
  { title: "Archive", icon: Archive },
]

const projects = [
  { name: "Mobile app", color: "bg-blue-500", count: 18 },
  { name: "Billing revamp", color: "bg-emerald-500", count: 7 },
  { name: "Design system", color: "bg-violet-500", count: 23 },
  { name: "Onboarding", color: "bg-orange-500", count: 5 },
]

const itemClass = "h-9 rounded-xl px-3 text-sm font-medium"

function ProjectMenu() {
  const { isMobile } = useSidebar()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuAction showOnHover className="top-2" />}
      >
        <MoreHorizontal />
        <span className="sr-only">More</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-44 rounded-xl"
        side={isMobile ? "bottom" : "right"}
        align={isMobile ? "end" : "start"}
      >
        <DropdownMenuItem>
          <Pencil />
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link2 />
          Copy link
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const Page = () => {
  const [active, setActive] = useState("Inbox")

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarHeader className="gap-3">
          <div className="flex items-center justify-between px-2 pt-1">
            <a href="#">
              <Logo />
            </a>
            <Button variant="ghost" size="icon-sm" aria-label="New issue">
              <SquarePen />
            </Button>
          </div>
          <Button
            variant="outline"
            className="h-9 justify-start gap-2 rounded-xl bg-background px-3 font-normal text-muted-foreground"
          >
            <Search />
            Search
            <Kbd className="ml-auto">⌘K</Kbd>
          </Button>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-0.5">
              {inbox.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={active === item.title}
                    className={itemClass}
                    onClick={() => setActive(item.title)}
                    render={<a href="#" />}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.count && (
                    <SidebarMenuBadge className="top-2 right-2 rounded-full bg-primary px-1.5 text-primary-foreground peer-data-active/menu-button:text-primary-foreground">
                      {item.count}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium uppercase">
              Projects
            </SidebarGroupLabel>
            <SidebarGroupAction title="Add project">
              <Plus />
              <span className="sr-only">Add project</span>
            </SidebarGroupAction>
            <SidebarMenu className="gap-0.5">
              {projects.map((project) => (
                <SidebarMenuItem key={project.name}>
                  <SidebarMenuButton
                    isActive={active === project.name}
                    className={itemClass}
                    onClick={() => setActive(project.name)}
                    render={<a href="#" />}
                  >
                    <span className={`size-2 shrink-0 rounded-full ${project.color}`} />
                    <span>{project.name}</span>
                  </SidebarMenuButton>
                  <ProjectMenu />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <div className="flex flex-col gap-3 rounded-xl border bg-background p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Free plan</span>
              <span className="text-muted-foreground">53 / 100</span>
            </div>
            <Progress value={53} aria-label="Issues used" />
            <p className="text-xs text-muted-foreground">
              Issues used this month. Upgrade for unlimited issues and
              history.
            </p>
            <Button size="sm" className="rounded-lg">
              Upgrade
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <CircleDot className="size-4 text-muted-foreground" />
          <span className="text-sm font-medium">{active}</span>
        </header>
        <div className="flex flex-1 flex-col gap-2 p-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="h-12 rounded-lg bg-muted/60" />
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default Page
