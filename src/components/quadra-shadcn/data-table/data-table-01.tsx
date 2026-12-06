import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import type { ColumnDef } from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Payment = { id: string; email: string; status: string; amount: number }

const payments: Array<Payment> = [
  { id: "pay_7f3a", email: "ava@northwind.dev", status: "Succeeded", amount: 316 },
  { id: "pay_2c91", email: "leo@acme.com", status: "Processing", amount: 242 },
  { id: "pay_b04e", email: "priya@globex.io", status: "Succeeded", amount: 837 },
  { id: "pay_91d2", email: "sam@initech.co", status: "Failed", amount: 874 },
  { id: "pay_5e6b", email: "mia@umbrella.org", status: "Pending", amount: 721 },
]

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

// Columns say what each cell shows; TanStack Table turns data and columns into
// rows, and ui/table draws them.
const columns: Array<ColumnDef<Payment>> = [
  { accessorKey: "status", header: "Status" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => (
      <div className="text-right font-medium tabular-nums">{usd.format(row.original.amount)}</div>
    ),
  },
]

const DataTableBasicDemo = () => {
  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns non-memoizable functions; this component is not compiled.
  const table = useReactTable({ data: payments, columns, getCoreRowModel: getCoreRowModel() })

  return (
    <TableFrame className="mx-auto w-full max-w-xl">
      <Table>
        <TableHeader className="bg-muted/50">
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

export default DataTableBasicDemo
