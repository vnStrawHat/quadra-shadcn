import { useState } from "react"
import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableFrame,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const initial = [
  { id: "prj-api", name: "API gateway", owner: "Ava Chen", updated: "2 min ago" },
  { id: "prj-web", name: "Marketing site", owner: "Leo Park", updated: "1 hour ago" },
  { id: "prj-ml", name: "Recommendations", owner: "Priya Nair", updated: "Yesterday" },
  { id: "prj-ops", name: "Runbooks", owner: "Sam Ortiz", updated: "3 days ago" },
]

// The last column holds one menu per row, so the row stays quiet until asked.
const TableActionsDemo = () => {
  const [projects, setProjects] = useState(initial)

  return (
    <TableFrame className="mx-auto w-full max-w-xl">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Project</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="w-10">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="font-medium">{project.name}</TableCell>
              <TableCell>{project.owner}</TableCell>
              <TableCell className="text-muted-foreground">{project.updated}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${project.name}`} />}
                  >
                    <MoreHorizontal />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Pencil />
                      Rename
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigator.clipboard?.writeText(project.id)}>
                      <Copy />
                      Copy ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setProjects((all) => all.filter((p) => p.id !== project.id))}
                    >
                      <Trash2 />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
          {projects.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="h-20 text-center text-muted-foreground">
                No projects left.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableFrame>
  )
}

export default TableActionsDemo
