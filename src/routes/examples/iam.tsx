import { Fragment, useEffect, useState } from "react"
import { Link, Outlet, createFileRoute, useLocation, useNavigate } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import { useTheme } from "next-themes"
import {
  Bell,
  BookOpen,
  Building2,
  Check,
  ChevronsUpDown,
  ClipboardCheck,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Moon,
  Plus,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  UserCog,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react"

import { ORG, ago, auditEvents, initials, reviews, userById, users } from "@/examples/iam/data"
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
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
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
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/iam")({
  head: () => ({ meta: [{ title: `IAM admin · ${ORG}` }] }),
  component: IamLayout,
})

const BASE = "/examples/iam"
const pendingReviews = reviews
  .flatMap((r) => r.items)
  .filter((i) => i.decision === "pending").length

type NavItem = {
  to: LinkProps["to"] & string
  title: string
  icon: LucideIcon
  exact?: boolean
  badge?: number
}

const nav: Array<{ label: string; items: Array<NavItem> }> = [
  {
    label: "General",
    items: [
      { to: "/examples/iam", title: "Overview", icon: LayoutDashboard, exact: true },
      { to: "/examples/iam/audit", title: "Audit log", icon: ScrollText },
    ],
  },
  {
    label: "Directory",
    items: [
      { to: "/examples/iam/users", title: "Users", icon: Users, badge: users.length },
      { to: "/examples/iam/groups", title: "Groups", icon: UsersRound },
    ],
  },
  {
    label: "Access",
    items: [
      { to: "/examples/iam/roles", title: "Roles & permissions", icon: ShieldCheck },
      { to: "/examples/iam/reviews", title: "Access reviews", icon: ClipboardCheck, badge: pendingReviews },
      { to: "/examples/iam/tokens", title: "API tokens", icon: KeyRound },
      { to: "/examples/iam/settings", title: "Security settings", icon: Settings },
    ],
  },
]

const navItems = nav.flatMap((g) => g.items)
const me = users[0]

function IamLayout() {
  const { pathname } = useLocation()
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const isActive = (item: NavItem) => {
    const path = pathname.replace(/\/$/, "")
    return item.exact ? path === item.to : path.startsWith(item.to)
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <OrgSwitcher />
        </SidebarHeader>
        <SidebarContent>
          {nav.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      isActive={isActive(item)}
                      tooltip={item.title}
                      render={<Link to={item.to} />}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.badge !== undefined && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <AccountMenu />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 rounded-t-xl border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4! self-center!" />
          <IamBreadcrumb pathname={pathname} />
          <div className="ml-auto flex items-center gap-1">
            <Button
              variant="outline"
              className="hidden w-56 justify-start text-muted-foreground md:flex"
              onClick={() => setPaletteOpen(true)}
            >
              <Search data-icon="inline-start" />
              Search…
              <KbdGroup className="ml-auto">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Search"
              onClick={() => setPaletteOpen(true)}
            >
              <Search />
            </Button>
            <Notifications />
            <ThemeToggle />
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link to="/docs" />}
            >
              <BookOpen data-icon="inline-start" />
              <span className="hidden sm:inline">Docs</span>
            </Button>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
          <Outlet />
        </div>
      </SidebarInset>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <Toaster id="iam" position="bottom-right" />
    </SidebarProvider>
  )
}

function IamBreadcrumb({ pathname }: { pathname: string }) {
  const segments = pathname.replace(/\/$/, "").slice(BASE.length).split("/").filter(Boolean)
  const crumbs = segments.map((segment, i) => {
    const to = `${BASE}/${segments.slice(0, i + 1).join("/")}`
    const title =
      navItems.find((item) => item.to === to)?.title ?? userById(segment)?.name ?? segment
    return { to, title }
  })

  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap">
        <BreadcrumbItem className="hidden sm:inline-flex">
          {crumbs.length ? (
            <BreadcrumbLink render={<Link to="/examples/iam" />}>IAM</BreadcrumbLink>
          ) : (
            <BreadcrumbPage>Overview</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {crumbs.map((crumb, i) => (
          <Fragment key={crumb.to}>
            <BreadcrumbSeparator className="hidden sm:block" />
            <BreadcrumbItem className="min-w-0">
              {i === crumbs.length - 1 ? (
                <BreadcrumbPage className="truncate">{crumb.title}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink render={<Link to={crumb.to} />}>{crumb.title}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

const workspaces = [
  { id: "northwind", name: ORG, plan: "Enterprise" },
  { id: "northwind-staging", name: "Northwind Staging", plan: "Sandbox" },
]

function OrgSwitcher() {
  const [current, setCurrent] = useState(workspaces[0])
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" className="data-popup-open:bg-sidebar-accent" />}
          >
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="size-4" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{current.name}</span>
              <span className="truncate text-xs text-muted-foreground">{current.plan}</span>
            </div>
            <ChevronsUpDown className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Organizations</DropdownMenuLabel>
              {workspaces.map((workspace, i) => (
                <DropdownMenuItem key={workspace.id} onClick={() => setCurrent(workspace)}>
                  <Building2 />
                  {workspace.name}
                  {workspace.id === current.id ? (
                    <Check className="ml-auto" />
                  ) : (
                    <DropdownMenuShortcut>⌘{i + 1}</DropdownMenuShortcut>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>
              <Plus />
              Add organization
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function AccountMenu() {
  const navigate = useNavigate()
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" className="data-popup-open:bg-sidebar-accent" />}
          >
            <Avatar className="rounded-lg after:rounded-lg">
              <AvatarFallback className="rounded-lg">{initials(me.name)}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{me.name}</span>
              <span className="truncate text-xs text-muted-foreground">{me.email}</span>
            </div>
            <ChevronsUpDown className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Signed in as {me.email}</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigate({ to: "/examples/iam/users/$id", params: { id: me.id } })}
              >
                <UserCog />
                My profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate({ to: "/examples/iam/settings" })}>
                <Settings />
                Security settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => navigate({ to: "/docs" })}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

const alerts = auditEvents.filter((e) => e.result === "failure").slice(0, 4)

function Notifications() {
  const [seen, setSeen] = useState(false)
  return (
    <Popover onOpenChange={(open) => !open && setSeen(true)}>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon" aria-label="Notifications" className="relative" />}
      >
        <Bell />
        {!seen && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" />}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader>
          <PopoverTitle>Security alerts</PopoverTitle>
          <PopoverDescription>Failed sign-ins and challenges in the last day.</PopoverDescription>
        </PopoverHeader>
        <ul className="flex flex-col gap-2">
          {alerts.map((event) => (
            <li key={event.id} className="flex items-start gap-2 text-sm">
              <Badge variant="destructive">{event.action}</Badge>
              <span className="min-w-0 flex-1 truncate">{userById(event.actor)?.name}</span>
              <span className="text-xs text-muted-foreground">{ago(event.at)}</span>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="sm" nativeButton={false} render={<Link to="/examples/iam/audit" />}>
          Open audit log
        </Button>
      </PopoverContent>
    </Popover>
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          />
        }
      >
        <Sun className="hidden dark:block" />
        <Moon className="dark:hidden" />
      </TooltipTrigger>
      <TooltipContent>Toggle theme</TooltipContent>
    </Tooltip>
  )
}

function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()
  const { resolvedTheme, setTheme } = useTheme()
  const run = (action: () => void) => {
    onOpenChange(false)
    action()
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search IAM"
      description="Jump to a page, a person or an action."
    >
      <Command>
        <CommandInput placeholder="Search pages, people, actions…" />
        <CommandList>
          <CommandEmpty>Nothing matches. Try an email address.</CommandEmpty>
          <CommandGroup heading="Pages">
            {navItems.map((item) => (
              <CommandItem key={item.to} onSelect={() => run(() => navigate({ to: item.to }))}>
                <item.icon />
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => run(() => navigate({ to: "/examples/iam/users", search: { invite: true } }))}>
              <UserPlus />
              Invite a user
              <CommandShortcut>I</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate({ to: "/examples/iam/tokens" }))}>
              <KeyRound />
              Create an API token
            </CommandItem>
            <CommandItem onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
              <Sun />
              Toggle theme
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="People">
            {users.map((user) => (
              <CommandItem
                key={user.id}
                value={`${user.name} ${user.email}`}
                onSelect={() =>
                  run(() => navigate({ to: "/examples/iam/users/$id", params: { id: user.id } }))
                }
              >
                <Avatar size="sm">
                  <AvatarFallback>{initials(user.name)}</AvatarFallback>
                </Avatar>
                <span className="truncate">{user.name}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{user.email}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
