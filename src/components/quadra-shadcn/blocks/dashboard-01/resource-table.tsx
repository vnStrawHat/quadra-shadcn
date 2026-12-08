// The table of a list page, edge to edge under the title and ruled above and below
// only: a 40px bar with the search and the filters, a 32px header, one-line 32px rows
// with their columns ruled apart, and a 40px pager bar. Every control in the bars is
// 28px (sm). Built on @tanstack/react-table.
import { useState } from "react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table"
import type { ReactNode } from "react"
import type { Column, ColumnDef, SortingState } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// A sortable column's header: the title at the cell's padding, the sort icon at its right edge.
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
  // What the search box matches a row against.
  searchText: (row: T) => string
  placeholder: string
  // Controls beside the search box, 28px (sm) each.
  filters?: ReactNode
  // A click or Enter on a row, usually to open its detail sheet.
  onOpen?: (row: T) => void
  pageSize?: number
  initialSort?: SortingState
  // The singular of what a row is, for the count: "3 services".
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
                No {noun}s match. Clear the search or the filters.
              </TableCell>
            </TableRow>
          )}
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              tabIndex={onOpen ? 0 : undefined}
              className={cn(onOpen && "cursor-pointer")}
              onClick={(e) => {
                // A click on a control in the row (a menu, a link) is its own.
                if ((e.target as HTMLElement).closest("button, a, [role=menuitem]")) return
                onOpen?.(row.original)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target === e.currentTarget) onOpen?.(row.original)
              }}
            >
              {row.getVisibleCells().map((c) => (
                <TableCell key={c.id}>{flexRender(c.column.columnDef.cell, c.getContext())}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex h-10 items-center gap-2 border-t bg-muted/30 px-2 text-sm text-muted-foreground">
        <span className="mr-auto pl-1">{onOpen && "Click a row for details"}</span>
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
