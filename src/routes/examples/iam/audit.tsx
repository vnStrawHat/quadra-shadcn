import { useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { CalendarIcon, Download } from "lucide-react"
import type { DateRange } from "react-day-picker"
import type { ColumnDef } from "@tanstack/react-table"

import { NOW, TOASTER, auditActions, auditEvents, formatDate, initials, userById, users } from "@/examples/iam/data"
import type { AuditEvent } from "@/examples/iam/data"
import { DataTable, SortHeader } from "@/examples/iam/data-table"
import { PageHeader } from "@/examples/iam/page"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"

export const Route = createFileRoute("/examples/iam/audit")({
  component: AuditPage,
})

const categories = ["auth", "user", "group", "role", "token", "policy"] as const

const columns: Array<ColumnDef<AuditEvent, any>> = [
  {
    accessorKey: "at",
    header: ({ column }) => <SortHeader column={column} title="Time (UTC)" />,
    cell: ({ row }) => (
      <span className="whitespace-nowrap tabular-nums">{formatDate(row.original.at, "MMM d, HH:mm:ss")}</span>
    ),
  },
  {
    id: "actor",
    accessorFn: (e) => userById(e.actor)?.name ?? e.actor,
    header: ({ column }) => <SortHeader column={column} title="Actor" />,
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar size="sm">
          <AvatarFallback>{initials(String(getValue()))}</AvatarFallback>
        </Avatar>
        {String(getValue())}
      </span>
    ),
  },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{row.original.action}</code>,
  },
  {
    accessorKey: "target",
    header: "Target",
    cell: ({ row }) => <span className="text-muted-foreground">{row.original.target}</span>,
  },
  {
    accessorKey: "ip",
    header: "IP",
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.ip}</span>,
  },
  {
    accessorKey: "result",
    header: "Result",
    cell: ({ row }) => (
      <Badge variant={row.original.result === "failure" ? "destructive" : "secondary"}>{row.original.result}</Badge>
    ),
  },
]

function AuditPage() {
  const [actor, setActor] = useState("")
  const [action, setAction] = useState("all")
  const [range, setRange] = useState<DateRange | undefined>()
  const [open, setOpen] = useState<AuditEvent | null>(null)

  const suggestions = users.filter((u) => u.name.toLowerCase().includes(actor.trim().toLowerCase())).slice(0, 8)

  const data = useMemo(() => {
    const from = range?.from?.getTime() ?? 0
    // The picked end day is inclusive.
    const to = range?.to ? range.to.getTime() + 86_400_000 : Infinity
    const needle = actor.trim().toLowerCase()
    return auditEvents.filter((e) => {
      const time = new Date(e.at).getTime()
      return (
        (action === "all" || e.action === action || e.category === action) &&
        (!needle || (userById(e.actor)?.name.toLowerCase().includes(needle) ?? false)) &&
        time >= from &&
        time < to
      )
    })
  }, [actor, action, range])

  return (
    <>
      <PageHeader title="Audit log" description="Every security-relevant event, kept for 400 days. Click a row for details.">
        <Button
          variant="outline"
          onClick={() => toast.success(`Exported ${data.length} events to CSV`, TOASTER)}
        >
          <Download data-icon="inline-start" />
          Export
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={data}
        getRowId={(e) => e.id}
        pageSize={12}
        onRowClick={setOpen}
        emptyTitle="No events"
        emptyDescription="Nothing was logged for that actor, action and time range."
        toolbar={() => (
          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-end">
            <div className="grid gap-1.5 lg:w-64">
              <Label htmlFor="audit-actor">Actor</Label>
              <Autocomplete onInputValueChange={setActor}>
                <AutocompleteInput id="audit-actor" placeholder="Anyone" showClear />
                <AutocompleteContent>
                  <AutocompleteList>
                    {suggestions.length === 0 && <AutocompleteEmpty>No one by that name.</AutocompleteEmpty>}
                    {suggestions.map((u) => (
                      <AutocompleteItem key={u.id} value={u.id} label={u.name}>
                        <Avatar size="sm">
                          <AvatarFallback>{initials(u.name)}</AvatarFallback>
                        </Avatar>
                        {u.name}
                        <span className="ml-auto text-xs text-muted-foreground">{u.department}</span>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </Autocomplete>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="audit-action">Event</Label>
              <NativeSelect id="audit-action" value={action} onChange={(e) => setAction(e.target.value)} className="w-full">
                <NativeSelectOption value="all">All events</NativeSelectOption>
                <NativeSelectOptGroup label="Categories">
                  {categories.map((c) => (
                    <NativeSelectOption key={c} value={c}>
                      {c}.*
                    </NativeSelectOption>
                  ))}
                </NativeSelectOptGroup>
                <NativeSelectOptGroup label="Actions">
                  {auditActions.map((a) => (
                    <NativeSelectOption key={a} value={a}>
                      {a}
                    </NativeSelectOption>
                  ))}
                </NativeSelectOptGroup>
              </NativeSelect>
            </div>
            <div className="grid gap-1.5">
              <Label>Date range</Label>
              <Popover>
                <PopoverTrigger render={<Button variant="outline" className="justify-start font-normal" />}>
                  <CalendarIcon data-icon="inline-start" />
                  {range?.from ? (
                    range.to ? (
                      `${formatDate(range.from.toISOString(), "MMM d")} – ${formatDate(range.to.toISOString(), "MMM d")}`
                    ) : (
                      formatDate(range.from.toISOString(), "MMM d")
                    )
                  ) : (
                    <span className="text-muted-foreground">Last 400 days</span>
                  )}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    timeZone="UTC"
                    today={NOW}
                    selected={range}
                    onSelect={setRange}
                    defaultMonth={NOW}
                    disabled={{ after: NOW }}
                    numberOfMonths={1}
                  />
                  {range && (
                    <Button variant="ghost" size="sm" className="m-2 mt-0" onClick={() => setRange(undefined)}>
                      Clear dates
                    </Button>
                  )}
                </PopoverContent>
              </Popover>
            </div>
          </div>
        )}
        footer={(table) => `${table.getFilteredRowModel().rows.length} events`}
      />

      <Sheet open={!!open} onOpenChange={(next) => !next && setOpen(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {open && (
            <>
              <SheetHeader>
                <SheetTitle className="font-mono">{open.action}</SheetTitle>
                <SheetDescription>
                  {formatDate(open.at, "PPpp")} UTC · press <Kbd>Esc</Kbd> to close
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-4 overflow-y-auto px-4 pb-4">
                <dl className="grid grid-cols-[7rem_1fr] gap-y-2 text-sm">
                  <dt className="text-muted-foreground">Actor</dt>
                  <dd>{userById(open.actor)?.name}</dd>
                  <dt className="text-muted-foreground">Target</dt>
                  <dd>{open.target}</dd>
                  <dt className="text-muted-foreground">Result</dt>
                  <dd>
                    <Badge variant={open.result === "failure" ? "destructive" : "secondary"}>{open.result}</Badge>
                  </dd>
                  <dt className="text-muted-foreground">IP address</dt>
                  <dd className="font-mono">{open.ip}</dd>
                </dl>
                <Separator />
                <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs">
                  {JSON.stringify(
                    {
                      id: open.id,
                      type: open.action,
                      category: open.category,
                      actor: { id: open.actor, email: userById(open.actor)?.email },
                      target: open.target,
                      client: { ip: open.ip, user_agent: "Mozilla/5.0 (Macintosh)" },
                      outcome: open.result === "failure" ? { result: "FAILURE", reason: "INVALID_CREDENTIALS" } : { result: "SUCCESS" },
                      published: open.at,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
