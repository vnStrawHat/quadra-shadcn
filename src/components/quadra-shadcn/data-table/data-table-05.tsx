import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Copy,
  MoreHorizontal,
  Search,
  SquareCheck,
  UserX,
  X,
} from "lucide-react"
import type {
  Column,
  ColumnDef,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Member = { id: string; name: string; email: string; role: string; status: "Active" | "Invited" | "Suspended"; seen: number }

const first = ["Ava", "Leo", "Priya", "Sam", "Mia", "Noah", "Lina", "Omar", "Yuki", "Elena", "Ben", "Zara"]
const last = ["Chen", "Park", "Nair", "Ortiz", "Rossi", "Berg", "Haddad", "Sato", "Novak", "Okafor"]
const roles = ["Owner", "Admin", "Developer", "Developer", "Viewer"]
const statuses = ["Active", "Active", "Active", "Invited", "Suspended"] as const

const members: Array<Member> = Array.from({ length: 28 }, (_, i) => {
  const name = `${first[i % first.length]} ${last[(i * 3) % last.length]}`
  return {
    id: `m${i + 1}`,
    name,
    email: `${name.split(" ")[0].toLowerCase()}.${i + 1}@northwind.dev`,
    role: roles[(i * 2) % roles.length],
    status: statuses[(i * 3) % statuses.length],
    seen: (i * 17) % 60,
  }
})

const dot = { Active: "bg-teal-400", Invited: "bg-sky-400", Suspended: "bg-orange-400" }

function SortHeader({ column, title }: { column: Column<Member>; title: string }) {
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

const columns: Array<ColumnDef<Member>> = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all on this page"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.name}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <SortHeader column={column} title="Name" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.name}</span>
        <span className="text-xs text-muted-foreground">{row.original.email}</span>
      </div>
    ),
    enableHiding: false,
  },
  { accessorKey: "role", header: ({ column }) => <SortHeader column={column} title="Role" /> },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant="outline">
        <span className={`size-1.5 rounded-full ${dot[row.original.status]}`} />
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "seen",
    header: ({ column }) => <SortHeader column={column} title="Last seen" />,
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {row.original.seen === 0 ? "Just now" : `${row.original.seen} min ago`}
      </span>
    ),
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.name}`} />}
        >
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => navigator.clipboard?.writeText(row.original.email)}>
            <Copy />
            Copy email
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <UserX />
            Suspend
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
]

const label: Record<string, string> = { role: "Role", status: "Status", seen: "Last seen" }

// Everything together: filter, sort, hide columns, select, act on a row, page.
// The controls sit in a bar above the header, the pages in one below; columns
// are ruled apart.
const DataTableFullDemo = () => {
  const [sorting, setSorting] = useState<SortingState>([])
  const [query, setQuery] = useState("")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data: members,
    columns,
    getRowId: (member) => member.id,
    state: { sorting, globalFilter: query, columnVisibility, rowSelection },
    onSortingChange: setSorting,
    sortDescFirst: false,
    onGlobalFilterChange: setQuery,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    initialState: { pagination: { pageSize: 8 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const rows = table.getRowModel().rows
  const pageCount = Math.max(table.getPageCount(), 1)
  const selected = table.getFilteredSelectedRowModel().rows.length

  return (
    <TableFrame className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-center gap-2 border-b bg-muted/30 p-2">
        {selected > 0 && (
          <Button variant="outline" size="sm" aria-label={`Clear selection of ${selected}`} onClick={() => table.resetRowSelection()}>
            <SquareCheck data-icon="inline-start" className="text-primary" />
            {selected} selected
            <X data-icon="inline-end" />
          </Button>
        )}
        <InputGroup className="max-w-56">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Filter members…"
            aria-label="Filter members"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
        <span className="text-sm text-muted-foreground">{table.getFilteredRowModel().rows.length} results</span>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="ml-auto" />}>
            <Columns3 data-icon="inline-start" />
            Columns
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(checked) => column.toggleVisibility(checked)}
                >
                  {label[column.id]}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Table className="[&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r">
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead key={header.id} className={header.id === "select" || header.id === "actions" ? "w-10" : undefined}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-24 text-center text-muted-foreground">
                No members match “{query}”.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-2 text-sm text-muted-foreground">
        <span>
          Page {Math.min(table.getState().pagination.pageIndex + 1, pageCount)} of {pageCount}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous page"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next page"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          <ChevronRight />
        </Button>
      </div>
    </TableFrame>
  )
}

export default DataTableFullDemo
