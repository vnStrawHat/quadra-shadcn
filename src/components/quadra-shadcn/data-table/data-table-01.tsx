import { useState } from "react"
import type { KeyboardEventHandler, PointerEventHandler } from "react"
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
  GripVertical,
  MoreHorizontal,
  Search,
  UserX,
} from "lucide-react"
import type {
  Column,
  ColumnDef,
  ColumnOrderState,
  Header,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table"
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core"
import type { DragEndEvent } from "@dnd-kit/core"
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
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

const status = {
  Active: { dot: "bg-teal-400", text: "text-teal-600 dark:text-teal-400" },
  Invited: { dot: "bg-sky-400", text: "text-sky-600 dark:text-sky-400" },
  Suspended: { dot: "bg-orange-400", text: "text-orange-600 dark:text-orange-400" },
}

// Badge 06: a status badge whose dot pings.
function StatusBadge({ value }: { value: Member["status"] }) {
  const s = status[value]
  return (
    <Badge variant="outline" className={cn("gap-1.5", s.text)}>
      <span className="relative flex size-2">
        <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", s.dot)} />
        <span className={cn("relative inline-flex size-2 rounded-full", s.dot)} />
      </span>
      {value}
    </Badge>
  )
}

// The title at the cell's padding, the sort icon at its right edge.
function SortHeader({ column, title }: { column: Column<Member>; title: string }) {
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-mx-2 w-[calc(100%+1rem)] justify-between px-2 text-muted-foreground"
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
    cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    enableHiding: false,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <span className="text-muted-foreground">{row.original.email}</span>,
  },
  { accessorKey: "role", header: ({ column }) => <SortHeader column={column} title="Role" /> },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge value={row.original.status} />,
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
          render={<Button variant="ghost" size="icon-xs" aria-label={`Actions for ${row.original.name}`} />}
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

const label: Record<string, string> = { name: "Name", email: "Email", role: "Role", status: "Status", seen: "Last seen" }

// The ticks centred in their ruled column (ui/table drops only their right padding).
const checkboxColumn = "w-10 px-0 [&_[role=checkbox]]:mx-auto"

// The ticks and the row menu stay put. Every other column moves: drag its header
// (a click still sorts), or Tab to its hidden grip and use Space, the arrows, Space.
const pinned = new Set(["select", "actions"])
const initialOrder: ColumnOrderState = ["select", "name", "email", "role", "status", "seen", "actions"]

function MovableHead({ header }: { header: Header<Member, unknown> }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: header.column.id,
  })
  return (
    <TableHead
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn("relative cursor-grab active:cursor-grabbing", isDragging && "z-10 bg-muted")}
      onPointerDown={listeners?.onPointerDown as PointerEventHandler | undefined}
    >
      {flexRender(header.column.columnDef.header, header.getContext())}
      <button
        ref={setActivatorNodeRef}
        type="button"
        aria-label={`Move the ${label[header.column.id]} column`}
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-1/2 focus-visible:left-0.5 focus-visible:flex focus-visible:size-5 focus-visible:-translate-y-1/2 focus-visible:items-center focus-visible:justify-center focus-visible:rounded-sm focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        {...attributes}
        onKeyDown={listeners?.onKeyDown as KeyboardEventHandler | undefined}
      >
        <GripVertical className="size-3.5" />
      </button>
    </TableHead>
  )
}

// Everything together: filter, sort, hide and move columns, select, act on a
// row, page. One-line 32px rows and header between 40px bars whose controls
// are all sm; the columns are ruled apart.
const DataTableFullDemo = () => {
  const [sorting, setSorting] = useState<SortingState>([])
  const [query, setQuery] = useState("")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(initialOrder)
  // A few pixels before a drag starts, so a click on a title still sorts.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const moveColumn = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    setColumnOrder((order) => arrayMove(order, order.indexOf(String(active.id)), order.indexOf(String(over.id))))
  }

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data: members,
    columns,
    getRowId: (member) => member.id,
    state: { sorting, globalFilter: query, columnVisibility, columnOrder, rowSelection },
    onSortingChange: setSorting,
    sortDescFirst: false,
    onGlobalFilterChange: setQuery,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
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
      <div className="flex min-h-10 flex-wrap items-center gap-2 border-b bg-muted/30 px-2 py-1">
        <InputGroup className="h-7 max-w-56">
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
      <DndContext id="data-table-01-columns" sensors={sensors} collisionDetection={closestCenter} onDragEnd={moveColumn}>
        <Table className="[&_th]:h-8 [&_td]:h-8 [&_td]:py-0 [&_td:not(:last-child)]:border-r [&_th:not(:last-child)]:border-r">
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                <SortableContext items={columnOrder.filter((id) => !pinned.has(id))} strategy={horizontalListSortingStrategy}>
                  {group.headers.map((header) =>
                    pinned.has(header.id) ? (
                      <TableHead key={header.id} className={header.id === "select" ? checkboxColumn : "w-10"}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ) : (
                      <MovableHead key={header.id} header={header} />
                    ),
                  )}
                </SortableContext>
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cell.column.id === "select" ? checkboxColumn : undefined}>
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
      </DndContext>
      <div className="flex h-10 items-center gap-2 border-t bg-muted/30 px-2 text-sm text-muted-foreground">
        <span className="mr-auto pl-1">
          {selected} of {table.getFilteredRowModel().rows.length} selected
        </span>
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
