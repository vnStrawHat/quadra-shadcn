import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Trash2 } from "lucide-react"
import type { ColumnDef, RowSelectionState } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Token = { id: string; name: string; scope: string; lastUsed: string }

const initial: Array<Token> = [
  { id: "tok_1", name: "ci-deploy", scope: "deploy:write", lastUsed: "4 min ago" },
  { id: "tok_2", name: "grafana-read", scope: "metrics:read", lastUsed: "1 hour ago" },
  { id: "tok_3", name: "backup-job", scope: "storage:write", lastUsed: "Yesterday" },
  { id: "tok_4", name: "old-laptop", scope: "admin", lastUsed: "94 days ago" },
  { id: "tok_5", name: "zapier", scope: "users:read", lastUsed: "Never" },
]

// The first column selects; a selection brings up its action in the bar above.
const columns: Array<ColumnDef<Token>> = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={table.getIsAllRowsSelected()}
        indeterminate={table.getIsSomeRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.name}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  },
  { accessorKey: "name", header: "Token", cell: ({ row }) => <span className="font-medium">{row.original.name}</span> },
  { accessorKey: "scope", header: "Scope", cell: ({ row }) => <code className="text-xs">{row.original.scope}</code> },
  { accessorKey: "lastUsed", header: "Last used" },
]

const DataTableSelectionDemo = () => {
  const [tokens, setTokens] = useState(initial)
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({
    data: tokens,
    columns,
    getRowId: (token) => token.id,
    state: { rowSelection },
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  })

  const count = Object.keys(rowSelection).length

  const revoke = () => {
    setTokens((all) => all.filter((token) => !rowSelection[token.id]))
    setRowSelection({})
  }

  return (
    <TableFrame className="mx-auto w-full max-w-xl">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
        <span>
          {count} of {tokens.length} selected
        </span>
        {count > 0 && (
          <Button variant="destructive" size="sm" onClick={revoke}>
            <Trash2 data-icon="inline-start" />
            Revoke {count}
          </Button>
        )}
      </div>
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead key={header.id} className={header.id === "select" ? "w-10" : undefined}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {tokens.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-20 text-center text-muted-foreground">
                No tokens left.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableFrame>
  )
}

export default DataTableSelectionDemo
