import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { ArrowLeftRight, BellRing, Clock } from "lucide-react"
import { toast } from "sonner"

import { people, platformSchedule, rotations, sonnerId, week } from "@/examples/devops/data"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/devops/on-call")({
  component: OnCallPage,
})

function OnCallPage() {
  const [weekIndex, setWeekIndex] = useState(["0"])
  const [schedule, setSchedule] = useState(platformSchedule)
  const days = schedule[Number(weekIndex[0])]

  const swap = (day: number) => {
    const w = Number(weekIndex[0])
    const other = days[day] === "priya" ? "leo" : "priya"
    setSchedule((prev) => prev.map((row, i) => (i === w ? row.map((p, d) => (d === day ? other : p)) : row)))
    toast.success(`${week[day]} now covered by ${people[other].name}`, { toasterId: sonnerId })
  }

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">On-call</h1>
        <p className="text-sm text-muted-foreground">Who gets paged, and who is next.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {rotations.map((r) => {
          const primary = people[r.primary]
          const secondary = people[r.secondary]
          return (
            <Item key={r.team} variant="outline">
              <ItemMedia>
                <AvatarGroup>
                  <Avatar>
                    <AvatarFallback>{primary.initials}</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>{secondary.initials}</AvatarFallback>
                  </Avatar>
                </AvatarGroup>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  {r.team}
                  <Badge variant="secondary" className="font-normal">
                    until {r.until}
                  </Badge>
                </ItemTitle>
                <ItemDescription>
                  {primary.name} primary · {secondary.name} secondary · escalates after {r.escalation}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    toast.warning(`Paged ${primary.name}`, {
                      toasterId: sonnerId,
                      description: `${r.team} on-call · escalates to ${secondary.name} in ${r.escalation}`,
                      action: { label: "Cancel page", onClick: () => toast(`Page to ${primary.name} cancelled`, { toasterId: sonnerId }) },
                    })
                  }
                >
                  <BellRing />
                  Page
                </Button>
              </ItemActions>
            </Item>
          )
        })}
      </div>

      <Card className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <div className="grid gap-1">
            <CardTitle>Platform schedule</CardTitle>
            <CardDescription className="flex items-center gap-1">
              <Clock className="size-3.5" /> Handoff at 09:00 Europe/London. Click a day to take the shift, or hand yours to Leo.
            </CardDescription>
          </div>
          <ToggleGroup variant="outline" size="sm" spacing={0} value={weekIndex} onValueChange={(v) => v.length && setWeekIndex(v)}>
            <ToggleGroupItem value="0">This week</ToggleGroupItem>
            <ToggleGroupItem value="1">Next week</ToggleGroupItem>
          </ToggleGroup>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                {week.map((d) => (
                  <TableHead key={d} className="text-center">
                    {d}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="hover:bg-transparent">
                {days.map((p, i) => (
                  <TableCell key={i} className="p-1">
                    <button
                      type="button"
                      onClick={() => swap(i)}
                      className={cn(
                        "group flex w-full flex-col items-center gap-1 rounded-lg border p-2 text-xs hover:bg-muted",
                        p === "priya" && "border-primary/40 bg-primary/5",
                      )}
                    >
                      <Avatar className="size-7">
                        <AvatarFallback className="text-[10px]">{people[p].initials}</AvatarFallback>
                      </Avatar>
                      <span className="truncate">{people[p].name.split(" ")[0]}</span>
                      <ArrowLeftRight className="size-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                    </button>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
