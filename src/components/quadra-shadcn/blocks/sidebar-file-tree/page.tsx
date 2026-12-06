// A file tree for docs or code: pick the version, filter the tree, open folders in
// place. Filtering opens every folder that holds a match.
import { useState } from "react"
import {
  Check,
  ChevronRight,
  ChevronsUpDown,
  File,
  Folder,
  FolderOpen,
  GalleryVerticalEnd,
  Search,
} from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

// A file is its name.
type Node = string | { name: string; children: Array<Node> }
const folder = (name: string, ...children: Array<Node>): Node => ({ name, children })
const nameOf = (node: Node) => (typeof node === "string" ? node : node.name)

const tree: Array<Node> = [
  folder("getting-started", "introduction.mdx", "installation.mdx", "project-structure.mdx"),
  folder(
    "components",
    folder("forms", "button.mdx", "input.mdx", "select.mdx", "checkbox.mdx"),
    folder("overlays", "dialog.mdx", "sheet.mdx", "tooltip.mdx"),
    folder("navigation", "sidebar.mdx", "tabs.mdx", "breadcrumb.mdx")
  ),
  folder("guides", "theming.mdx", "dark-mode.mdx", "registry.mdx"),
  "changelog.mdx",
  "README.md",
]

const versions = ["v2.4.0", "v2.3.1", "v1.9.0"]

// The tree with only the files whose name holds the query, and their folders.
function filter(nodes: Array<Node>, q: string): Array<Node> {
  if (!q) return nodes
  return nodes.flatMap((node): Array<Node> => {
    if (typeof node === "string") return node.toLowerCase().includes(q) ? [node] : []
    const kept = filter(node.children, q)
    return kept.length ? [folder(node.name, ...kept)] : []
  })
}

function TreeNode({
  node,
  path,
  active,
  onSelect,
  open,
}: {
  node: Node
  path: string
  active: string
  onSelect: (path: string) => void
  open: boolean
}) {
  if (typeof node === "string") {
    const at = `${path}/${node}`
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={active === at}
          onClick={() => onSelect(at)}
          className="h-8 rounded-lg"
          render={<a href="#" />}
        >
          <File />
          <span>{node}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  const { name, children } = node
  return (
    <SidebarMenuItem>
      <Collapsible
        // A new key when filtering starts or stops resets the folder to `open`.
        key={String(open)}
        defaultOpen={open || active.startsWith(`${path}/${name}/`)}
      >
        <CollapsibleTrigger render={<SidebarMenuButton className="h-8 rounded-lg" />}>
          <ChevronRight className="transition-transform duration-200 group-data-panel-open/menu-button:rotate-90" />
          <Folder className="group-data-panel-open/menu-button:hidden" />
          <FolderOpen className="hidden group-data-panel-open/menu-button:block" />
          <span>{name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub className="mr-0 pr-0">
            {children.map((child) => (
              <TreeNode
                key={nameOf(child)}
                node={child}
                path={`${path}/${name}`}
                active={active}
                onSelect={onSelect}
                open={open}
              />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  )
}

const Page = () => {
  const [version, setVersion] = useState(versions[0])
  const [query, setQuery] = useState("")
  const [active, setActive] = useState("/components/navigation/sidebar.mdx")
  const q = query.trim().toLowerCase()
  const shown = filter(tree, q)

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="gap-3 p-3">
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
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <GalleryVerticalEnd className="size-4" />
                  </span>
                  <span className="grid flex-1 text-left leading-tight">
                    <span className="font-semibold">Documentation</span>
                    <span className="text-xs text-muted-foreground">{version}</span>
                  </span>
                  <ChevronsUpDown className="ml-auto" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-56 rounded-xl" align="start">
                  {versions.map((v) => (
                    <DropdownMenuItem key={v} onClick={() => setVersion(v)}>
                      {v}
                      {v === versions[0] && (
                        <span className="text-xs text-muted-foreground">latest</span>
                      )}
                      {v === version && <Check className="ml-auto" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <SidebarInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter files"
              className="rounded-lg pl-8"
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium uppercase">
              Files
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {shown.map((node) => (
                  <TreeNode
                    key={nameOf(node)}
                    node={node}
                    path=""
                    active={active}
                    onSelect={setActive}
                    open={q !== ""}
                  />
                ))}
              </SidebarMenu>
              {shown.length === 0 && (
                <p className="px-2 py-1 text-sm text-muted-foreground">
                  No file matches “{query}”.
                </p>
              )}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="truncate font-mono text-sm text-muted-foreground">
            {active.slice(1)}
          </span>
        </header>
        <main className="flex flex-1 flex-col gap-3 p-6">
          <div className="h-8 w-1/3 rounded-lg bg-muted/60" />
          <div className="h-4 w-2/3 rounded bg-muted/60" />
          <div className="h-4 w-1/2 rounded bg-muted/60" />
          <div className="mt-3 h-48 rounded-xl bg-muted/60" />
        </main>
      </div>
    </SidebarProvider>
  )
}

export default Page
