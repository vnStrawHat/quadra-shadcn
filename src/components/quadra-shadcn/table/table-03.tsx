import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const tones = {
  Delivered: "bg-teal-400",
  "Out for delivery": "bg-sky-400",
  "Running late": "bg-amber-300",
  "Held at customs": "bg-orange-400",
  "Label created": "bg-muted-foreground",
} as const

const parcels: Array<{ id: string; to: string; state: keyof typeof tones }> = [
  { id: "TW-BBF8-2041", to: "Berlin", state: "Delivered" },
  { id: "TW-C1A0-7733", to: "Lyon", state: "Out for delivery" },
  { id: "TW-9E42-0518", to: "Oslo", state: "Running late" },
  { id: "TW-D77C-6602", to: "Toronto", state: "Held at customs" },
  { id: "TW-A305-1189", to: "Hanoi", state: "Label created" },
]

// The state sits at the row's end, its dot read before its word.
const TableStatusDemo = () => (
  <TableFrame className="mx-auto w-full max-w-lg">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Parcel</TableHead>
          <TableHead>Destination</TableHead>
          <TableHead className="text-right">State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {parcels.map((parcel) => (
          <TableRow key={parcel.id}>
            <TableCell className="font-mono text-xs">{parcel.id}</TableCell>
            <TableCell>{parcel.to}</TableCell>
            <TableCell className="text-right">
              <Badge variant="outline">
                <span className={cn("size-1.5 rounded-full", tones[parcel.state])} />
                {parcel.state}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableFrame>
)

export default TableStatusDemo
