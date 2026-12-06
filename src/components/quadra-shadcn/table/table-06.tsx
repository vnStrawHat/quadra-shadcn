import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const services = [
  { name: "api-gateway", p95: "84 ms", errors: "0.12%", uptime: "99.99%" },
  { name: "billing", p95: "142 ms", errors: "1.84%", uptime: "99.71%" },
  { name: "search", p95: "61 ms", errors: "0.04%", uptime: "99.94%" },
  { name: "auth", p95: "42 ms", errors: "0.02%", uptime: "100%" },
]

// The table runs edge to edge under the card's header: its first and last
// cells take the card's padding instead of a frame of their own.
const TableCardDemo = () => (
  <Card className="mx-auto w-full max-w-xl gap-0 pb-0">
    <CardHeader className="border-b pb-4">
      <CardTitle>Services</CardTitle>
      <CardDescription>Last 24 hours, production.</CardDescription>
      <CardAction>
        <Button variant="outline" size="sm">
          View all
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </CardAction>
    </CardHeader>
    <Table className="[&_td:first-child]:pl-4 [&_td:last-child]:pr-4 [&_th:first-child]:pl-4 [&_th:last-child]:pr-4">
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead className="text-right">p95</TableHead>
          <TableHead className="text-right">Errors</TableHead>
          <TableHead className="text-right">Uptime</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {services.map((service) => (
          <TableRow key={service.name}>
            <TableCell className="font-mono text-xs">{service.name}</TableCell>
            <TableCell className="text-right tabular-nums">{service.p95}</TableCell>
            <TableCell className="text-right tabular-nums">{service.errors}</TableCell>
            <TableCell className="text-right tabular-nums">{service.uptime}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Card>
)

export default TableCardDemo
