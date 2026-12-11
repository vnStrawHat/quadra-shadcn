// The list of a list page, edge to edge under the title and ruled above and below
// only: a 40px bar with the search, the filters and, at its right, "Columns" and the
// list's action; a 32px header whose columns sort; one-line 32px rows with their columns
// ruled apart and their actions pinned at the end; and a 40px foot with the count at its
// left and the pager at its right. Every control in the bars is 28px (sm), the first and
// last of them on the page's 16px edge. Built on @tanstack/react-table.
import { useEffect, useState } from "react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table"
import type { ComponentProps, ReactNode } from "react"
import type { Column, ColumnDef, SortingState, VisibilityState } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Columns3, Search } from "lucide-react"

import { Blank, selectedRow } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// ---- The frame ---------------------------------------------------------------

// From lg up: the table's own container scrolls, under a head that stays. An empty
// table gives its room to the "nothing here" line below it.
const filled =
  "lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:[&>[data-slot=table-container]]:min-h-0 lg:[&>[data-slot=table-container]]:flex-1 lg:[&>[data-slot=table-container]]:overflow-y-auto lg:[&>[data-slot=table-container]:has(tbody:empty)]:flex-none lg:[&_thead]:sticky lg:[&_thead]:top-0 lg:[&_thead]:z-20"

// The frame of a list: a bar, the table, a foot. A bar with nothing to show is left out.
// `inset`: inside a cell or a card, which rules it above; its foot keeps a rule below.
// `fill`: the frame takes the height it is given (a `Fill` page, or a cell marked
// `fill`): the bars and the table head stay put and the rows scroll.
export function ListFrame({
  bar,
  count,
  note,
  pager,
  inset,
  fill,
  className,
  children,
  ...rest
}: {
  // The toolbar: a `ListSearch`, filters, then the list's action in an `ml-auto` group.
  bar?: ReactNode
  // At the foot's left: "14 services", "2 of 14 services", "1–50 of 120".
  count?: ReactNode
  // A hint in the foot, after the count.
  note?: ReactNode
  pager?: ReactNode
  inset?: boolean
  fill?: boolean
  className?: string
  children: ReactNode
  "aria-label"?: string
}) {
  return (
    <TableFrame {...rest} role="region" className={cn("rounded-none border-x-0", inset && "border-y-0", fill && filled, className)}>
      {/* A filter does not change its width with what is picked */}
      {bar && (
        <div className="flex min-h-10 shrink-0 flex-wrap items-center gap-2 border-b bg-muted/30 px-4 py-1 [&_[data-slot=select-trigger]]:min-w-36">{bar}</div>
      )}
      {children}
      {(pager || note || count !== undefined) && (
        <div className={cn("relative mt-auto flex h-10 shrink-0 items-center gap-3 border-t bg-muted/30 px-4 text-sm text-muted-foreground", inset && "h-[41px] border-b")}>
          {count !== undefined && <span className="font-mono text-xs whitespace-nowrap tabular-nums">{count}</span>}
          <span className="mr-auto min-w-0 truncate">{note}</span>
          {pager}
        </div>
      )}
    </TableFrame>
  )
}

// The search field that starts a list's toolbar. `label` is its name and its placeholder.
export function ListSearch({ value, onChange, label, className }: { value: string; onChange: (value: string) => void; label: string; className?: string }) {
  return (
    <InputGroup className={cn("h-7 w-full sm:max-w-56", className)}>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput type="search" aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} />
    </InputGroup>
  )
}

// ---- Row actions -------------------------------------------------------------

// One column, pinned at the end while the table scrolls sideways and as wide as its
// buttons. Opaque, with its own leading rule: the rows pass under it.
const pin = "sticky right-0 w-px shadow-[-1px_0_0_var(--border)]"

export function ActionsHead() {
  return (
    <TableHead className={cn(pin, "z-20 bg-(--table-head,var(--muted))")}>
      <span className="sr-only">Actions</span>
    </TableHead>
  )
}

// The cell that holds a row's `RowAction`s: neutral ones first, the one that removes last.
export function RowActions({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <TableCell className={cn(pin, "z-10 bg-background group-hover/row:bg-(--table-head,var(--muted))", className)}>
      <div className="flex items-center justify-end gap-1">{children}</div>
    </TableCell>
  )
}

// neutral: edit, view, download. run: starts something (run, test, preview). warn:
// resets. danger: deletes, revokes, removes. The coloured tones sit on the destructive
// variant and replace its colours class for class.
const actionTones = {
  neutral: "",
  run: "bg-(--primary-ink,var(--primary))/10 text-(--primary-ink,var(--primary)) hover:bg-(--primary-ink,var(--primary))/20 focus-visible:border-primary/40 focus-visible:ring-primary/20 dark:bg-(--primary-ink,var(--primary))/20 dark:hover:bg-(--primary-ink,var(--primary))/30 dark:focus-visible:ring-primary/40",
  warn: "bg-(--warning,var(--color-amber-500))/10 text-(--warning-ink,var(--color-amber-800)) hover:bg-(--warning,var(--color-amber-500))/20 focus-visible:border-(--warning,var(--color-amber-500))/40 focus-visible:ring-(--warning,var(--color-amber-500))/20 dark:bg-(--warning,var(--color-amber-500))/15 dark:text-(--warning-ink,var(--color-amber-400)) dark:hover:bg-(--warning,var(--color-amber-500))/25 dark:focus-visible:ring-(--warning,var(--color-amber-500))/40",
  danger: "text-(--destructive-ink,var(--color-red-700)) dark:text-(--destructive-ink,var(--destructive))",
}

// One action of a row: a 24px icon button. `label` is its accessible name and its
// tooltip; the child is the icon.
export function RowAction({
  label,
  tone = "neutral",
  className,
  children,
  ...props
}: { label: string; tone?: keyof typeof actionTones } & Omit<ComponentProps<typeof Button>, "variant" | "size" | "aria-label">) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant={tone === "neutral" ? "outline" : "destructive"} size="icon-xs" aria-label={label} className={cn(actionTones[tone], className)} {...props} />}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// ---- The table ---------------------------------------------------------------

// What a column may say about itself in its `meta`.
export type ColumnMeta = {
  // Its name in the "Columns" menu, where its header is not a string.
  label?: string
  // A column of figures: its head and its cells are set at the right.
  right?: boolean
  // On its cells.
  className?: string
}

// A sortable column's header: the title at the cell's padding, the direction at its far
// edge. A click sorts ascending, the next descending, the next not at all. The table
// draws it for every column whose `header` is a string and that can sort.
export function SortHeader<T>({ column, right, children }: { column: Column<T>; right?: boolean; children: ReactNode }) {
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("-mx-2 w-[calc(100%+1rem)] justify-between px-2 text-sm text-muted-foreground", right && "flex-row-reverse")}
      onClick={column.getToggleSortingHandler()}
    >
      {children}
      <Icon data-icon="inline-end" aria-hidden="true" className={cn(!sorted && "text-muted-foreground/60")} />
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
  action,
  actions,
  onOpen,
  selected,
  pageSize = 50,
  initialSort = [],
  noun,
  note,
  inset,
  fill,
  className,
}: {
  data: Array<T>
  // A column whose `header` is a string and that has a value (`accessorKey`,
  // `accessorFn`) sorts by it; `enableSorting: false` stops that. The column that names
  // the row takes `enableHiding: false`. See `ColumnMeta` for `meta`.
  columns: Array<ColumnDef<T>>
  rowId: (row: T) => string
  // What the search box matches a row against.
  searchText: (row: T) => string
  placeholder: string
  // Controls beside the search box, 28px (sm) each.
  filters?: ReactNode
  // The list's action (create, refresh): a `size="sm"` Button, last in the toolbar.
  action?: ReactNode
  // A row's actions, as `RowAction`s: the pinned last column.
  actions?: (row: T) => ReactNode
  // A click or Enter anywhere on a row: for a list with a `Pane` beside it. Where a row
  // opens a sheet, the cell that names it is a `rowLink` button instead.
  onOpen?: (row: T) => void
  // The row picked for the pane.
  selected?: (row: T) => boolean
  pageSize?: number
  initialSort?: SortingState
  // The singular of what a row is, for the count: "3 services".
  noun: string
  // A hint in the foot, after the count.
  note?: ReactNode
  inset?: boolean
  fill?: boolean
  className?: string
}) {
  const [sorting, setSorting] = useState<SortingState>(initialSort)
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [query, setQuery] = useState("")

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table drives ui/table; no React Compiler here
  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnVisibility, globalFilter: query },
    getRowId: rowId,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setQuery,
    globalFilterFn: (row, _id, value: string) => searchText(row.original).toLowerCase().includes(value.trim().toLowerCase()),
    sortDescFirst: false,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    // A change of the rows (an edit, a delete) keeps the page; a new search goes back to
    // the first, and a page that emptied shows the one before.
    autoResetPageIndex: false,
  })
  const pages = Math.max(1, table.getPageCount())
  const pageIndex = Math.min(table.getState().pagination.pageIndex, pages - 1)
  useEffect(() => {
    if (table.getState().pagination.pageIndex !== pageIndex) table.setPageIndex(pageIndex)
  })
  const rows = table.getRowModel().rows
  const matched = table.getFilteredRowModel().rows.length
  // "service" to "services", "entry" to "entries", "batch" to "batches"
  const nouns = (n: number) => (n === 1 ? noun : noun.replace(/([^aeiou])y$/, "$1ie").replace(/(s|x|ch|sh)$/, "$1e") + "s")
  const meta = (column: Column<T>) => column.columnDef.meta as ColumnMeta | undefined
  const label = (column: Column<T>) => meta(column)?.label ?? (typeof column.columnDef.header === "string" ? column.columnDef.header : column.id)

  // A new page starts at its first row: in a filled list the rows scroll in the table's own container.
  function turn(to: number, from: HTMLElement) {
    table.setPageIndex(to)
    from.closest("[data-slot=table-frame]")?.querySelector("[data-slot=table-container]")?.scrollTo({ top: 0 })
  }

  return (
    <ListFrame
      inset={inset}
      fill={fill}
      className={className}
      bar={
        <>
          <ListSearch
            value={query}
            onChange={(value) => {
              setQuery(value)
              table.setPageIndex(0)
            }}
            label={placeholder}
          />
          {filters}
          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
                <Columns3 data-icon="inline-start" aria-hidden="true" />
                Columns
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto min-w-40">
                {table
                  .getAllLeafColumns()
                  .filter((c) => c.getCanHide())
                  .map((c) => (
                    <DropdownMenuCheckboxItem key={c.id} checked={c.getIsVisible()} onCheckedChange={(v) => c.toggleVisibility(v)}>
                      {label(c)}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {action}
          </div>
        </>
      }
      count={
        pages > 1
          ? `${pageIndex * pageSize + 1}–${pageIndex * pageSize + rows.length} of ${matched}`
          : matched === data.length
            ? `${matched} ${nouns(matched)}`
            : `${matched} of ${data.length} ${nouns(data.length)}`
      }
      note={note ?? (onOpen && "Click a row for details")}
      pager={
        pages > 1 && (
          <nav aria-label="Pages" className="flex items-center gap-2">
            <span className="tabular-nums">
              Page {pageIndex + 1} of {pages}
            </span>
            <Button variant="outline" size="icon-sm" aria-label="Previous page" disabled={!table.getCanPreviousPage()} onClick={(e) => turn(pageIndex - 1, e.currentTarget)}>
              <ChevronLeft />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Next page" disabled={!table.getCanNextPage()} onClick={(e) => turn(pageIndex + 1, e.currentTarget)}>
              <ChevronRight />
            </Button>
          </nav>
        )
      }
    >
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => {
                const { column } = header
                const sorted = column.getIsSorted()
                const text = column.columnDef.header
                return (
                  <TableHead
                    key={header.id}
                    aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
                    className={cn(meta(column)?.right && "text-right")}
                  >
                    {header.isPlaceholder ? null : typeof text === "string" && column.getCanSort() ? (
                      <SortHeader column={column} right={meta(column)?.right}>
                        {text}
                      </SortHeader>
                    ) : (
                      flexRender(text, header.getContext())
                    )}
                  </TableHead>
                )
              })}
              {actions && <ActionsHead />}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              tabIndex={onOpen ? 0 : undefined}
              aria-selected={selected ? selected(row.original) : undefined}
              className={cn(onOpen && "cursor-pointer", selected?.(row.original) && selectedRow)}
              onClick={(e) => {
                // A click on a control in the row (an action, a switch, a link) is its own.
                if ((e.target as HTMLElement).closest("button, a, [role=menuitem], [role=switch], [role=checkbox]")) return
                onOpen?.(row.original)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target === e.currentTarget) onOpen?.(row.original)
              }}
            >
              {row.getVisibleCells().map((c) => (
                <TableCell key={c.id} className={cn(meta(c.column)?.right && "text-right", meta(c.column)?.className)}>
                  {flexRender(c.column.columnDef.cell, c.getContext())}
                </TableCell>
              ))}
              {actions && <RowActions>{actions(row.original)}</RowActions>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {rows.length === 0 && <Blank>{data.length === 0 ? `No ${nouns(2)} to show` : "Nothing matches the search"}</Blank>}
    </ListFrame>
  )
}
