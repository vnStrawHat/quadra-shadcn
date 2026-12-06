// A project sidebar: each project is a lettered tile with its views hanging off it on
// square branches, a line down from the middle of the tile and a short straight elbow
// into each view, with an icon and a count. On ui/sidebar, so it slides away
// (Ctrl/⌘ B or the rail) and becomes a sheet on phones.
import { useState } from "react"
import { CalendarDays, CircleCheck, FileText, Inbox, Map as MapIcon } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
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
} from "@/components/ui/sidebar"

const views = (issues: number, triage: number): Array<{ label: string; icon: LucideIcon; count?: number }> => [
  { label: "Issues", icon: CircleCheck, count: issues },
  { label: "Sprints", icon: CalendarDays },
  { label: "Roadmap", icon: MapIcon },
  { label: "Docs", icon: FileText },
  { label: "Triage", icon: Inbox, count: triage },
]

const projects = [
  { name: "iOS app", views: views(15, 3) },
  { name: "Web app", views: views(24, 7) },
  { name: "Platform", views: views(9, 1) },
]

const Page = () => {
  const [active, setActive] = useState("iOS app/Issues")

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b px-4 py-3.5">
          <a href="#" className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              A
            </span>
            <span className="text-sm font-semibold">Acme</span>
          </a>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu className="gap-1">
              {projects.map((project, index) => (
                <Collapsible
                  key={project.name}
                  defaultOpen={index === 0}
                  render={<SidebarMenuItem />}
                >
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton className="gap-2.5 px-2.5 font-medium" />
                    }
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-muted text-[11px] font-semibold text-muted-foreground">
                      {project.name[0].toLowerCase()}
                    </span>
                    <span>{project.name}</span>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
                    {/* No gap, so the line runs unbroken through the middle of the tile */}
                    <SidebarMenuSub className="mx-0 ml-[18.5px] gap-0 border-l-0 p-0">
                      {project.views.map((view) => {
                        const key = `${project.name}/${view.label}`
                        return (
                          // The line down (stopping at the last view) and a square elbow into the row
                          <SidebarMenuSubItem
                            key={view.label}
                            className="py-px pl-2.5 before:absolute before:inset-y-0 before:left-0 before:border-l before:border-sidebar-border last:before:hidden after:absolute after:top-0 after:left-0 after:h-1/2 after:w-2 after:border-b after:border-l after:border-sidebar-border"
                          >
                            <SidebarMenuSubButton
                              href="#"
                              isActive={active === key}
                              onClick={() => setActive(key)}
                              className="px-1.5 text-muted-foreground hover:text-foreground data-active:text-foreground [&>svg]:text-current"
                            >
                              <view.icon />
                              <span className="flex-1 truncate">{view.label}</span>
                              {view.count !== undefined && (
                                <span className="text-xs text-muted-foreground tabular-nums">
                                  {view.count}
                                </span>
                              )}
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">{active.replace("/", " / ")}</span>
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
