import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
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

type AuditEvent = { id: number; actor: string; action: string; target: string }

const actors = ["Ava Chen", "Leo Park", "Priya Nair", "Sam Ortiz", "Mia Rossi"]
const actions = ["signed in", "created token", "changed role", "removed member", "exported logs"]
const targets = ["console", "ci-deploy", "billing-admin", "leo@acme.com", "audit-2026-12"]

const events: Array<AuditEvent> = Array.from({ length: 36 }, (_, i) => ({
  id: 4100 + i,
  actor: actors[i % actors.length],
  action: actions[(i * 3) % actions.length],
  target: targets[(i * 7) % targets.length],
}))

const columns: Array<ColumnDef<AuditEvent>> = [
  {
    accessorKey: "id",
    header: "Event",
    cell: ({ row }) => <span className="font-mono text-xs">#{row.original.id}</span>,
  },
  { accessorKey: "actor", header: "Actor" },
  { accessorKey: "action", header: "Action" },
  { accessorKey: "target", header: "Target" },
]

// One search box filters every column; the footer pages through what is left.
const DataTableFilterDemo = () => {
  const [query, setQuery] = useState("")

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data: events,
    columns,
    state: { globalFilter: query },
    onGlobalFilterChange: setQuery,
    initialState: { pagination: { pageSize: 6 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const { pageIndex } = table.getState().pagination
  const rows = table.getRowModel().rows

  return (
    <TableFrame className="mx-auto w-full max-w-2xl">
      <div className="flex items-center gap-3 border-b bg-muted/30 p-2">
        <InputGroup className="max-w-xs">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Filter events…"
            aria-label="Filter events"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
        <span className="text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} events
        </span>
      </div>
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                No events match “{query}”.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-2 text-sm text-muted-foreground">
        <span>
          Page {Math.min(pageIndex + 1, Math.max(table.getPageCount(), 1))} of{" "}
          {Math.max(table.getPageCount(), 1)}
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

export default DataTableFilterDemo
