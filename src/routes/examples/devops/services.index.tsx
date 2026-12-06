import { useMemo, useState } from "react"
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import type { ColumnDef, SortingState } from "@tanstack/react-table"
import {
  ArrowUpDown,
  BellOff,
  ChevronLeft,
  ChevronRight,
  Copy,
  Ellipsis,
  ExternalLink,
  RotateCw,
  Search,
} from "lucide-react"
import { toast } from "sonner"

import type { Health, Service } from "@/examples/devops/data"
import { healthDot, healthLabel, services, sonnerId } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Card } from "@/components/ui/card"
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/devops/services/")({
  component: ServicesPage,
})

const teams = [{ value: "all", label: "All teams" }, ...[...new Set(services.map((s) => s.team))].sort().map((t) => ({ value: t, label: t }))]

function ServicesPage() {
  const navigate = useNavigate()
  const [sorting, setSorting] = useState<SortingState>([])
  const [query, setQuery] = useState("")
  const [health, setHealth] = useState<Array<string>>(["all"])
  const [team, setTeam] = useState("all")
  const [muted, setMuted] = useState<Set<string>>(() => new Set(["email-worker"]))
  const [selected, setSelected] = useState<Record<string, boolean>>({})

  const data = useMemo(
    () =>
      services.filter(
        (s) => (health[0] === "all" || health.includes(s.health)) && (team === "all" || s.team === team),
      ),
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

  const columns: Array<ColumnDef<Service>> = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          aria-label="Select all"
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Select ${row.original.name}`}
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(v)}
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button variant="ghost" size="xs" className="-ml-2" onClick={() => column.toggleSorting()}>
          Service
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="flex min-w-48 flex-col">
          <Link
            to="/examples/devops/services/$id"
            params={{ id: row.original.id }}
            className="flex items-center gap-1.5 font-medium hover:underline"
          >
            {row.original.name}
            {muted.has(row.original.id) && <BellOff className="size-3 text-muted-foreground" />}
          </Link>
          <span className="text-xs text-muted-foreground">
            {row.original.team} · {row.original.language}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "health",
      header: "Health",
      cell: ({ row }) => {
        const h: Health = row.original.health
        return (
          <Badge variant="outline">
            <span className={cn("size-1.5 rounded-full", healthDot[h])} />
            {healthLabel[h]}
          </Badge>
        )
      },
    },
    { accessorKey: "version", header: "Version", cell: ({ getValue }) => <code className="text-xs">{getValue<string>()}</code> },
    {
      accessorKey: "replicas",
      header: ({ column }) => (
        <Button variant="ghost" size="xs" className="-ml-2" onClick={() => column.toggleSorting()}>
          Replicas
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="tabular-nums">
          {row.original.replicas}
          <span className="text-muted-foreground">/{row.original.maxReplicas}</span>
        </span>
      ),
    },
    {
      accessorKey: "latencyP95",
      header: ({ column }) => (
        <Button variant="ghost" size="xs" className="-ml-2" onClick={() => column.toggleSorting()}>
          p95
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ getValue }) => <span className="tabular-nums">{getValue<number>()} ms</span>,
    },
    {
      accessorKey: "errorRate",
      header: ({ column }) => (
        <Button variant="ghost" size="xs" className="-ml-2" onClick={() => column.toggleSorting()}>
          Errors
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ getValue }) => {
        const v = getValue<number>()
        return <span className={cn("tabular-nums", v >= 1 && "text-red-600 dark:text-red-400")}>{v.toFixed(2)}%</span>
      },
    },
    {
      accessorKey: "availability",
      header: ({ column }) => (
        <Button variant="ghost" size="xs" className="-ml-2" onClick={() => column.toggleSorting()}>
          Availability
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <span className={cn("tabular-nums", row.original.availability < row.original.sloTarget && "text-amber-600 dark:text-amber-400")}>
          {row.original.availability.toFixed(2)}%
        </span>
      ),
    },
    {
      id: "actions",
      enableSorting: false,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon-xs" aria-label="Row actions" />}>
            <Ellipsis />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              onClick={() => navigate({ to: "/examples/devops/services/$id", params: { id: row.original.id } })}
            >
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
    },
  ]

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table is the documented way to drive ui/table; no React Compiler here
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter: query, rowSelection: selected },
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onGlobalFilterChange: setQuery,
    onRowSelectionChange: setSelected,
    globalFilterFn: (row, _id, value: string) =>
      `${row.original.name} ${row.original.team} ${row.original.language}`.toLowerCase().includes(value.toLowerCase()),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 8 } },
  })

  const selectedIds = Object.keys(selected).filter((id) => selected[id])
  const { pageIndex } = table.getState().pagination

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Services</h1>
        <p className="text-sm text-muted-foreground">Right-click a row for quick actions.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <InputGroup className="w-full sm:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search services…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </InputGroup>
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
          <SelectTrigger size="sm" className="w-36">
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
        {selectedIds.length > 0 && (
          <Button size="sm" variant="secondary" className="ml-auto" onClick={() => restart(selectedIds)}>
            <RotateCw />
            Restart {selectedIds.length} selected
          </Button>
        )}
      </div>

      <Card className="py-0">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => (
                  <TableHead key={header.id}>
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
                  No services match these filters.
                </TableCell>
              </TableRow>
            )}
            {table.getRowModel().rows.map((row) => (
              <ContextMenu key={row.id}>
                <ContextMenuTrigger render={<TableRow data-state={row.getIsSelected() ? "selected" : undefined} />}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </ContextMenuTrigger>
                <ContextMenuContent className="w-52">
                  <ContextMenuGroup>
                    <ContextMenuLabel>{row.original.name}</ContextMenuLabel>
                    <ContextMenuItem
                      onClick={() => navigate({ to: "/examples/devops/services/$id", params: { id: row.original.id } })}
                    >
                      <ExternalLink />
                      Open details
                    </ContextMenuItem>
                    <ContextMenuItem onClick={() => restart([row.original.id])}>
                      <RotateCw />
                      Restart
                      <ContextMenuShortcut>R</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuCheckboxItem
                      checked={muted.has(row.original.id)}
                      onCheckedChange={() => toggleMute(row.original.id)}
                    >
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
            ))}
          </TableBody>
        </Table>
      </Card>

      <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>
          {selectedIds.length} of {table.getFilteredRowModel().rows.length} selected
        </span>
        <ButtonGroup>
          <Button variant="outline" size="sm" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
            <ChevronLeft />
            Previous
          </Button>
          <ButtonGroupText className="text-xs tabular-nums">
            Page {pageIndex + 1} of {Math.max(1, table.getPageCount())}
          </ButtonGroupText>
          <Button variant="outline" size="sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
            Next
            <ChevronRight />
          </Button>
        </ButtonGroup>
      </div>
    </>
  )
}
