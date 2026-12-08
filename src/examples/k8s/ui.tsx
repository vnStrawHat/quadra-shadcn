// The parts every page of the Kubernetes dashboard shares: the namespace in view,
// a status badge, one resource table (search, filters, sort, paging) and the sheet
// that shows a resource with its tabs.
import { createContext, useContext, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import type { ReactNode } from "react"
import type { Column, ColumnDef, SortingState } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"

import type { Namespace, Tone } from "@/examples/k8s/data"
import { toneDot } from "@/examples/k8s/data"
import { barTone } from "@/examples/panel"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// ---- The namespace in view ---------------------------------------------------

export type NamespaceFilter = Namespace | "all"
export const NamespaceContext = createContext<{ namespace: NamespaceFilter; setNamespace: (ns: NamespaceFilter) => void }>({
  namespace: "all",
  setNamespace: () => {},
})
export const useNamespace = () => useContext(NamespaceContext)
export const inNamespace = (ns: NamespaceFilter, item: { namespace: string }) => ns === "all" || item.namespace === ns

// ---- Small pieces ------------------------------------------------------------

export function StatusBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <Badge variant="outline" className="whitespace-nowrap">
      <span className={cn("size-1.5 rounded-full", toneDot[tone])} />
      {children}
    </Badge>
  )
}

// A percentage as a thin bar with its number: neutral, amber from 75%, red from 90%.
export function UsageBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex min-w-28 items-center gap-2", className)}>
      <Progress value={value} aria-label={`${value}%`} className={cn("flex-1 [&_[data-slot=progress-track]]:h-1.5", barTone(value))} />
      <span className="w-9 text-right font-mono text-xs tabular-nums text-muted-foreground">{value}%</span>
    </div>
  )
}

// Ready over desired, the way kubectl prints it. The count is red while it is short;
// pass `short` where fewer than all is no fault (a completed job's 0/1).
export function Ratio({ ready, of, short = ready < of, className }: { ready: number; of: number; short?: boolean; className?: string }) {
  return (
    <span className={cn("font-mono whitespace-nowrap tabular-nums", className)}>
      <span className={cn(short && "text-destructive")}>{ready}</span>
      <span className="text-muted-foreground">/{of}</span>
    </span>
  )
}

// A figure in a table cell: mono, so columns of them line up.
export const figure = "font-mono text-xs whitespace-nowrap tabular-nums"

// The title at the cell's padding, the sort icon at its right edge.
export function SortHeader<T>({ column, children }: { column: Column<T>; children: ReactNode }) {
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-mx-2 w-[calc(100%+1rem)] justify-between px-2 text-muted-foreground"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {children}
      <Icon data-icon="inline-end" className={cn(!sorted && "text-muted-foreground/60")} />
    </Button>
  )
}

// Padded, above the page's edge-to-edge content.
export function PageTitle({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 p-4">
      <div>
        <h1 className="text-2xl font-medium">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}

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

// ---- The resource table ------------------------------------------------------

export function ResourceTable<T>({
  data,
  columns,
  rowId,
  searchText,
  placeholder,
  filters,
  onOpen,
  pageSize = 12,
  initialSort = [],
  noun,
}: {
  data: Array<T>
  columns: Array<ColumnDef<T>>
  rowId: (row: T) => string
  searchText: (row: T) => string
  placeholder: string
  filters?: ReactNode
  onOpen: (row: T) => void
  pageSize?: number
  initialSort?: SortingState
  noun: string
}) {
  const [sorting, setSorting] = useState<SortingState>(initialSort)
  const [query, setQuery] = useState("")

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table drives ui/table; no React Compiler here
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter: query },
    getRowId: rowId,
    onSortingChange: setSorting,
    onGlobalFilterChange: setQuery,
    globalFilterFn: (row, _id, value: string) => searchText(row.original).toLowerCase().includes(value.toLowerCase()),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    autoResetPageIndex: true,
  })
  const { pageIndex } = table.getState().pagination
  const shown = table.getFilteredRowModel().rows.length

  return (
    // Edge to edge, ruled above and below only: 40px bars around 32px one-line rows,
    // every control in the bars 28px (sm)
    <TableFrame className="rounded-none border-x-0">
      <div className="flex min-h-10 flex-wrap items-center gap-2 border-b bg-muted/30 px-2 py-1">
        <InputGroup className="h-7 w-full sm:max-w-56">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder={placeholder} aria-label={placeholder} value={query} onChange={(e) => setQuery(e.target.value)} />
        </InputGroup>
        {filters}
        <span className="ml-auto pr-1 font-mono text-xs text-muted-foreground tabular-nums">
          {shown} {noun}
          {shown === 1 ? "" : "s"}
        </span>
      </div>
      <Table className="[&_th]:h-8 [&_td]:h-8 [&_td]:py-0 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r">
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header) => (
                <TableHead key={header.id} className="text-muted-foreground">
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                No {noun}s match. Clear the search or pick another namespace.
              </TableCell>
            </TableRow>
          )}
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              tabIndex={0}
              className="cursor-pointer"
              onClick={(e) => {
                // A click on a control in the row (a menu, a link) is its own.
                if ((e.target as HTMLElement).closest("button, a, [role=menuitem]")) return
                onOpen(row.original)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target === e.currentTarget) onOpen(row.original)
              }}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex h-10 items-center gap-2 border-t bg-muted/30 px-2 text-sm text-muted-foreground">
        <span className="mr-auto pl-1">Click a row for details</span>
        <span className="tabular-nums">
          Page {pageIndex + 1} of {Math.max(1, table.getPageCount())}
        </span>
        <Button variant="outline" size="icon-sm" aria-label="Previous page" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
          <ChevronLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Next page" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
          <ChevronRight />
        </Button>
      </div>
    </TableFrame>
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
