// A CRM sidebar whose lists hang off their section on curved branches: a line down
// from the middle of the section icon, a rounded elbow into each item, counts on the
// right, the active item on a muted background. On ui/sidebar, so it slides away
// (Ctrl/⌘ B or the rail) and becomes a sheet on phones.
import { useState } from "react"
import { Building2, ChevronRight, Users } from "lucide-react"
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

const sections: Array<{
  label: string
  icon: LucideIcon
  items: Array<{ label: string; count: number }>
}> = [
  {
    label: "Companies",
    icon: Building2,
    items: [
      { label: "All companies", count: 128 },
      { label: "Customers", count: 42 },
      { label: "Prospects", count: 71 },
      { label: "Partners", count: 15 },
    ],
  },
  {
    label: "People",
    icon: Users,
    items: [
      { label: "All people", count: 412 },
      { label: "Champions", count: 38 },
      { label: "Decision makers", count: 56 },
    ],
  },
]

const Page = () => {
  const [active, setActive] = useState("Customers")

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b px-4 py-3.5">
          <a href="#" className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              A
            </span>
            <span className="text-sm font-semibold">Acme CRM</span>
          </a>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-1">
              {sections.map((section) => (
                <Collapsible
                  key={section.label}
                  defaultOpen
                  render={<SidebarMenuItem />}
                >
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton className="h-9 gap-2.5 px-2.5 font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-panel-open:text-foreground" />
                    }
                  >
                    <section.icon />
                    <span>{section.label}</span>
                    <ChevronRight className="ml-auto size-3.5! transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
                    {/* No gap, so the line runs unbroken through the middle of the section icon */}
                    <SidebarMenuSub className="mx-0 ml-[16.5px] gap-0 border-l-0 p-0">
                      {section.items.map((item) => (
                        // The line down (stopping at the last item) and a rounded elbow into the row
                        <SidebarMenuSubItem
                          key={item.label}
                          className="py-px pl-4 before:absolute before:inset-y-0 before:left-0 before:border-l before:border-sidebar-border last:before:hidden after:absolute after:top-0 after:left-0 after:h-1/2 after:w-3 after:rounded-bl-lg after:border-b after:border-l after:border-sidebar-border"
                        >
                          <SidebarMenuSubButton
                            href="#"
                            isActive={active === item.label}
                            onClick={() => setActive(item.label)}
                            className="h-8 px-2.5 text-muted-foreground hover:bg-muted hover:text-foreground data-active:bg-muted data-active:font-semibold data-active:text-foreground"
                          >
                            <span className="flex-1 truncate">{item.label}</span>
                            <span className="text-xs text-muted-foreground tabular-nums">
                              {item.count}
                            </span>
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
