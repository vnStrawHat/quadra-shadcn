// A form that creates or edits a record: a sheet from the right, never a centred dialog
// or a page of its own. One column of fields, the label above the control and one line
// under it; short fields that belong together share a `FieldRow`; what turns the whole
// thing on or off comes last. The foot has Cancel and a submit named after what it does.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { services as seed, statusTone } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Fill, PageTitle, StatusBadge, figure } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { FieldRow, FormSheet } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

const teams = [...new Set(seed.map((s) => s.team))].sort().map((t) => ({ value: t, label: t }))

function ServiceForm({ taken, onClose, onSave }: { taken: Array<string>; onClose: () => void; onSave: (next: Service) => void }) {
  const [name, setName] = useState("")
  const [team, setTeam] = useState(teams[0].value)
  const [replicas, setReplicas] = useState("2")
  const [version, setVersion] = useState("v0.1.0")
  const [checked, setChecked] = useState(false)
  const nameError = !/^[a-z][a-z0-9-]*$/.test(name) ? "Lower-case letters, digits and dashes, starting with a letter" : taken.includes(name) ? "A service has this name already" : ""

  function submit() {
    setChecked(true)
    if (nameError) return
    const count = Math.max(1, Number(replicas) || 1)
    onSave({ name, team, status: "Deploying", ready: 0, replicas: count, cpu: 0, memory: 0, version, deployed: "now" })
    onClose()
  }

  return (
    <FormSheet title="Create service" description="A service starts deploying as soon as it is created" submit="Create service" onSubmit={submit} onClose={onClose}>
      <FieldGroup>
        <Field data-invalid={checked && !!nameError}>
          <FieldLabel htmlFor="service-name">Name</FieldLabel>
          <Input id="service-name" className="font-mono" autoComplete="off" aria-invalid={checked && !!nameError} value={name} onChange={(e) => setName(e.target.value)} />
          {checked && nameError ? <FieldError>{nameError}</FieldError> : <FieldDescription>Fixed after creation</FieldDescription>}
        </Field>
        <Field>
          <FieldLabel htmlFor="service-team">Team</FieldLabel>
          <Select items={teams} value={team} onValueChange={(v) => v && setTeam(v)}>
            <SelectTrigger id="service-team" className="font-mono">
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
          <FieldDescription>Owns the service and is paged when it fails</FieldDescription>
        </Field>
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
        {/* A switch sits beside its label, and comes last */}
        <Field orientation="horizontal">
          <Switch id="service-autoscale" defaultChecked />
          <FieldContent>
            <FieldLabel htmlFor="service-autoscale">Scale automatically</FieldLabel>
            <FieldDescription>Adds replicas while CPU stays above its target</FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </FormSheet>
  )
}

export default function Page() {
  const [services, setServices] = useState(seed)
  // Open on the first paint, so the preview shows the form
  const [creating, setCreating] = useState(true)

  const columns = useMemo<Array<ColumnDef<Service>>>(() => [
    { accessorKey: "name", header: "Service", enableHiding: false, meta: { className: cn(figure, "font-medium") } },
    { accessorKey: "team", header: "Team", meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge> },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
  ], [])

  return (
    <Frame active="Services" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Services" description={`${services.length} in view`} />
        <ResourceTable
          fill
          data={services}
          columns={columns}
          rowId={(s) => s.name}
          searchText={(s) => `${s.name} ${s.team}`}
          placeholder="Filter services"
          noun="service"
          action={
            <Button size="sm" onClick={() => setCreating(true)}>
              <Plus aria-hidden="true" />
              Create service
            </Button>
          }
        />
      </Fill>
      {/* Mounted only while open */}
      {creating && <ServiceForm taken={services.map((s) => s.name)} onClose={() => setCreating(false)} onSave={(next) => setServices([...services, next])} />}
    </Frame>
  )
}
