import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const invoices = [
  { id: "INV-1001", customer: "Northwind Labs", method: "Card", amount: 250 },
  { id: "INV-1002", customer: "Acme Corp", method: "Bank transfer", amount: 1200 },
  { id: "INV-1003", customer: "Globex", method: "Card", amount: 89.5 },
  { id: "INV-1004", customer: "Initech", method: "PayPal", amount: 430 },
  { id: "INV-1005", customer: "Umbrella", method: "Card", amount: 75 },
]

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const TableBasicDemo = () => (
  <TableFrame className="mx-auto w-full max-w-xl">
    <Table>
      <TableCaption>Invoices issued this week.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.customer}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right tabular-nums">{usd.format(invoice.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableFrame>
)

export default TableBasicDemo
