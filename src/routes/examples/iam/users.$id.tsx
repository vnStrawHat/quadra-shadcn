import { useState } from "react"
import { Link, createFileRoute, notFound } from "@tanstack/react-router"
import { toast } from "sonner"
import {
  ArrowLeft,
  CalendarIcon,
  Fingerprint,
  KeyRound,
  Laptop,
  LogOut,
  Mail,
  QrCode,
  ShieldCheck,
  Smartphone,
  Trash2,
  X,
} from "lucide-react"

import {
  NOW,
  TOASTER,
  ago,
  departments,
  formatDate,
  groups,
  initials,
  roleName,
  roles,
  sessionsFor,
  userById,
} from "@/examples/iam/data"
import type { User } from "@/examples/iam/data"
import { PageHeader, StatusBadge } from "@/examples/iam/page"
import { textLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Route = createFileRoute("/examples/iam/users/$id")({
  loader: ({ params }) => {
    const user = userById(params.id)
    if (!user) throw notFound()
    return user
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name} · IAM admin` }] }),
  component: UserPage,
  notFoundComponent: () => (
    <p className="text-sm text-muted-foreground">
      That user doesn't exist. <Link to="/examples/iam/users" className={textLink}>Back to users</Link>
    </p>
  ),
})

// Keyed by id so jumping between people (e.g. from the ⌘K palette) starts fresh.
function UserPage() {
  const seed = Route.useLoaderData()
  return <UserDetail key={seed.id} seed={seed} />
}

function UserDetail({ seed }: { seed: User }) {
  const [user, setUser] = useState(seed)
  // AlertDialogAction is a plain Button, so the dialog is closed by hand.
  const [confirming, setConfirming] = useState(false)
  const patch = (next: Partial<User>, message: string) => {
    setUser((u) => ({ ...u, ...next }))
    toast.success(message, TOASTER)
  }

  return (
    <>
      <Button variant="ghost" size="sm" className="-ml-2 w-fit" nativeButton={false} render={<Link to="/examples/iam/users" />}>
        <ArrowLeft data-icon="inline-start" />
        All users
      </Button>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback>{initials(user.name)}</AvatarFallback>
              {user.status === "active" && <AvatarBadge className="bg-success" />}
            </Avatar>
            {user.name}
            <StatusBadge status={user.status} />
          </span>
        }
        description={`${user.title} · ${user.department} · ${user.email}`}
      >
        <Button variant="outline" onClick={() => toast.success(`Password reset link sent to ${user.email}`, TOASTER)}>
          <Mail data-icon="inline-start" />
          Send reset link
        </Button>
        <AlertDialog open={confirming} onOpenChange={setConfirming}>
          <AlertDialogTrigger render={<Button variant={user.status === "suspended" ? "default" : "destructive"} />}>
            {user.status === "suspended" ? "Reactivate" : "Suspend"}
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {user.status === "suspended" ? `Reactivate ${user.name}?` : `Suspend ${user.name}?`}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {user.status === "suspended"
                  ? "They can sign in again with their existing password and second factor."
                  : "Active sessions end now and sign-in is blocked until you reactivate the account. Nothing is deleted."}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                variant={user.status === "suspended" ? "default" : "destructive"}
                onClick={() => {
                  setConfirming(false)
                  if (user.status === "suspended") patch({ status: "active" }, `${user.name} reactivated`)
                  else patch({ status: "suspended" }, `${user.name} suspended`)
                }}
              >
                {user.status === "suspended" ? "Reactivate" : "Suspend"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </PageHeader>

      <Tabs defaultValue="profile" className="gap-4">
        <TabsList variant="line" className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileTab user={user} onSave={(next) => patch(next, "Profile saved")} />
        </TabsContent>
        <TabsContent value="access">
          <AccessTab user={user} onChange={patch} />
        </TabsContent>
        <TabsContent value="sessions">
          <SessionsTab user={user} />
        </TabsContent>
        <TabsContent value="security">
          <SecurityTab user={user} onChange={patch} />
        </TabsContent>
      </Tabs>
    </>
  )
}

function ProfileTab({ user, onSave }: { user: User; onSave: (next: Partial<User>) => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name")).trim()
    const title = String(form.get("title")).trim()
    const next: Record<string, string> = {}
    if (name.length < 2) next.name = "Name is required."
    if (!title) next.title = "Job title is required."
    setErrors(next)
    if (Object.keys(next).length) return
    onSave({
      name,
      title,
      department: form.get("department") as User["department"],
      location: String(form.get("location")),
    })
  }

  return (
    <Card>
      <form onSubmit={submit} noValidate className="contents">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Synced from Workday nightly. Changes here last until the next sync.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
              <Input id="profile-name" name="name" defaultValue={user.name} aria-invalid={!!errors.name} />
              <FieldError>{errors.name}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-email">Email</FieldLabel>
              <Input id="profile-email" value={user.email} readOnly disabled />
              <FieldDescription>Managed by the identity provider.</FieldDescription>
            </Field>
            <Field data-invalid={!!errors.title}>
              <FieldLabel htmlFor="profile-title">Job title</FieldLabel>
              <Input id="profile-title" name="title" defaultValue={user.title} aria-invalid={!!errors.title} />
              <FieldError>{errors.title}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-department">Department</FieldLabel>
              <NativeSelect id="profile-department" name="department" defaultValue={user.department} className="w-full">
                {departments.map((d) => (
                  <NativeSelectOption key={d} value={d}>
                    {d}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-location">Location</FieldLabel>
              <Input id="profile-location" name="location" defaultValue={user.location} />
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-id">User ID</FieldLabel>
              <Input id="profile-id" value={user.id} readOnly className="font-mono" />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-between gap-2">
          <span className="text-sm text-muted-foreground">Member since {formatDate(user.createdAt)}</span>
          <Button type="submit">Save changes</Button>
        </CardFooter>
      </form>
    </Card>
  )
}

const groupNames = groups.map((g) => g.name)

function AccessTab({ user, onChange }: { user: User; onChange: (next: Partial<User>, message: string) => void }) {
  const [adding, setAdding] = useState<string | null>(null)
  const [expires, setExpires] = useState<Date | undefined>(
    user.groups.includes("contractors") ? new Date("2027-03-31T00:00:00Z") : undefined
  )
  const memberOf = groups.filter((g) => user.groups.includes(g.id))
  const available = groupNames.filter((name) => !memberOf.some((g) => g.name === name))

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Role</CardTitle>
          <CardDescription>One role per person. Groups can add access on top.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend className="sr-only">Role</FieldLegend>
            <RadioGroup
              value={user.role}
              onValueChange={(value) => onChange({ role: String(value) }, `Role changed to ${roleName(String(value))}`)}
            >
              {roles.map((role) => (
                <FieldLabel key={role.id} htmlFor={`role-${role.id}`}>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>
                        {role.name}
                        {role.builtIn && <Badge variant="secondary">Built-in</Badge>}
                      </FieldTitle>
                      <FieldDescription>{role.description}</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value={role.id} id={`role-${role.id}`} />
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </FieldSet>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Groups</CardTitle>
            <CardDescription>{memberOf.length} memberships</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex gap-2">
              <Combobox items={available} value={adding} onValueChange={setAdding}>
                <ComboboxInput placeholder="Find a group…" className="flex-1" showClear />
                <ComboboxContent>
                  <ComboboxEmpty>No groups left to add.</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
              <Button
                variant="outline"
                disabled={!adding}
                onClick={() => {
                  const group = groups.find((g) => g.name === adding)
                  if (!group) return
                  onChange({ groups: [...user.groups, group.id] }, `Added to ${group.name}`)
                  setAdding(null)
                }}
              >
                Add
              </Button>
            </div>
            <ItemGroup className="gap-2">
              {memberOf.map((group) => (
                <Item key={group.id} variant="outline" size="sm">
                  <ItemContent>
                    <ItemTitle>
                      {group.name}
                      {group.managedBy === "scim" && <Badge variant="outline">SCIM</Badge>}
                    </ItemTitle>
                    <ItemDescription>{group.description}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove from ${group.name}`}
                      disabled={group.managedBy === "scim"}
                      onClick={() =>
                        onChange({ groups: user.groups.filter((g) => g !== group.id) }, `Removed from ${group.name}`)
                      }
                    >
                      <X />
                    </Button>
                  </ItemActions>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Access expiry</CardTitle>
            <CardDescription>Suspend the account automatically on a date. Useful for contractors.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" className="w-56 justify-start font-normal" />}>
                <CalendarIcon data-icon="inline-start" />
                {expires ? formatDate(expires.toISOString(), "PPP") : <span className="text-muted-foreground">No expiry</span>}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  timeZone="UTC"
                  today={NOW}
                  selected={expires}
                  defaultMonth={expires ?? NOW}
                  disabled={{ before: NOW }}
                  onSelect={(date) => {
                    setExpires(date)
                    if (date) toast.success(`Access expires ${formatDate(date.toISOString(), "PPP")}`, TOASTER)
                  }}
                />
              </PopoverContent>
            </Popover>
            {expires && (
              <Button variant="ghost" onClick={() => setExpires(undefined)}>
                Clear
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SessionsTab({ user }: { user: User }) {
  const [sessions, setSessions] = useState(() => sessionsFor(user))
  const revoke = (id: string) => {
    setSessions((list) => list.filter((s) => s.id !== id))
    toast.success("Session revoked", TOASTER)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active sessions</CardTitle>
        <CardDescription>Devices signed in as {user.name}. Revoking signs the device out within a minute.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Device</TableHead>
              <TableHead>IP address</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              <TableHead>Last seen</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {sessions.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                  No active sessions.
                </TableCell>
              </TableRow>
            )}
            {sessions.map((session) => (
              <TableRow key={session.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {session.device.includes("Phone") || session.device.includes("Pixel") ? (
                      <Smartphone className="size-4 text-muted-foreground" />
                    ) : (
                      <Laptop className="size-4 text-muted-foreground" />
                    )}
                    <span className="font-medium">{session.device}</span>
                    <span className="text-muted-foreground">{session.browser}</span>
                    {session.current && <Badge variant="secondary">Most recent</Badge>}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">{session.ip}</TableCell>
                <TableCell className="hidden md:table-cell">{session.location}</TableCell>
                <TableCell className="text-muted-foreground">{ago(session.lastSeen)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => revoke(session.id)}>
                    Revoke
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      {sessions.length > 1 && (
        <CardFooter className="justify-end">
          <Button
            variant="destructive"
            onClick={() => {
              setSessions([])
              toast.success(`Signed ${user.name} out everywhere`, TOASTER)
            }}
          >
            <LogOut data-icon="inline-start" />
            Sign out of all devices
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

function SecurityTab({ user, onChange }: { user: User; onChange: (next: Partial<User>, message: string) => void }) {
  const [forceReset, setForceReset] = useState(false)
  const [newCountries, setNewCountries] = useState(true)

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Second factors</CardTitle>
          <CardDescription>
            {user.mfa ? "This account is protected by MFA." : "No second factor yet. Sign-in relies on the password alone."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup className="gap-2">
            <Item variant="outline">
              <ItemMedia variant="icon">
                <Smartphone />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Authenticator app</ItemTitle>
                <ItemDescription>{user.mfa ? "Enrolled · 1Password" : "Not set up"}</ItemDescription>
              </ItemContent>
              <ItemActions>
                {user.mfa ? (
                  <Button variant="outline" size="sm" onClick={() => onChange({ mfa: false }, "Authenticator removed")}>
                    <Trash2 data-icon="inline-start" />
                    Remove
                  </Button>
                ) : (
                  <EnrollDialog onEnrolled={() => onChange({ mfa: true }, "Authenticator app enrolled")} />
                )}
              </ItemActions>
            </Item>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <Fingerprint />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Passkeys</ItemTitle>
                <ItemDescription>{user.mfa ? "MacBook Touch ID" : "None registered"}</ItemDescription>
              </ItemContent>
            </Item>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <KeyRound />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Recovery codes</ItemTitle>
                <ItemDescription>{user.mfa ? "8 of 10 left" : "Generated after enrollment"}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={!user.mfa}
                  onClick={() => toast.success("New recovery codes generated", TOASTER)}
                >
                  Regenerate
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sign-in rules</CardTitle>
          <CardDescription>Overrides for this person only.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-1">
              <Label htmlFor="force-reset">Require a new password</Label>
              <p className="text-sm text-muted-foreground">Asked at the next sign-in.</p>
            </div>
            <Switch
              id="force-reset"
              checked={forceReset}
              onCheckedChange={(checked) => {
                setForceReset(checked)
                toast.success(checked ? "Password change required" : "Requirement removed", TOASTER)
              }}
            />
          </div>
          <Separator />
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-1">
              <Label htmlFor="new-countries">Allow sign-in from new countries</Label>
              <p className="text-sm text-muted-foreground">Otherwise a new country triggers an email challenge.</p>
            </div>
            <Switch id="new-countries" checked={newCountries} onCheckedChange={setNewCountries} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function EnrollDialog({ onEnrolled }: { onEnrolled: () => void }) {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState("")
  const [error, setError] = useState("")

  const verify = (event: React.FormEvent) => {
    event.preventDefault()
    if (code.length < 6) return setError("Enter all 6 digits from the app.")
    if (code === "000000") return setError("That code didn't match. Codes change every 30 seconds.")
    setOpen(false)
    setCode("")
    setError("")
    onEnrolled()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" />}>
        <ShieldCheck data-icon="inline-start" />
        Set up
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={verify} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Set up an authenticator app</DialogTitle>
            <DialogDescription>Scan the code with 1Password, Authy or Google Authenticator.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-4">
            <div className="flex size-28 shrink-0 items-center justify-center rounded-lg border bg-muted">
              <QrCode className="size-16 text-muted-foreground" />
            </div>
            <div className="grid gap-1 text-sm">
              <span className="text-muted-foreground">Can't scan? Enter this key:</span>
              <code className="rounded bg-muted px-1.5 py-1 font-mono text-xs break-all">JBSW Y3DP EHPK 3PXP</code>
            </div>
          </div>
          <Field data-invalid={!!error}>
            <FieldLabel htmlFor="otp">Verification code</FieldLabel>
            <InputOTP
              id="otp"
              maxLength={6}
              pattern="^[0-9]*$"
              value={code}
              onChange={(value) => {
                setCode(value)
                setError("")
              }}
              aria-invalid={!!error}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} aria-invalid={!!error} />
                <InputOTPSlot index={1} aria-invalid={!!error} />
                <InputOTPSlot index={2} aria-invalid={!!error} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} aria-invalid={!!error} />
                <InputOTPSlot index={4} aria-invalid={!!error} />
                <InputOTPSlot index={5} aria-invalid={!!error} />
              </InputOTPGroup>
            </InputOTP>
            {error ? <FieldError>{error}</FieldError> : <FieldDescription>Any 6 digits work in this demo, except 000000.</FieldDescription>}
          </Field>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Verify and enable</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
