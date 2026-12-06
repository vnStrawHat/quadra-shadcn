import { useMemo, useState } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { Search } from "lucide-react"

import { categories, components } from "@/docs/registry"
import {
  blocks,
  componentBlockCategories,
  listedBlockCategories,
} from "@/docs/blocks"
import { Badge } from "@/components/ui/badge"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

type Item = { title: string; url: string; count?: number; fresh?: number }

const groups: Array<{ label: string; items: Array<Item> }> = [
  {
    label: "Getting started",
    items: [
      { title: "Introduction", url: "/docs" },
      { title: "IAM admin", url: "/examples/iam" },
      { title: "DevOps console", url: "/examples/devops" },
      { title: "Kubernetes", url: "/examples/k8s" },
    ],
  },
  {
    label: "Components",
    items: [
      ...categories.map((category) => {
        const own = components.filter((c) => c.category === category.name)
        return {
          title: category.title,
          url: `/docs/components/${category.name}`,
          count: own.length,
          fresh: own.filter((c) => c.isNew).length,
        }
      }),
      ...componentBlockCategories.map((category) => ({
        title: category.title,
        url: `/docs/components/${category.name}`,
        count: blocks.filter((b) => b.category === category.name).length,
      })),
    ].sort((a, b) => a.title.localeCompare(b.title)),
  },
  {
    label: "Blocks",
    items: [
      { title: "All blocks", url: "/docs/blocks" },
      ...[...listedBlockCategories]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map((category) => ({
          title: category.title,
          url: `/docs/blocks/${category.name}`,
          count: blocks.filter((b) => b.category === category.name).length,
        })),
    ],
  },
]

// The docs sidebar: a search box over the categories, each with its count
// and how many of its components are new.
export function DocsSidebar() {
  const [query, setQuery] = useState("")
  const { pathname } = useLocation()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return groups
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [query])

  return (
    <Sidebar
      collapsible="icon"
      className="sticky top-18 h-[calc(100vh-5rem)] w-full border-x border-border bg-background [&_[data-slot=sidebar-inner]]:bg-background"
    >
      <div className="px-3.5 pt-4 pb-2">
        <InputGroup className="h-10">
          <InputGroupAddon>
            <Search className="size-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            type="text"
            placeholder="Search components..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-10 text-base! placeholder:text-[15px] placeholder:font-medium"
          />
        </InputGroup>
      </div>
      <ScrollArea className="h-[calc(100vh-9rem)] overflow-y-auto">
        <SidebarContent className="overflow-visible">
          {filtered.map(({ label, items }) => (
            <SidebarGroup key={label} className="px-3.5 py-2.5">
              <SidebarGroupLabel className="font-medium">{label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {items.map((item) => (
                    <SidebarMenuSubItem key={item.url}>
                      <SidebarMenuButton
                        isActive={pathname === item.url}
                        className="group/menu-button gap-x-3"
                        render={<Link to={item.url} />}
                      >
                        <span className="flex w-full transform items-center justify-between py-2 duration-150 group-hover/menu-button:translate-x-1">
                          <span className="flex items-center gap-2">
                            <span className="font-medium capitalize">
                              {item.title}
                            </span>
                            {!!item.fresh && (
                              <Badge
                                variant="default"
                                className="rounded-sm px-1.5 text-xs font-medium"
                              >
                                + {item.fresh} New
                              </Badge>
                            )}
                          </span>
                          {!!item.count && (
                            <Badge
                              className="inline-flex min-w-[18px] justify-center rounded-full bg-foreground/5 px-1 py-0"
                              variant="outline"
                            >
                              {item.count}
                            </Badge>
                          )}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </ScrollArea>
    </Sidebar>
  )
}
