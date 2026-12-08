import { useState } from "react"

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

const members = [
  { id: "u1", name: "Ava Chen", email: "ava@northwind.dev", role: "Owner" },
  { id: "u2", name: "Leo Park", email: "leo@northwind.dev", role: "Admin" },
  { id: "u3", name: "Priya Nair", email: "priya@northwind.dev", role: "Developer" },
  { id: "u4", name: "Sam Ortiz", email: "sam@northwind.dev", role: "Viewer" },
]

// A checkbox per row and one in the header for all; the row shows it is selected.
const TableSelectDemo = () => {
  const [selected, setSelected] = useState<Array<string>>(["u2"])
  const all = selected.length === members.length
  const some = selected.length > 0 && !all

  const toggle = (id: string, checked: boolean) =>
    setSelected((ids) => (checked ? [...ids, id] : ids.filter((x) => x !== id)))

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-2">
      <TableFrame>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Select all"
                  checked={all}
                  indeterminate={some}
                  onCheckedChange={(checked) => setSelected(checked ? members.map((m) => m.id) : [])}
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => {
              const checked = selected.includes(member.id)
              return (
                <TableRow key={member.id} data-state={checked ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${member.name}`}
                      checked={checked}
                      onCheckedChange={(value) => toggle(member.id, value)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell className="text-muted-foreground">{member.email}</TableCell>
                  <TableCell>{member.role}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableFrame>
      <p className="text-sm text-muted-foreground">
        {selected.length} of {members.length} selected
      </p>
    </div>
  )
}

export default TableSelectDemo
