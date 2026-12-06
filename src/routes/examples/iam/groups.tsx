import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { Plus, RefreshCcw, Search, Trash2, UsersRound } from "lucide-react"

import { TOASTER, groups as seedGroups, initials, userById, users } from "@/examples/iam/data"
import type { Group } from "@/examples/iam/data"
import { PageHeader } from "@/examples/iam/page"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import MultipleSelector from "@/components/ui/multi-select"
import type { Option } from "@/components/ui/multi-select"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export const Route = createFileRoute("/examples/iam/groups")({
  component: GroupsPage,
})

const memberOptions: Array<Option> = users.map((u) => ({ value: u.id, label: u.name, department: u.department }))

function GroupsPage() {
  const [groups, setGroups] = useState(seedGroups)
  const [query, setQuery] = useState("")
  // undefined: sheet closed, null: creating, Group: editing.
  const [editing, setEditing] = useState<Group | null | undefined>(undefined)

  const visible = groups.filter((g) =>
    `${g.name} ${g.description}`.toLowerCase().includes(query.trim().toLowerCase())
  )

  const save = (group: Group) => {
    setGroups((list) =>
      list.some((g) => g.id === group.id) ? list.map((g) => (g.id === group.id ? group : g)) : [...list, group]
    )
    toast.success(editing ? `${group.name} updated` : `${group.name} created`, TOASTER)
    setEditing(undefined)
  }

  const remove = (group: Group) => {
    const before = groups
    setGroups((list) => list.filter((g) => g.id !== group.id))
    setEditing(undefined)
    toast(`${group.name} deleted`, {
      ...TOASTER,
      description: `${group.members.length} people lost the access it granted.`,
      action: { label: "Undo", onClick: () => setGroups(before) },
    })
  }

  return (
    <>
      <PageHeader title="Groups" description="Grant access to teams instead of individuals.">
        <Button onClick={() => setEditing(null)}>
          <Plus data-icon="inline-start" />
          New group
        </Button>
      </PageHeader>

      <InputGroup className="sm:max-w-sm">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput placeholder="Filter groups…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <InputGroupAddon align="inline-end">
          <InputGroupText>{visible.length} of {groups.length}</InputGroupText>
        </InputGroupAddon>
      </InputGroup>

      {visible.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UsersRound />
            </EmptyMedia>
            <EmptyTitle>No groups match “{query}”</EmptyTitle>
            <EmptyDescription>Group names and descriptions are searched.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center">
            <Button variant="outline" onClick={() => setQuery("")}>
              Clear filter
            </Button>
            <Button onClick={() => setEditing(null)}>Create a group</Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((group) => (
            <Card key={group.id}>
              <CardHeader>
                <CardTitle>{group.name}</CardTitle>
                <CardDescription className="line-clamp-2">{group.description}</CardDescription>
                <CardAction>
                  {group.managedBy === "scim" ? (
                    <Badge variant="outline">
                      <RefreshCcw />
                      SCIM
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Manual</Badge>
                  )}
                </CardAction>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-2">
                <AvatarGroup>
                  {group.members.slice(0, 4).map((id) => (
                    <Avatar key={id} size="sm">
                      <AvatarFallback>{initials(userById(id)?.name ?? "?")}</AvatarFallback>
                    </Avatar>
                  ))}
                  {group.members.length > 4 && (
                    <AvatarGroupCount className="size-6 text-xs">+{group.members.length - 4}</AvatarGroupCount>
                  )}
                </AvatarGroup>
                <span className="text-sm text-muted-foreground">
                  {group.members.length} {group.members.length === 1 ? "member" : "members"}
                </span>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button variant="outline" size="sm" className="ml-auto" onClick={() => setEditing(group)}>
                  Manage
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Sheet open={editing !== undefined} onOpenChange={(open) => !open && setEditing(undefined)}>
        <SheetContent className="w-full sm:max-w-md">
          {editing !== undefined && (
            <GroupForm
              key={editing?.id ?? "new"}
              group={editing}
              taken={groups.filter((g) => g.id !== editing?.id).map((g) => g.name.toLowerCase())}
              onSave={save}
              onDelete={editing ? () => remove(editing) : undefined}
            />
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}

function GroupForm({
  group,
  taken,
  onSave,
  onDelete,
}: {
  group: Group | null
  taken: Array<string>
  onSave: (group: Group) => void
  onDelete?: () => void
}) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [scim, setScim] = useState(group?.managedBy === "scim")
  const [members, setMembers] = useState<Array<Option>>(
    memberOptions.filter((o) => group?.members.includes(o.value))
  )

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name")).trim()
    const next: Record<string, string> = {}
    if (!/^[\w -]{2,40}$/.test(name)) next.name = "Use 2–40 letters, numbers, spaces or dashes."
    else if (taken.includes(name.toLowerCase())) next.name = "A group with that name already exists."
    setErrors(next)
    if (Object.keys(next).length) return
    onSave({
      id: group?.id ?? name.toLowerCase().replace(/\s+/g, "-"),
      name,
      description: String(form.get("description")).trim() || "No description.",
      managedBy: scim ? "scim" : "manual",
      members: members.map((m) => m.value),
    })
  }

  return (
    <form onSubmit={submit} noValidate className="flex h-full flex-col">
      <SheetHeader>
        <SheetTitle>{group ? `Manage ${group.name}` : "New group"}</SheetTitle>
        <SheetDescription>
          {group ? `${group.members.length} members today.` : "Members inherit every grant given to the group."}
        </SheetDescription>
      </SheetHeader>
      <FieldGroup className="flex-1 overflow-y-auto px-4">
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="group-name">Name</FieldLabel>
          <Input id="group-name" name="name" defaultValue={group?.name} placeholder="e.g. Data platform" aria-invalid={!!errors.name} />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="group-description">Description</FieldLabel>
          <Textarea id="group-description" name="description" defaultValue={group?.description} rows={3} />
        </Field>
        <Field>
          <FieldLabel>Members</FieldLabel>
          <MultipleSelector
            value={members}
            onChange={setMembers}
            defaultOptions={memberOptions}
            groupBy="department"
            placeholder="Add people…"
            disabled={scim}
            emptyIndicator={<p className="text-center text-sm text-muted-foreground">No one found.</p>}
          />
          <FieldDescription>
            {scim ? "Membership comes from Okta and can't be edited here." : `${members.length} selected`}
          </FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="group-scim">Sync from Okta</FieldLabel>
            <FieldDescription>Okta becomes the source of truth for members.</FieldDescription>
          </FieldContent>
          <Switch id="group-scim" checked={scim} onCheckedChange={setScim} />
        </Field>
      </FieldGroup>
      <SheetFooter className="flex-row border-t">
        {onDelete && (
          <Button type="button" variant="destructive" onClick={onDelete}>
            <Trash2 data-icon="inline-start" />
            Delete
          </Button>
        )}
        <Button type="submit" className="ml-auto">
          {group ? "Save changes" : "Create group"}
        </Button>
      </SheetFooter>
    </form>
  )
}
