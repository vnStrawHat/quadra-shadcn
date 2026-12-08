import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const lines = [
  { item: "Pro plan, 12 seats", qty: 12, price: 24 },
  { item: "Audit log retention, 1 year", qty: 1, price: 180 },
  { item: "Priority support", qty: 1, price: 99 },
  { item: "Extra storage, 100 GB", qty: 3, price: 15 },
]

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
const total = lines.reduce((sum, line) => sum + line.qty * line.price, 0)

const TableFooterDemo = () => (
  <TableFrame className="mx-auto w-full max-w-xl">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead className="text-right">Qty</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Subtotal</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line) => (
          <TableRow key={line.item}>
            <TableCell>{line.item}</TableCell>
            <TableCell className="text-right tabular-nums">{line.qty}</TableCell>
            <TableCell className="text-right tabular-nums">{usd.format(line.price)}</TableCell>
            <TableCell className="text-right tabular-nums">{usd.format(line.qty * line.price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right tabular-nums">{usd.format(total)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </TableFrame>
)

export default TableFooterDemo
