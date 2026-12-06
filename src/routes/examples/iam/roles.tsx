import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { Info, Lock, Plus, ShieldCheck } from "lucide-react"

import { TOASTER, actions, initials, resources, roles as seedRoles, users } from "@/examples/iam/data"
import type { Permission, Role } from "@/examples/iam/data"
import { PageHeader } from "@/examples/iam/page"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/iam/roles")({
  component: RolesPage,
})

function RolesPage() {
  const [roles, setRoles] = useState(seedRoles)
  const [selectedId, setSelectedId] = useState(seedRoles[3].id)
  const [creating, setCreating] = useState(false)
  const selected = roles.find((r) => r.id === selectedId) ?? roles[0]

  return (
    <>
      <PageHeader title="Roles & permissions" description="What each role can do, resource by resource.">
        <Button onClick={() => setCreating(true)}>
          <Plus data-icon="inline-start" />
          New role
        </Button>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
        <ItemGroup className="gap-1">
          {roles.map((role) => {
            const count = users.filter((u) => u.role === role.id).length
            return (
              <Item
                key={role.id}
                size="sm"
                variant={role.id === selected.id ? "muted" : "default"}
                className="cursor-pointer data-[active=true]:border-border"
                data-active={role.id === selected.id}
                render={<button type="button" onClick={() => setSelectedId(role.id)} />}
              >
                <ItemContent className="text-left">
                  <ItemTitle>
                    {role.name}
                    {role.builtIn && <Lock className="size-3 text-muted-foreground" />}
                  </ItemTitle>
                  <ItemDescription>
                    {count} {count === 1 ? "person" : "people"} · {role.permissions.length} permissions
                  </ItemDescription>
                </ItemContent>
              </Item>
            )
          })}
        </ItemGroup>

        <RoleEditor
          key={selected.id}
          role={selected}
          onSave={(permissions) => {
            setRoles((list) => list.map((r) => (r.id === selected.id ? { ...r, permissions } : r)))
            toast.success(`${selected.name} updated`, {
              ...TOASTER,
              description: `${users.filter((u) => u.role === selected.id).length} people get the new permissions on their next request.`,
            })
          }}
        />
      </div>

      <CreateRoleDialog
        open={creating}
        onOpenChange={setCreating}
        roles={roles}
        onCreate={(role) => {
          setRoles((list) => [...list, role])
          setSelectedId(role.id)
          toast.success(`${role.name} created`, TOASTER)
        }}
      />
    </>
  )
}

function RoleEditor({ role, onSave }: { role: Role; onSave: (permissions: Array<Permission>) => void }) {
  const [permissions, setPermissions] = useState(role.permissions)
  const holders = users.filter((u) => u.role === role.id)
  const dirty = [...permissions].sort().join() !== [...role.permissions].sort().join()

  const toggle = (permission: Permission, on: boolean) =>
    setPermissions((list) => (on ? [...list, permission] : list.filter((p) => p !== permission)))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="size-4" />
          {role.name}
        </CardTitle>
        <CardDescription>{role.description}</CardDescription>
        <CardAction>
          {holders.length > 0 && (
            <AvatarGroup>
              {holders.slice(0, 3).map((u) => (
                <Avatar key={u.id} size="sm">
                  <AvatarFallback>{initials(u.name)}</AvatarFallback>
                </Avatar>
              ))}
              {holders.length > 3 && <AvatarGroupCount className="size-6 text-xs">+{holders.length - 3}</AvatarGroupCount>}
            </AvatarGroup>
          )}
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {role.builtIn && (
          <Alert>
            <Info />
            <AlertTitle>Built-in role</AlertTitle>
            <AlertDescription>Built-in roles can't be edited. Create a custom role to change permissions.</AlertDescription>
          </Alert>
        )}
        <Accordion multiple defaultValue={["users", "projects"]} className="rounded-lg border px-3">
          {resources.map((resource) => {
            const granted = actions.filter((a) => permissions.includes(`${resource.id}:${a.id}`)).length
            return (
              <AccordionItem key={resource.id} value={resource.id}>
                <AccordionTrigger>
                  <span className="flex flex-1 items-center gap-2">
                    {resource.label}
                    <span className="text-xs font-normal text-muted-foreground">{resource.description}</span>
                  </span>
                  <Badge variant={granted === 0 ? "outline" : granted === actions.length ? "default" : "secondary"}>
                    {granted === actions.length ? "Full" : granted === 0 ? "None" : `${granted}/${actions.length}`}
                  </Badge>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {actions.map((action) => {
                      const permission: Permission = `${resource.id}:${action.id}`
                      const id = `perm-${resource.id}-${action.id}`
                      return (
                        <Tooltip key={action.id}>
                          <TooltipTrigger render={<div className="flex items-center gap-2" />}>
                            <Checkbox
                              id={id}
                              checked={permissions.includes(permission)}
                              disabled={role.builtIn}
                              onCheckedChange={(checked) => toggle(permission, checked)}
                            />
                            <Label htmlFor={id} className="font-normal">
                              {action.label}
                            </Label>
                          </TooltipTrigger>
                          <TooltipContent>
                            <code>{permission}</code> · {action.description}
                          </TooltipContent>
                        </Tooltip>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </CardContent>
      {!role.builtIn && (
        <CardFooter className="justify-end gap-2">
          <Button variant="ghost" disabled={!dirty} onClick={() => setPermissions(role.permissions)}>
            Discard
          </Button>
          <Button disabled={!dirty} onClick={() => onSave(permissions)}>
            Save permissions
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

function CreateRoleDialog({
  open,
  onOpenChange,
  roles,
  onCreate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  roles: Array<Role>
  onCreate: (role: Role) => void
}) {
  const [start, setStart] = useState("copy")
  const [base, setBase] = useState<string | null>("Developer")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name")).trim()
    const next: Record<string, string> = {}
    if (name.length < 3) next.name = "Give the role a name of at least 3 characters."
    else if (roles.some((r) => r.name.toLowerCase() === name.toLowerCase())) next.name = "That role already exists."
    if (start === "copy" && !base) next.base = "Pick a role to copy."
    setErrors(next)
    if (Object.keys(next).length) return
    const source = roles.find((r) => r.name === base)
    onCreate({
      id: name.toLowerCase().replace(/\W+/g, "-"),
      name,
      description: String(form.get("description")).trim() || "Custom role.",
      builtIn: false,
      permissions: start === "copy" && source ? [...source.permissions] : [],
    })
    setErrors({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={submit} noValidate className="grid gap-4">
          <DialogHeader>
            <DialogTitle>New role</DialogTitle>
            <DialogDescription>Custom roles can be assigned like any built-in role.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="role-name">Name</FieldLabel>
              <Input id="role-name" name="name" placeholder="e.g. Support lead" aria-invalid={!!errors.name} />
              <FieldError>{errors.name}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="role-description">Description</FieldLabel>
              <Input id="role-description" name="description" placeholder="What is this role for?" />
            </Field>
            <FieldSet>
              <FieldLegend variant="label">Permissions</FieldLegend>
              <RadioGroup value={start} onValueChange={(value) => setStart(String(value))}>
                <Field orientation="horizontal">
                  <RadioGroupItem value="copy" id="start-copy" />
                  <FieldLabel htmlFor="start-copy" className="font-normal">
                    Copy an existing role
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="blank" id="start-blank" />
                  <FieldLabel htmlFor="start-blank" className="font-normal">
                    Start with no permissions
                  </FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>
            {start === "copy" && (
              <Field data-invalid={!!errors.base}>
                <FieldLabel>Copy from</FieldLabel>
                <Combobox items={roles.map((r) => r.name)} value={base} onValueChange={setBase}>
                  <ComboboxInput placeholder="Search roles…" aria-invalid={!!errors.base} />
                  <ComboboxContent>
                    <ComboboxEmpty>No role with that name.</ComboboxEmpty>
                    <ComboboxList>
                      {(item: string) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
                {errors.base ? (
                  <FieldError>{errors.base}</FieldError>
                ) : (
                  <FieldDescription>You can fine-tune the copy afterwards.</FieldDescription>
                )}
              </Field>
            )}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Create role</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
