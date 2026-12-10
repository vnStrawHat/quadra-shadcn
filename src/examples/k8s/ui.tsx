// The parts every page of the Kubernetes dashboard shares: the namespace in view and
// the sheet that shows a resource with its tabs. The page parts, the status badge, the
// resource table and the sheet are the dashboard-01 block's.
import { createContext, useContext } from "react"
import type { ReactNode } from "react"

import type { Namespace } from "@/examples/k8s/data"
import { Cell, Cells, Panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { SheetTabs, SideSheet } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"
import type { SheetTab } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"

export { Blank, Cell, Cells, Facts, Fill, PageTitle, Panel, Ratio, StatusBadge, UsageBar, figure, rowLink, snippet, textLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
export { ResourceTable, RowAction } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"

// ---- The namespace in view ---------------------------------------------------

export type NamespaceFilter = Namespace | "all"
export const NamespaceContext = createContext<{ namespace: NamespaceFilter; setNamespace: (ns: NamespaceFilter) => void }>({
  namespace: "all",
  setNamespace: () => {},
})
export const useNamespace = () => useContext(NamespaceContext)
export const inNamespace = (ns: NamespaceFilter, item: { namespace: string }) => ns === "all" || item.namespace === ns

// ---- The detail sheet --------------------------------------------------------

// A resource opens in the block's record sheet: its name, one row with its kind,
// namespace and status at the left and its actions at the right, then its tabs, each a
// card panel under its head.
export function ResourceSheet({
  onClose,
  kind,
  name,
  namespace,
  status,
  actions,
  tabs,
}: {
  onClose: () => void
  kind: string
  name: string
  namespace?: string
  status?: ReactNode
  actions?: ReactNode
  tabs: Array<SheetTab>
}) {
  return (
    <SideSheet
      title={<span className="font-mono">{name}</span>}
      description={
        <span className="flex flex-wrap items-center gap-2">
          <span>{kind}</span>
          {namespace && <span className="font-mono text-xs">{namespace}</span>}
          {status}
        </span>
      }
      actions={actions}
      size="large"
      flush
      onClose={onClose}
    >
      <SheetTabs label={`${kind} sections`} tabs={tabs} />
    </SideSheet>
  )
}

// A tab that is one thing to read (events, a manifest, a log): a panel of one padded cell.
export function Sole({ children }: { children: ReactNode }) {
  return (
    <Panel>
      <Cells grow>
        <Cell>{children}</Cell>
      </Cells>
    </Panel>
  )
}

// Every page takes ?open=<name>, the resource whose sheet is open, so ⌘K and links
// can land on it.
export const validateOpen = (search: Record<string, unknown>): { open?: string } => ({
  open: typeof search.open === "string" ? search.open : undefined,
})
