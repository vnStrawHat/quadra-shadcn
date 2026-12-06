import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import type { Column, ColumnDef, SortingState } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Deploy = { service: string; version: string; duration: number; finished: string }

const deploys: Array<Deploy> = [
  { service: "api-gateway", version: "v4.12.0", duration: 184, finished: "2026-12-04 09:12" },
  { service: "billing", version: "v2.8.3", duration: 412, finished: "2026-12-05 14:40" },
  { service: "search", version: "v1.30.1", duration: 96, finished: "2026-12-03 17:05" },
  { service: "auth", version: "v3.2.0", duration: 251, finished: "2026-12-05 08:21" },
  { service: "notifications", version: "v2.3.0", duration: 330, finished: "2026-12-02 11:58" },
]

// Click a header: ascending, descending, then back to the data's own order.
function SortHeader({ column, title }: { column: Column<Deploy>; title: string }) {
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

const columns: Array<ColumnDef<Deploy>> = [
  {
    accessorKey: "service",
    header: ({ column }) => <SortHeader column={column} title="Service" />,
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.service}</span>,
  },
  { accessorKey: "version", header: "Version", enableSorting: false },
  {
    accessorKey: "duration",
    header: ({ column }) => <SortHeader column={column} title="Duration" />,
    cell: ({ row }) => <span className="tabular-nums">{row.original.duration}s</span>,
  },
  {
    accessorKey: "finished",
    header: ({ column }) => <SortHeader column={column} title="Finished" />,
  },
]

const DataTableSortingDemo = () => {
  const [sorting, setSorting] = useState<SortingState>([{ id: "finished", desc: true }])

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data: deploys,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    sortDescFirst: false,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <TableFrame className="mx-auto w-full max-w-xl">
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead
                  key={header.id}
                  aria-sort={
                    header.column.getIsSorted() === "asc"
                      ? "ascending"
                      : header.column.getIsSorted() === "desc"
                        ? "descending"
                        : undefined
                  }
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  )
}

export default DataTableSortingDemo
