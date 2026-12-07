import { useMemo, useState } from "react"
import type { KeyboardEventHandler, PointerEventHandler } from "react"
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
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
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BellOff,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Copy,
  Ellipsis,
  ExternalLink,
  GripVertical,
  RotateCw,
  Search,
} from "lucide-react"
import { toast } from "sonner"

import type { Health, Service } from "@/examples/devops/data"
import { healthDot, healthLabel, services, sonnerId } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/devops/services/")({
  component: ServicesPage,
})

const teams = [{ value: "all", label: "All teams" }, ...[...new Set(services.map((s) => s.team))].sort().map((t) => ({ value: t, label: t }))]

// The columns the Columns menu can hide, by id.
const label: Record<string, string> = {
  team: "Team",
  language: "Language",
  health: "Health",
  version: "Version",
  replicas: "Replicas",
  latencyP95: "p95",
  errorRate: "Errors",
  availability: "Availability",
}

// The ticks centred in their ruled column (ui/table drops only their right padding).
const checkboxColumn = "w-10 px-0 [&_[role=checkbox]]:mx-auto"

const healthText: Record<Health, string> = {
  healthy: "text-emerald-600 dark:text-emerald-400",
  degraded: "text-amber-600 dark:text-amber-400",
  down: "text-red-600 dark:text-red-400",
}

// Badge 06: a status badge whose dot pings.
function HealthBadge({ health }: { health: Health }) {
  return (
    <Badge variant="outline" className={cn("gap-1.5", healthText[health])}>
      <span className="relative flex size-2">
        <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", healthDot[health])} />
        <span className={cn("relative inline-flex size-2 rounded-full", healthDot[health])} />
      </span>
      {healthLabel[health]}
    </Badge>
  )
}

// The title at the cell's padding, the sort icon at its right edge.
function SortHeader({ column, title }: { column: Column<Service>; title: string }) {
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

// The ticks and the row menu stay put. Every other column moves: drag its header
// (a click still sorts), or Tab to its hidden grip and use Space, the arrows, Space.
const pinned = new Set(["select", "actions"])
const initialOrder: ColumnOrderState = [
  "select",
  "name",
  "team",
  "language",
  "health",
  "version",
  "replicas",
  "latencyP95",
  "errorRate",
  "availability",
  "actions",
]

function MovableHead({ header }: { header: Header<Service, unknown> }) {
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
        aria-label={`Move the ${label[header.column.id] ?? "Service"} column`}
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-1/2 focus-visible:left-0.5 focus-visible:flex focus-visible:size-5 focus-visible:-translate-y-1/2 focus-visible:items-center focus-visible:justify-center focus-visible:rounded-sm focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        {...attributes}
        onKeyDown={listeners?.onKeyDown as KeyboardEventHandler | undefined}
      >
        <GripVertical className="size-3.5" />
      </button>
    </TableHead>
  )
}

// Data Table 01 on the service catalogue: a bar of filters above the header, ruled
// columns, the pages below; right-click a row for quick actions.
function ServicesPage() {
  const navigate = useNavigate()
  const [sorting, setSorting] = useState<SortingState>([])
  const [query, setQuery] = useState("")
  const [health, setHealth] = useState<Array<string>>(["all"])
  const [team, setTeam] = useState("all")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(initialOrder)
  // A few pixels before a drag starts, so a click on the title still sorts.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const moveColumn = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    setColumnOrder((order) => arrayMove(order, order.indexOf(String(active.id)), order.indexOf(String(over.id))))
  }
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [muted, setMuted] = useState<Set<string>>(() => new Set(["email-worker"]))

  const data = useMemo(
    () => services.filter((s) => (health[0] === "all" || health.includes(s.health)) && (team === "all" || s.team === team)),
    [health, team],
  )

  const toggleMute = (id: string) => {
    const next = new Set(muted)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setMuted(next)
    toast(next.has(id) ? `Alerts muted for ${id}` : `Alerts resumed for ${id}`, { toasterId: sonnerId })
  }

  const restart = (ids: Array<string>) =>
    toast.success(`Rolling restart started for ${ids.join(", ")}`, {
      toasterId: sonnerId,
      description: "Pods are replaced one at a time.",
    })

  const copy = (id: string) => {
    void navigator.clipboard.writeText(id)
    toast(`Copied “${id}”`, { toasterId: sonnerId })
  }

  const open = (id: string) => navigate({ to: "/examples/devops/services/$id", params: { id } })

  const columns: Array<ColumnDef<Service>> = [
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
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: ({ column }) => <SortHeader column={column} title="Service" />,
      cell: ({ row }) => (
        <Link
          to="/examples/devops/services/$id"
          params={{ id: row.original.id }}
          className="flex items-center gap-1.5 font-medium hover:underline"
        >
          {row.original.name}
          {muted.has(row.original.id) && <BellOff className="size-3 text-muted-foreground" />}
        </Link>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "team",
      header: ({ column }) => <SortHeader column={column} title="Team" />,
      cell: ({ getValue }) => <span className="text-muted-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "language",
      header: "Language",
      cell: ({ getValue }) => <span className="text-muted-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "health",
      header: "Health",
      cell: ({ row }) => <HealthBadge health={row.original.health} />,
    },
    {
      accessorKey: "version",
      header: "Version",
      cell: ({ getValue }) => <code className="text-xs">{getValue<string>()}</code>,
    },
    {
      accessorKey: "replicas",
      header: ({ column }) => <SortHeader column={column} title="Replicas" />,
      cell: ({ row }) => (
        <span className="tabular-nums">
          {row.original.replicas}
          <span className="text-muted-foreground">/{row.original.maxReplicas}</span>
        </span>
      ),
    },
    {
      accessorKey: "latencyP95",
      header: ({ column }) => <SortHeader column={column} title="p95" />,
      cell: ({ getValue }) => <span className="tabular-nums">{getValue<number>()} ms</span>,
    },
    {
      accessorKey: "errorRate",
      header: ({ column }) => <SortHeader column={column} title="Errors" />,
      cell: ({ getValue }) => {
        const v = getValue<number>()
        return <span className={cn("tabular-nums", v >= 1 && "text-red-600 dark:text-red-400")}>{v.toFixed(2)}%</span>
      },
    },
    {
      accessorKey: "availability",
      header: ({ column }) => <SortHeader column={column} title="Availability" />,
      cell: ({ row }) => (
        <span className={cn("tabular-nums", row.original.availability < row.original.sloTarget && "text-amber-600 dark:text-amber-400")}>
          {row.original.availability.toFixed(2)}%
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon-xs" aria-label={`Actions for ${row.original.name}`} />}>
            <Ellipsis />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={() => open(row.original.id)}>
              <ExternalLink />
              Open
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => restart([row.original.id])}>
              <RotateCw />
              Restart
            </DropdownMenuItem>
            <DropdownMenuCheckboxItem checked={muted.has(row.original.id)} onCheckedChange={() => toggleMute(row.original.id)}>
              Mute alerts
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => copy(row.original.id)}>
              <Copy />
              Copy name
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ]

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table is the documented way to drive ui/table; no React Compiler here
  const table = useReactTable({
    data,
    columns,
    getRowId: (row) => row.id,
    state: { sorting, globalFilter: query, columnVisibility, columnOrder, rowSelection },
    onSortingChange: setSorting,
    sortDescFirst: false,
    onGlobalFilterChange: setQuery,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    onRowSelectionChange: setRowSelection,
    globalFilterFn: (row, _id, value: string) =>
      `${row.original.name} ${row.original.team} ${row.original.language}`.toLowerCase().includes(value.toLowerCase()),
    initialState: { pagination: { pageSize: 8 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const rows = table.getRowModel().rows
  const pageCount = Math.max(table.getPageCount(), 1)
  const selectedIds = table.getFilteredSelectedRowModel().rows.map((row) => row.id)

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-semibold tracking-tight">Services</h1>
        <p className="text-sm text-muted-foreground">Right-click a row for quick actions.</p>
      </div>

      {/* Edge to edge: ruled above and below only */}
      <TableFrame className="rounded-none border-x-0">
        {/* 40px bars above and below 32px rows, every control in them 28px (sm) */}
        <div className="flex min-h-10 flex-wrap items-center gap-2 border-b bg-muted/30 px-2 py-1">
          {selectedIds.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => restart(selectedIds)}>
              <RotateCw data-icon="inline-start" />
              Restart
            </Button>
          )}
          <InputGroup className="h-7 max-w-56">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Filter services…"
              aria-label="Filter services"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </InputGroup>
          <span className="text-sm text-muted-foreground">{table.getFilteredRowModel().rows.length} results</span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <ToggleGroup
              variant="outline"
              size="sm"
              spacing={0}
              value={health}
              onValueChange={(v) => setHealth(v.length ? v.slice(-1) : ["all"])}
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              <ToggleGroupItem value="healthy">Healthy</ToggleGroupItem>
              <ToggleGroupItem value="degraded">Degraded</ToggleGroupItem>
              <ToggleGroupItem value="down">Down</ToggleGroupItem>
            </ToggleGroup>
            <Select items={teams} value={team} onValueChange={(v) => setTeam(v ?? "all")}>
              <SelectTrigger size="sm" className="w-36" aria-label="Team">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {teams.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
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
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={moveColumn}>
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
                  <ContextMenu key={row.id}>
                    <ContextMenuTrigger render={<TableRow data-state={row.getIsSelected() ? "selected" : undefined} />}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className={cell.column.id === "select" ? checkboxColumn : undefined}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </ContextMenuTrigger>
                    <ContextMenuContent className="w-52">
                      <ContextMenuGroup>
                        <ContextMenuLabel>{row.original.name}</ContextMenuLabel>
                        <ContextMenuItem onClick={() => open(row.original.id)}>
                          <ExternalLink />
                          Open details
                        </ContextMenuItem>
                        <ContextMenuItem onClick={() => restart([row.original.id])}>
                          <RotateCw />
                          Restart
                          <ContextMenuShortcut>R</ContextMenuShortcut>
                        </ContextMenuItem>
                        <ContextMenuCheckboxItem checked={muted.has(row.original.id)} onCheckedChange={() => toggleMute(row.original.id)}>
                          Mute alerts
                        </ContextMenuCheckboxItem>
                      </ContextMenuGroup>
                      <ContextMenuSeparator />
                      <ContextMenuItem onClick={() => copy(row.original.id)}>
                        <Copy />
                        Copy name
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-24 text-center text-muted-foreground">
                    No services match these filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DndContext>

        <div className="flex h-10 items-center gap-2 border-t bg-muted/30 px-2 text-sm text-muted-foreground">
          <span className="mr-auto pl-1">
            {selectedIds.length} of {table.getFilteredRowModel().rows.length} selected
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
    </>
  )
}
