import { Fragment, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, SearchX } from "lucide-react"
import type {
  Column,
  ColumnDef,
  RowSelectionState,
  SortingState,
  Table as TanstackTable,
  VisibilityState,
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

// The one table every IAM page shares: sorting, filtering, selection and
// pagination from @tanstack/react-table, drawn with ui/table and ui/pagination.
// The toolbar gets the table instance so a page can filter and act on rows.
export function DataTable<T>({
  columns,
  data,
  getRowId,
  toolbar,
  footer,
  globalFilter,
  pageSize = 10,
  onRowClick,
  emptyTitle = "No results",
  emptyDescription = "Try a different search or clear the filters.",
}: {
  columns: Array<ColumnDef<T, any>>
  data: Array<T>
  getRowId: (row: T) => string
  toolbar?: (table: TanstackTable<T>) => React.ReactNode
  footer?: (table: TanstackTable<T>) => React.ReactNode
  globalFilter?: string
  pageSize?: number
  onRowClick?: (row: T) => void
  emptyTitle?: string
  emptyDescription?: string
}) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data,
    columns,
    getRowId,
    state: { sorting, columnVisibility, rowSelection, globalFilter },
    initialState: { pagination: { pageSize } },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    autoResetPageIndex: true,
  })

  const rows = table.getRowModel().rows

  return (
    <div className="flex flex-col gap-3">
      {toolbar?.(table)}
      <TableFrame>
        {/* IAM is not on the default layout yet: its rows hold two lines, so they keep their padding */}
        <Table className="[&_td]:py-2">
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  className={cn(onRowClick && "cursor-pointer")}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  onKeyDown={
                    onRowClick
                      ? (event) => event.key === "Enter" && onRowClick(row.original)
                      : undefined
                  }
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={table.getVisibleLeafColumns().length}>
                  <Empty className="py-10">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <SearchX />
                      </EmptyMedia>
                      <EmptyTitle>{emptyTitle}</EmptyTitle>
                      <EmptyDescription>{emptyDescription}</EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableFrame>
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="text-sm text-muted-foreground">
          {footer ? footer(table) : `${table.getFilteredRowModel().rows.length} total`}
        </div>
        <TablePagination table={table} />
      </div>
    </div>
  )
}

function TablePagination<T>({ table }: { table: TanstackTable<T> }) {
  const pageCount = table.getPageCount()
  const current = table.getState().pagination.pageIndex
  if (pageCount <= 1) return null

  // First, last, and the current page with its neighbours.
  const pages = Array.from({ length: pageCount }, (_, i) => i).filter(
    (i) => i === 0 || i === pageCount - 1 || Math.abs(i - current) <= 1
  )

  const go = (index: number) => (event: React.MouseEvent) => {
    event.preventDefault()
    table.setPageIndex(index)
  }

  return (
    <Pagination className="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={go(current - 1)}
            aria-disabled={!table.getCanPreviousPage()}
            className={cn(!table.getCanPreviousPage() && "pointer-events-none opacity-50")}
          />
        </PaginationItem>
        {pages.map((page, i) => (
          <Fragment key={page}>
            {i > 0 && page - pages[i - 1] > 1 && (
              <PaginationItem className="hidden sm:block">
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink href="#" isActive={page === current} onClick={go(page)}>
                {page + 1}
              </PaginationLink>
            </PaginationItem>
          </Fragment>
        ))}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={go(current + 1)}
            aria-disabled={!table.getCanNextPage()}
            className={cn(!table.getCanNextPage() && "pointer-events-none opacity-50")}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

// A sortable column header: click toggles ascending, descending, off.
export function SortHeader<T>({ column, title }: { column: Column<T>; title: string }) {
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2.5 text-muted-foreground"
      onClick={column.getToggleSortingHandler()}
    >
      {title}
      <Icon data-icon="inline-end" />
    </Button>
  )
}
