// The parts every page of the Kubernetes dashboard shares: the namespace in view and
// the sheet that shows a resource with its tabs. The page parts, the status badge and
// the resource table are the dashboard-01 block's.
import { createContext, useContext } from "react"
import type { ReactNode } from "react"

import type { Namespace } from "@/examples/k8s/data"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export { PageTitle, Ratio, StatusBadge, UsageBar, figure } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
export { ResourceTable, SortHeader } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"

// ---- The namespace in view ---------------------------------------------------

export type NamespaceFilter = Namespace | "all"
export const NamespaceContext = createContext<{ namespace: NamespaceFilter; setNamespace: (ns: NamespaceFilter) => void }>({
  namespace: "all",
  setNamespace: () => {},
})
export const useNamespace = () => useContext(NamespaceContext)
export const inNamespace = (ns: NamespaceFilter, item: { namespace: string }) => ns === "all" || item.namespace === ns

// ---- Small pieces ------------------------------------------------------------

// Label and value pairs, two columns from sm up.
export function Fields({ items }: { items: Array<[string, ReactNode]> }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="truncate text-sm">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

// ---- The detail sheet --------------------------------------------------------

export type SheetTab = { value: string; label: string; content: ReactNode }

export function ResourceSheet({
  open,
  onOpenChange,
  kind,
  name,
  namespace,
  status,
  actions,
  tabs,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  kind: string
  name: string
  namespace?: string
  status?: ReactNode
  actions?: ReactNode
  tabs: Array<SheetTab>
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl">
        <SheetHeader className="border-b">
          <div className="flex items-center gap-2 pr-8 text-xs text-muted-foreground">
            <span>{kind}</span>
            {namespace && (
              <>
                <span>·</span>
                <span>{namespace}</span>
              </>
            )}
          </div>
          <SheetTitle className="font-mono text-base break-all">{name}</SheetTitle>
          <SheetDescription className="sr-only">
            {kind} {name}
          </SheetDescription>
          {(status || actions) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {status}
              <div className="ml-auto flex gap-2">{actions}</div>
            </div>
          )}
        </SheetHeader>
        <Tabs defaultValue={tabs[0]?.value} className="min-h-0 flex-1 gap-0">
          <div className="border-b px-4 py-2">
            <TabsList variant="line">
              {tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <ScrollArea className="min-h-0 flex-1">
            {tabs.map((t) => (
              <TabsContent key={t.value} value={t.value} className="p-4">
                {t.content}
              </TabsContent>
            ))}
          </ScrollArea>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}

// Every page takes ?open=<name>, the resource whose sheet is open, so ⌘K and links
// can land on it.
export const validateOpen = (search: Record<string, unknown>): { open?: string } => ({
  open: typeof search.open === "string" ? search.open : undefined,
})
