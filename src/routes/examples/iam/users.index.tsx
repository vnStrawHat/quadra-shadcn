import { useCallback, useMemo, useState } from "react"
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"
import {
  Ban,
  Columns3,
  Download,
  Mail,
  MoreHorizontal,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

import {
  NOW,
  TOASTER,
  ago,
  departments,
  formatDate,
  groups,
  initials,
  roleItems,
  roleName,
  userById,
  users as seedUsers,
} from "@/examples/iam/data"
import type { User } from "@/examples/iam/data"
import { DataTable, SortHeader } from "@/examples/iam/data-table"
import { PageHeader, StatusBadge } from "@/examples/iam/page"
import { rowLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import MultipleSelector from "@/components/ui/multi-select"
import type { Option } from "@/components/ui/multi-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/iam/users/")({
  validateSearch: (search: Record<string, unknown>): { invite?: boolean } =>
    search.invite === true || search.invite === "true" ? { invite: true } : {},
  component: UsersPage,
})

const statusItems = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "invited", label: "Invited" },
  { value: "suspended", label: "Suspended" },
]

const columnLabels: Record<string, string> = {
  role: "Role",
  department: "Department",
  status: "Status",
  mfa: "MFA",
  lastActive: "Last active",
}

function UsersPage() {
  const search = Route.useSearch()
  const navigate = useNavigate()
  const [people, setPeople] = useState(seedUsers)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [pendingDelete, setPendingDelete] = useState<Array<User>>([])

  const inviteOpen = !!search.invite
  const setInviteOpen = (open: boolean) =>
    navigate({ to: "/examples/iam/users", search: open ? { invite: true } : {}, replace: true })

  const data = useMemo(
    () => (status === "all" ? people : people.filter((u) => u.status === status)),
    [people, status]
  )

  const update = useCallback((ids: Array<string>, patch: Partial<User>, message: string) => {
    setPeople((list) => list.map((u) => (ids.includes(u.id) ? { ...u, ...patch } : u)))
    toast.success(message, TOASTER)
  }, [])

  const columns = useMemo<Array<ColumnDef<User, any>>>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            aria-label="Select all on this page"
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            aria-label={`Select ${row.original.name}`}
            checked={row.getIsSelected()}
            onCheckedChange={(checked) => row.toggleSelected(checked)}
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        id: "name",
        accessorFn: (u) => `${u.name} ${u.email}`,
        header: ({ column }) => <SortHeader column={column} title="User" />,
        cell: ({ row }) => <UserCell user={row.original} />,
        enableHiding: false,
      },
      {
        accessorKey: "role",
        enableGlobalFilter: false,
        header: ({ column }) => <SortHeader column={column} title="Role" />,
        cell: ({ row }) => <Badge variant="outline">{roleName(row.original.role)}</Badge>,
      },
      {
        accessorKey: "department",
        enableGlobalFilter: false,
        header: "Department",
        cell: ({ row }) => <span className="text-muted-foreground">{row.original.department}</span>,
      },
      {
        accessorKey: "status",
        enableGlobalFilter: false,
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "mfa",
        enableGlobalFilter: false,
        accessorFn: (u) => (u.mfa ? "mfa on" : "mfa off"),
        header: "MFA",
        cell: ({ row }) => (
          <Tooltip>
            <TooltipTrigger render={<span className="inline-flex" />}>
              {row.original.mfa ? (
                <ShieldCheck className="size-4 text-success-ink" />
              ) : (
                <ShieldAlert className="size-4 text-warning-ink" />
              )}
            </TooltipTrigger>
            <TooltipContent>
              {row.original.mfa ? "Enrolled in MFA" : "No second factor"}
            </TooltipContent>
          </Tooltip>
        ),
      },
      {
        accessorKey: "lastActive",
        enableGlobalFilter: false,
        header: ({ column }) => <SortHeader column={column} title="Last active" />,
        cell: ({ row }) =>
          row.original.status === "invited" ? (
            <span className="text-muted-foreground">Never</span>
          ) : (
            <span className="whitespace-nowrap text-muted-foreground">{ago(row.original.lastActive)}</span>
          ),
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const user = row.original
          return (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${user.name}`} />}
              >
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-44">
                <DropdownMenuItem
                  disabled={!userById(user.id)}
                  onClick={() => navigate({ to: "/examples/iam/users/$id", params: { id: user.id } })}
                >
                  View profile
                </DropdownMenuItem>
                {user.status === "invited" && (
                  <DropdownMenuItem onClick={() => toast.success(`Invitation re-sent to ${user.email}`, TOASTER)}>
                    <Mail />
                    Resend invite
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  disabled={!user.mfa}
                  onClick={() => update([user.id], { mfa: false }, `MFA reset for ${user.name}`)}
                >
                  Reset MFA
                </DropdownMenuItem>
                {user.status === "suspended" ? (
                  <DropdownMenuItem onClick={() => update([user.id], { status: "active" }, `${user.name} reactivated`)}>
                    Reactivate
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={() => update([user.id], { status: "suspended" }, `${user.name} suspended`)}>
                    <Ban />
                    Suspend
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => setPendingDelete([user])}>
                  <Trash2 />
                  Delete user
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [navigate, update]
  )

  const confirmDelete = () => {
    const ids = pendingDelete.map((u) => u.id)
    setPeople((list) => list.filter((u) => !ids.includes(u.id)))
    toast.success(
      ids.length === 1 ? `${pendingDelete[0].name} deleted` : `${ids.length} users deleted`,
      TOASTER
    )
    setPendingDelete([])
  }

  return (
    <>
      <PageHeader
        title="Users"
        description={`${people.length} people in the directory. Provisioned by SCIM or invited by an admin.`}
      >
        <Button variant="outline" onClick={() => toast.info("Export queued. We'll email you the CSV.", TOASTER)}>
          <Download data-icon="inline-start" />
          Export
        </Button>
        <Button onClick={() => setInviteOpen(true)}>
          <UserPlus data-icon="inline-start" />
          Invite user
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={data}
        getRowId={(u) => u.id}
        globalFilter={query}
        emptyTitle="No users found"
        emptyDescription="No one matches that name, email or filter."
        toolbar={(table) => {
          const selected = table.getSelectedRowModel().rows.map((r) => r.original)
          return (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <InputGroup className="sm:max-w-xs">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Search name or email…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query && (
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => setQuery("")}>
                      <X />
                    </InputGroupButton>
                  </InputGroupAddon>
                )}
              </InputGroup>
              <Select items={statusItems} value={status} onValueChange={(v) => setStatus(v ?? "all")}>
                <SelectTrigger className="sm:w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{selected.length} selected</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      update(selected.map((u) => u.id), { status: "suspended" }, `${selected.length} users suspended`)
                      table.resetRowSelection()
                    }}
                  >
                    <Ban data-icon="inline-start" />
                    Suspend
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setPendingDelete(selected)
                      table.resetRowSelection()
                    }}
                  >
                    <Trash2 data-icon="inline-start" />
                    Delete
                  </Button>
                </div>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" className="sm:ml-auto" />}>
                  <Columns3 data-icon="inline-start" />
                  Columns
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-40">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Visible columns</DropdownMenuLabel>
                    {table
                      .getAllColumns()
                      .filter((column) => column.getCanHide())
                      .map((column) => (
                        <DropdownMenuCheckboxItem
                          key={column.id}
                          checked={column.getIsVisible()}
                          onCheckedChange={(checked) => column.toggleVisibility(checked)}
                        >
                          {columnLabels[column.id]}
                        </DropdownMenuCheckboxItem>
                      ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        }}
        footer={(table) =>
          `${table.getFilteredSelectedRowModel().rows.length} of ${table.getFilteredRowModel().rows.length} selected`
        }
      />

      <InviteDialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        existing={people}
        onInvite={(user) => {
          setPeople((list) => [user, ...list])
          toast.success(`Invitation sent to ${user.email}`, TOASTER)
        }}
      />

      <AlertDialog open={pendingDelete.length > 0} onOpenChange={(open) => !open && setPendingDelete([])}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive">
              <Trash2 />
            </AlertDialogMedia>
            <AlertDialogTitle>
              {pendingDelete.length === 1
                ? `Delete ${pendingDelete[0].name}?`
                : `Delete ${pendingDelete.length} users?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Their sessions end immediately and their API tokens are revoked. Audit history is kept.
              This can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

// People invited in this session have no profile page (the detail route
// reads the mock data), so their name is not a link.
function UserCell({ user }: { user: User }) {
  return (
    <HoverCard>
      <HoverCardTrigger
        delay={300}
        render={
          userById(user.id) ? (
            <Link
              to="/examples/iam/users/$id"
              params={{ id: user.id }}
              className="flex min-w-0 items-center gap-2.5"
            />
          ) : (
            <span className="flex min-w-0 items-center gap-2.5" />
          )
        }
      >
        <Avatar>
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
        <div className="grid min-w-0 leading-tight">
          <span className={userById(user.id) ? `truncate ${rowLink}` : "truncate font-medium"}>{user.name}</span>
          <span className="truncate text-xs text-muted-foreground">{user.email}</span>
        </div>
      </HoverCardTrigger>
      <HoverCardContent align="start" className="w-72">
        <div className="flex gap-3">
          <Avatar size="lg">
            <AvatarFallback>{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-1 text-sm">
            <div className="font-medium">{user.name}</div>
            <div className="text-muted-foreground">
              {user.title} · {user.department}
            </div>
            <div className="text-muted-foreground">{user.location}</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {user.groups.map((g) => (
                <Badge key={g} variant="secondary">
                  {g}
                </Badge>
              ))}
            </div>
            <div className="text-xs text-muted-foreground">Member since {formatDate(user.createdAt)}</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

const groupOptions: Array<Option> = groups.map((g) => ({ value: g.id, label: g.name }))
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function InviteDialog({
  open,
  onOpenChange,
  existing,
  onInvite,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  existing: Array<User>
  onInvite: (user: User) => void
}) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [role, setRole] = useState<string | null>("viewer")
  const [department, setDepartment] = useState<string | null>(null)
  const [memberOf, setMemberOf] = useState<Array<Option>>([])

  const reset = () => {
    setErrors({})
    setRole("viewer")
    setDepartment(null)
    setMemberOf([])
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const email = String(form.get("email") ?? "").trim().toLowerCase()
    const next: Record<string, string> = {}
    if (name.length < 2) next.name = "Enter the person's full name."
    if (!emailPattern.test(email)) next.email = "Enter a valid email address."
    else if (!email.endsWith("@northwind.dev")) next.email = "Only @northwind.dev addresses can be invited."
    else if (existing.some((u) => u.email === email)) next.email = "That person is already in the directory."
    if (!role) next.role = "Pick a role."
    if (!department) next.department = "Pick a department."
    setErrors(next)
    if (Object.keys(next).length) return

    onInvite({
      id: `usr_${email.split("@")[0].replace(/\W/g, "")}`,
      name,
      email,
      title: "New hire",
      department: department as User["department"],
      role: role as string,
      status: "invited",
      mfa: false,
      groups: memberOf.map((o) => o.value),
      location: "Remote",
      lastActive: NOW.toISOString(),
      createdAt: NOW.toISOString(),
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset()
        onOpenChange(next)
      }}
    >
      <DialogContent size="medium">
        <form onSubmit={submit} noValidate className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Invite a user</DialogTitle>
            <DialogDescription>
              They'll get an email to set a password and enroll a second factor.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!errors.name}>
                <FieldLabel htmlFor="invite-name">Full name</FieldLabel>
                <Input id="invite-name" name="name" placeholder="Jane Cooper" aria-invalid={!!errors.name} />
                <FieldError>{errors.name}</FieldError>
              </Field>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="invite-email">Work email</FieldLabel>
                <Input
                  id="invite-email"
                  name="email"
                  type="email"
                  placeholder="jane@northwind.dev"
                  aria-invalid={!!errors.email}
                />
                <FieldError>{errors.email}</FieldError>
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!errors.role}>
                <FieldLabel>Role</FieldLabel>
                <Select items={roleItems} value={role} onValueChange={setRole}>
                  <SelectTrigger className="w-full" aria-invalid={!!errors.role}>
                    <SelectValue placeholder="Choose a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Built-in</SelectLabel>
                      {roleItems.slice(0, 3).map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectGroup>
                      <SelectLabel>Custom</SelectLabel>
                      {roleItems.slice(3).map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldError>{errors.role}</FieldError>
              </Field>
              <Field data-invalid={!!errors.department}>
                <FieldLabel>Department</FieldLabel>
                <Select
                  items={departments.map((d) => ({ value: d, label: d }))}
                  value={department}
                  onValueChange={setDepartment}
                >
                  <SelectTrigger className="w-full" aria-invalid={!!errors.department}>
                    <SelectValue placeholder="Choose a department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError>{errors.department}</FieldError>
              </Field>
            </div>
            <Field>
              <FieldLabel>Groups</FieldLabel>
              <MultipleSelector
                value={memberOf}
                onChange={setMemberOf}
                defaultOptions={groupOptions}
                placeholder="Add to groups…"
                hidePlaceholderWhenSelected
                emptyIndicator={<p className="text-center text-sm text-muted-foreground">No groups found.</p>}
              />
              <FieldDescription>Group membership grants access on top of the role.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="invite-note">Personal note</FieldLabel>
              <Textarea id="invite-note" name="note" placeholder="Welcome aboard! Ping #it-help if anything breaks." rows={3} />
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="invite-sso" name="sso" defaultChecked />
              <FieldLabel htmlFor="invite-sso" className="font-normal">
                Require SSO sign-in (Okta)
              </FieldLabel>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button" />}>Cancel</DialogClose>
            <Button type="submit">
              <Mail data-icon="inline-start" />
              Send invite
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
