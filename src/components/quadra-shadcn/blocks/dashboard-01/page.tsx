// The pages of the frame (frame.tsx), one of each kind. A page runs edge to edge: a
// padded title, then either one panel split into ruled cells (Overview) or a list of
// one-line 32px rows as tall as the window (Services). A service is created and edited
// in a sheet from the right, deleted after a confirmation, and opens in a wider sheet
// with tabs. Every state has its colour, from the one tone map in panel.tsx.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { ArrowRight, FolderOpen, Pencil, Plus, RotateCw, Trash2, TriangleAlert } from "lucide-react"
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { deploys, services as seed, statusTone, usage } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame, home } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import {
  Blank,
  Cell,
  Cells,
  Facts,
  Fill,
  PageTitle,
  Panel,
  Ratio,
  Row,
  Rows,
  ShareBar,
  Stat,
  StatusBadge,
  UsageBar,
  chart,
  figure,
  panel,
  rowLink,
} from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable, RowAction } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { ConfirmDialog, FieldRow, FormSheet, SheetTabs, SideSheet } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"
import { cn } from "@/lib/utils"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const failingOf = (services: Array<Service>) => services.filter((s) => s.status === "Degraded" || s.status === "Down")

// ---- Overview: one panel split into cells ------------------------------------

// The series that leads is in the primary's ink; the other is a neutral line. The only
// other colours on the chart are the two thresholds a usage bar turns at.
const usageConfig = {
  cpu: { label: "CPU", color: "var(--primary-ink, var(--primary))" },
  memory: { label: "Memory", color: "var(--muted-foreground)" },
} satisfies ChartConfig

const thresholds = [
  { at: 75, color: "var(--warning, var(--color-amber-500))" },
  { at: 90, color: "var(--destructive)" },
]

const now = usage[usage.length - 1]
const peak = (key: "cpu" | "memory") => Math.max(...usage.map((u) => u[key]))

// A ghost link at the right of a cell's head
function More({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <Button variant="ghost" size="xs" onClick={onClick}>
      {children}
      <ArrowRight />
    </Button>
  )
}

function Overview({ services, onOpen }: { services: Array<Service>; onOpen: (title: string) => void }) {
  const failing = failingOf(services)
  const down = services.filter((s) => s.status === "Down")
  const healthy = services.filter((s) => s.status === "Healthy").length
  const ready = services.reduce((sum, s) => sum + s.ready, 0)
  const replicas = services.reduce((sum, s) => sum + s.replicas, 0)
  // Ranked by size, the failing services the red end of each bar.
  const byTeam = [...new Set(services.map((s) => s.team))]
    .map((team) => {
      const own = services.filter((s) => s.team === team)
      const bad = failingOf(own).length
      return { team, total: own.length, ok: own.length - bad, bad }
    })
    .sort((a, b) => b.total - a.total)
  const most = Math.max(...byTeam.map((t) => t.total))

  return (
    <>
      <PageTitle title="Overview" description={`${services.length} services · ${failing.length} degraded or down · last 24 hours`} />

      <Panel>
        {down.length > 0 && (
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>A service has no ready replicas</AlertTitle>
            <AlertDescription>{down.map((s) => s.name).join(", ")} is crash-looping since its last deployment</AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline" onClick={() => onOpen("Services")}>
                Inspect
              </Button>
            </AlertAction>
          </Alert>
        )}

        <Cells cols={4}>
          <Stat label="Services healthy" value={<Ratio ready={healthy} of={services.length} />}>
            <span className={failing.length ? "text-destructive" : undefined}>{failing.length} degraded or down</span>
          </Stat>
          <Stat label="Replicas ready" value={<Ratio ready={ready} of={replicas} />}>
            across {byTeam.length} teams
          </Stat>
          <Stat label="CPU used" value={`${now.cpu}%`}>
            of allocatable · peak {peak("cpu")}% in 24h
          </Stat>
          <Stat label="Memory used" value={`${now.memory}%`}>
            of allocatable · peak {peak("memory")}% in 24h
          </Stat>
        </Cells>

        {/* The one chart of the page, wide, beside a ranked list: not a second chart */}
        <Cells cols={3}>
          <Cell title="Fleet usage" note="of allocatable, last 24 hours" span={2}>
            <ChartContainer config={usageConfig} className={chart}>
              <ComposedChart data={usage} margin={{ left: -16, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="dashboard-01-cpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-cpu)" stopOpacity={0.16} />
                    <stop offset="100%" stopColor="var(--color-cpu)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} interval={3} className="font-mono" />
                <YAxis tickLine={false} axisLine={false} domain={[0, 100]} unit="%" className="font-mono" />
                <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                {thresholds.map((t) => (
                  <ReferenceLine
                    key={t.at}
                    y={t.at}
                    stroke={t.color}
                    strokeDasharray="3 3"
                    label={{ value: `${t.at}%`, position: "insideBottomRight", fill: t.color, fontSize: 11, className: "font-mono" }}
                  />
                ))}
                <Line dataKey="memory" type="monotone" stroke="var(--color-memory)" strokeWidth={1.5} dot={false} />
                <Area dataKey="cpu" type="monotone" stroke="var(--color-cpu)" strokeWidth={1.5} fill="url(#dashboard-01-cpu)" />
                <ChartLegend content={<ChartLegendContent />} />
              </ComposedChart>
            </ChartContainer>
          </Cell>

          {/* A list in a cell is `Rows` in a flush cell: what the row is, a bar, a figure */}
          <Cell title="Services by team" note="healthy of all" flush>
            <Rows>
              {byTeam.map((t) => (
                <Row key={t.team} lead={t.team} trail={<Ratio ready={t.ok} of={t.total} />}>
                  <ShareBar total={t.total} most={most} bad={t.bad} />
                </Row>
              ))}
            </Rows>
          </Cell>
        </Cells>

        {/* The last row takes the rest of the page, so no gap shows the line colour */}
        <Cells cols={2} grow>
          <Cell title="Recent deployments" note={`${deploys.length} today`} action={<More onClick={() => onOpen("Deployments")}>All deployments</More>} flush>
            <Rows>
              {deploys.map((d) => (
                <Row
                  key={d.service}
                  tone={d.tone}
                  lead={
                    <>
                      {d.service} <span className="text-muted-foreground">{d.version}</span>
                    </>
                  }
                  trail={`${d.by} · ${d.when}`}
                >
                  {d.note}
                </Row>
              ))}
            </Rows>
          </Cell>

          <Cell title="Busiest services" note="CPU and memory of their limit" action={<More onClick={() => onOpen("Services")}>All services</More>} flush>
            <Rows>
              {[...services]
                .sort((a, b) => b.cpu - a.cpu)
                .slice(0, 5)
                .map((s) => (
                  <Row key={s.name} lead={s.name}>
                    <UsageBar value={s.cpu} />
                    <UsageBar value={s.memory} />
                  </Row>
                ))}
            </Rows>
          </Cell>
        </Cells>
      </Panel>
    </>
  )
}

// ---- Services: a list as tall as the window ----------------------------------

const teamsOf = (services: Array<Service>) => [...new Set(services.map((s) => s.team))].sort()

// What the sheet edits: undefined is closed, null a new service, a service that one.
type Editing = Service | null | undefined

function Services({ services, onChange }: { services: Array<Service>; onChange: (next: Array<Service>) => void }) {
  const [team, setTeam] = useState("all")
  const [opened, setOpened] = useState<string>()
  const [editing, setEditing] = useState<Editing>()
  const [deleting, setDeleting] = useState<Service>()
  const rows = team === "all" ? services : services.filter((s) => s.team === team)
  const teams = [{ value: "all", label: "All teams" }, ...teamsOf(services).map((t) => ({ value: t, label: t }))]
  const open = services.find((s) => s.name === opened)

  const restart = (s: Service) => onChange(services.map((x) => (x.name === s.name ? { ...x, status: "Deploying", ready: 0, deployed: "now" } : x)))

  // Names and figures in mono; a status as a badge; ready over desired. A column with a
  // value sorts; the one that names the row opens it and cannot be hidden. Memoised:
  // a cell is a component, and a new one each render would mount its content again.
  const columns = useMemo<Array<ColumnDef<Service>>>(() => [
    {
      accessorKey: "name",
      header: "Service",
      enableHiding: false,
      cell: ({ row }) => (
        <button type="button" className={cn(figure, rowLink)} onClick={() => setOpened(row.original.name)}>
          {row.original.name}
        </button>
      ),
    },
    { accessorKey: "team", header: "Team", meta: { className: cn(figure, "text-muted-foreground") } },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge>,
    },
    {
      id: "ready",
      header: "Ready",
      accessorFn: (s) => s.ready / s.replicas,
      cell: ({ row }) => <Ratio ready={row.original.ready} of={row.original.replicas} />,
    },
    { accessorKey: "cpu", header: "CPU", cell: ({ row }) => <UsageBar value={row.original.cpu} /> },
    { accessorKey: "memory", header: "Memory", cell: ({ row }) => <UsageBar value={row.original.memory} /> },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
    { accessorKey: "deployed", header: "Deployed", enableSorting: false, meta: { className: cn(figure, "text-muted-foreground") } },
  ], [])

  return (
    <Fill>
      <PageTitle
        title="Services"
        description={`${rows.length} in view · ${rows.filter((s) => s.status !== "Healthy").length} not healthy · busiest first`}
      />
      <ResourceTable
        fill
        data={rows}
        columns={columns}
        rowId={(s) => s.name}
        searchText={(s) => `${s.name} ${s.team} ${s.status}`}
        placeholder="Filter services"
        noun="service"
        initialSort={[{ id: "cpu", desc: true }]}
        filters={
          <Select items={teams} value={team} onValueChange={(v) => setTeam(v ?? "all")}>
            <SelectTrigger size="sm" className="font-mono" aria-label="Team">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {teams.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        }
        // The list's action is the last item of its toolbar, not a button in the page title
        action={
          <Button size="sm" onClick={() => setEditing(null)}>
            <Plus aria-hidden="true" />
            Create service
          </Button>
        }
        // Neutral first, what starts something next, what removes last
        actions={(s) => (
          <>
            <RowAction label="Edit" onClick={() => setEditing(s)}>
              <Pencil aria-hidden="true" />
            </RowAction>
            <RowAction label="Restart" tone="run" onClick={() => restart(s)}>
              <RotateCw aria-hidden="true" />
            </RowAction>
            <RowAction label="Delete" tone="danger" onClick={() => setDeleting(s)}>
              <Trash2 aria-hidden="true" />
            </RowAction>
          </>
        )}
      />

      {open && (
        <ServiceSheet
          service={open}
          onClose={() => setOpened(undefined)}
          onEdit={() => setEditing(open)}
          onRestart={() => restart(open)}
          onDelete={() => setDeleting(open)}
        />
      )}
      {editing !== undefined && (
        <ServiceForm
          service={editing ?? undefined}
          teams={teamsOf(services)}
          taken={services.map((s) => s.name)}
          onClose={() => setEditing(undefined)}
          onSave={(next) => onChange(editing ? services.map((s) => (s.name === next.name ? next : s)) : [...services, next])}
        />
      )}
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(next) => !next && setDeleting(undefined)}
        title={`Delete ${deleting?.name ?? ""}?`}
        description="Its replicas stop and its routes are removed. This cannot be undone."
        action="Delete service"
        typeToConfirm={deleting?.name}
        onConfirm={() => {
          onChange(services.filter((s) => s.name !== deleting!.name))
          setOpened(undefined)
        }}
      />
    </Fill>
  )
}

// ---- A form that creates or edits a record: a sheet from the right -----------

function ServiceForm({
  service,
  teams,
  taken,
  onClose,
  onSave,
}: {
  service?: Service
  teams: Array<string>
  taken: Array<string>
  onClose: () => void
  onSave: (next: Service) => void
}) {
  const [name, setName] = useState(service?.name ?? "")
  const [team, setTeam] = useState(service?.team ?? teams[0])
  const [replicas, setReplicas] = useState(String(service?.replicas ?? 2))
  const [version, setVersion] = useState(service?.version ?? "v0.1.0")
  const [checked, setChecked] = useState(false)
  const nameError = !/^[a-z][a-z0-9-]*$/.test(name) ? "Lower-case letters, digits and dashes, starting with a letter" : !service && taken.includes(name) ? "A service has this name already" : ""

  function submit() {
    setChecked(true)
    if (nameError) return
    const count = Math.max(1, Number(replicas) || 1)
    onSave(
      service
        ? { ...service, team, replicas: count, ready: Math.min(service.ready, count), version }
        : { name, team, status: "Deploying", ready: 0, replicas: count, cpu: 0, memory: 0, version, deployed: "now" }
    )
    onClose()
  }

  return (
    <FormSheet
      title={service ? `Edit ${service.name}` : "Create service"}
      description={service ? "Changes roll out one replica at a time" : "A service starts deploying as soon as it is created"}
      submit={service ? "Save changes" : "Create service"}
      onSubmit={submit}
      onClose={onClose}
    >
      <FieldGroup>
        <Field data-invalid={checked && !!nameError}>
          <FieldLabel htmlFor="service-name">Name</FieldLabel>
          <Input
            id="service-name"
            className="font-mono"
            autoComplete="off"
            disabled={!!service}
            aria-invalid={checked && !!nameError}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {checked && nameError ? <FieldError>{nameError}</FieldError> : <FieldDescription>Fixed after creation</FieldDescription>}
        </Field>
        <Field>
          <FieldLabel htmlFor="service-team">Team</FieldLabel>
          <Select items={teams.map((t) => ({ value: t, label: t }))} value={team} onValueChange={(v) => v && setTeam(v)}>
            <SelectTrigger id="service-team" className="font-mono">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {teams.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        {/* Two short fields share a row; columns follow the form's width, not the window's */}
        <FieldRow>
          <Field>
            <FieldLabel htmlFor="service-replicas">Replicas</FieldLabel>
            <Input id="service-replicas" type="number" min={1} max={20} className="font-mono" value={replicas} onChange={(e) => setReplicas(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="service-version">Version</FieldLabel>
            <Input id="service-version" className="font-mono" value={version} onChange={(e) => setVersion(e.target.value)} />
          </Field>
        </FieldRow>
      </FieldGroup>
    </FormSheet>
  )
}

// ---- A record: a wider sheet with tabs ---------------------------------------

function ServiceSheet({
  service: s,
  onClose,
  onEdit,
  onRestart,
  onDelete,
}: {
  service: Service
  onClose: () => void
  onEdit: () => void
  onRestart: () => void
  onDelete: () => void
}) {
  const own = deploys.filter((d) => d.service === s.name)

  return (
    <SideSheet
      title={<span className="font-mono">{s.name}</span>}
      // One row under the name: its facts at the left, its actions at the right
      description={
        <>
          <span className={figure}>{s.team}</span>
          <StatusBadge tone={statusTone[s.status]}>{s.status}</StatusBadge>
          <span className={figure}>{s.version}</span>
        </>
      }
      actions={
        <>
          <Button variant="outline" size="sm" onClick={onEdit}>
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={onRestart}>
            Restart
          </Button>
          <Button variant="destructive" size="sm" onClick={onDelete}>
            Delete
          </Button>
        </>
      }
      size="large"
      flush
      onClose={onClose}
    >
      <SheetTabs
        label="Service sections"
        tabs={[
          {
            value: "overview",
            label: "Overview",
            note: "How the service is configured and what it uses of its limits",
            // Every tab is a card panel: facts in a flush cell, anything else in a padded one
            content: (
              <Panel>
                <Cells>
                  <Cell title="Configuration" flush>
                    <Facts
                      rows={[
                        ["Name", <span className={figure}>{s.name}</span>],
                        ["Team", <span className={figure}>{s.team}</span>],
                        ["Version", <span className={figure}>{s.version}</span>],
                        ["Replicas", <Ratio ready={s.ready} of={s.replicas} />],
                        ["Last deployed", <span className={figure}>{s.deployed}</span>],
                      ]}
                    />
                  </Cell>
                </Cells>
                <Cells grow>
                  <Cell title="Usage" note="of its limit" flush>
                    <Facts rows={[["CPU", <UsageBar value={s.cpu} />], ["Memory", <UsageBar value={s.memory} />]]} />
                  </Cell>
                </Cells>
              </Panel>
            ),
          },
          {
            value: "deployments",
            label: "Deployments",
            note: "Roll-outs of this service in the last 24 hours, newest first",
            // A table with no toolbar is a plain Table
            content: own.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Version</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>When</TableHead>
                    <TableHead>Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {own.map((d) => (
                    <TableRow key={d.version}>
                      <TableCell className={figure}>{d.version}</TableCell>
                      <TableCell className={figure}>{d.by}</TableCell>
                      <TableCell className={cn(figure, "text-muted-foreground")}>{d.when}</TableCell>
                      <TableCell className="text-muted-foreground">{d.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Blank>No roll-out in the last 24 hours</Blank>
            ),
          },
        ]}
      />
    </SideSheet>
  )
}

// ---- A page with nothing yet -------------------------------------------------

function Unbuilt({ title }: { title: string }) {
  return (
    <>
      <PageTitle title={title} description="Nothing here yet" />
      <Card className={cn(panel, "justify-center")}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpen />
            </EmptyMedia>
            <EmptyTitle>No {title.toLowerCase()} to show</EmptyTitle>
            <EmptyDescription>This page is yours to build: a panel of cells, or a list</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    </>
  )
}

// ---- The pages in the frame --------------------------------------------------

const Page = () => {
  const [active, setActive] = useState(home)
  // Sample data in state, so creating, editing and deleting can be tried
  const [services, setServices] = useState(seed)

  return (
    <Frame active={active} onSelect={setActive} badges={{ Services: failingOf(services).length }}>
      {active === "Overview" ? (
        <Overview services={services} onOpen={setActive} />
      ) : active === "Services" ? (
        <Services services={services} onChange={setServices} />
      ) : (
        <Unbuilt title={active} />
      )}
    </Frame>
  )
}

export default Page
