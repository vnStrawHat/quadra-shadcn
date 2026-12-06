// Two columns in one sidebar: an icon rail picks the app, a panel lists its items.
// Collapsing it (Ctrl/⌘ B) leaves the rail; picking an app on the rail opens it again.
import { useState } from "react"
import type { CSSProperties } from "react"
import {
  CalendarDays,
  FileText,
  Inbox,
  MessagesSquare,
  Search,
  Settings,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

type Entry = { title: string; meta: string; text: string; unread?: boolean }

const apps: Array<{ name: string; icon: LucideIcon; entries: Array<Entry> }> = [
  {
    name: "Inbox",
    icon: Inbox,
    entries: [
      { title: "Emily Carter", meta: "09:42", text: "The Q3 numbers are in. Can we go over them before Friday?", unread: true },
      { title: "Ben Walker", meta: "08:15", text: "Pushed the fix for the login redirect, ready for review.", unread: true },
      { title: "Linda Park", meta: "Yesterday", text: "Notes from the design critique are in the shared folder." },
      { title: "Albert Ross", meta: "Yesterday", text: "Invoice #1048 is paid, thanks for the quick turnaround." },
      { title: "Jenny Moore", meta: "Mon", text: "Offsite agenda draft attached. Comments welcome." },
      { title: "Davis Hall", meta: "Mon", text: "Can you share access to the staging dashboard?" },
    ],
  },
  {
    name: "Chats",
    icon: MessagesSquare,
    entries: [
      { title: "#product", meta: "12", text: "Linda: shipping the new onboarding on Tuesday", unread: true },
      { title: "#engineering", meta: "3", text: "Ben: CI is green again" },
      { title: "#design", meta: "", text: "Jenny: updated the icon set" },
      { title: "#random", meta: "", text: "Davis: lunch at noon?" },
    ],
  },
  {
    name: "Calendar",
    icon: CalendarDays,
    entries: [
      { title: "Standup", meta: "09:30", text: "Daily, 15 min, Zoom" },
      { title: "Roadmap review", meta: "11:00", text: "With product and design" },
      { title: "1:1 with Emily", meta: "14:00", text: "Room 4B" },
      { title: "Hiring sync", meta: "16:30", text: "Two candidates to discuss" },
    ],
  },
  {
    name: "Docs",
    icon: FileText,
    entries: [
      { title: "Q3 planning", meta: "Edited 2h ago", text: "Goals, owners and the timeline for the quarter" },
      { title: "API guidelines", meta: "Edited yesterday", text: "Naming, versioning and error formats" },
      { title: "Onboarding checklist", meta: "Edited Mon", text: "Everything a new hire needs in week one" },
    ],
  },
]

const Panels = () => {
  const [app, setApp] = useState(apps[0])
  const [query, setQuery] = useState("")
  const [unreadOnly, setUnreadOnly] = useState(false)
  const { setOpen, isMobile, state } = useSidebar()
  const q = query.toLowerCase()
  const entries = app.entries.filter(
    (e) =>
      (!unreadOnly || e.unread) &&
      `${e.title} ${e.text}`.toLowerCase().includes(q)
  )

  return (
    <div className="flex h-full overflow-hidden">
      {/* The rail */}
      <div className="flex w-(--sidebar-width-icon) shrink-0 flex-col items-center border-r py-2">
        <a href="#" className="mb-2 flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          Q
        </a>
        <SidebarMenu className="items-center gap-1">
          {apps.map((a) => (
            <SidebarMenuItem key={a.name}>
              <SidebarMenuButton
                tooltip={{ children: a.name, hidden: isMobile }}
                isActive={a === app}
                className="size-8 justify-center rounded-lg p-0"
                onClick={() => {
                  setApp(a)
                  setQuery("")
                  setUnreadOnly(false)
                  setOpen(true)
                }}
              >
                <a.icon />
                <span className="sr-only">{a.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarMenu className="mt-auto items-center gap-2">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: "Settings", hidden: isMobile }}
              className="size-8 justify-center rounded-lg p-0"
            >
              <Settings />
              <span className="sr-only">Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Avatar className="size-8 rounded-lg">
              <AvatarImage src="/assets/profiles/emily.webp" alt="You" />
              <AvatarFallback className="rounded-lg">EC</AvatarFallback>
            </Avatar>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>

      {/* The panel: out of reach while the rail alone shows */}
      <div
        className="flex min-w-0 flex-1 flex-col"
        inert={state === "collapsed" && !isMobile}
      >
        <SidebarHeader className="gap-3 border-b p-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold">{app.name}</span>
            {app.entries.some((e) => e.unread) && (
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                Unread
                <Switch size="sm" checked={unreadOnly} onCheckedChange={setUnreadOnly} />
              </label>
            )}
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <SidebarInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${app.name.toLowerCase()}`}
              className="rounded-lg pl-8"
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="p-0">
            <SidebarGroupContent>
              {entries.map((e) => (
                <a
                  key={e.title}
                  href="#"
                  className="flex flex-col gap-1 border-b p-3 text-sm last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <span className="flex items-center gap-2">
                    {e.unread && <span className="size-1.5 shrink-0 rounded-full bg-blue-500" />}
                    <span className="truncate font-medium">{e.title}</span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">{e.meta}</span>
                  </span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{e.text}</span>
                </a>
              ))}
              {entries.length === 0 && (
                <p className="p-3 text-sm text-muted-foreground">Nothing matches.</p>
              )}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="border-t p-3 text-xs text-muted-foreground">
          {entries.length} of {app.entries.length}
        </SidebarFooter>
      </div>
    </div>
  )
}

const Page = () => {
  return (
    <SidebarProvider style={{ "--sidebar-width": "22rem" } as CSSProperties}>
      <Sidebar collapsible="icon">
        <Panels />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Emily Carter</span>
          <span className="text-sm text-muted-foreground">Q3 numbers</span>
        </header>
        <main className="flex flex-1 flex-col gap-3 p-4">
          <div className="h-24 rounded-xl bg-muted/60" />
          <div className="flex-1 rounded-xl bg-muted/60" />
        </main>
      </div>
    </SidebarProvider>
  )
}

export default Page
