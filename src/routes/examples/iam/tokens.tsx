import { useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { Copy, KeyRound, Plus, TriangleAlert } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

import { NOW, TOASTER, ago, formatDate, tokenScopes, tokens as seedTokens, userById, users } from "@/examples/iam/data"
import type { Token } from "@/examples/iam/data"
import { DataTable, SortHeader } from "@/examples/iam/data-table"
import { PageHeader } from "@/examples/iam/page"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/examples/iam/tokens")({
  component: TokensPage,
})

const expiryItems = [
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "365", label: "1 year" },
  { value: "never", label: "No expiry (not recommended)" },
]

const daysUntil = (iso: string) => Math.ceil((new Date(iso).getTime() - NOW.getTime()) / 86_400_000)

function TokensPage() {
  const [tokens, setTokens] = useState(seedTokens)
  const [creating, setCreating] = useState(false)
  const [revoking, setRevoking] = useState<Token | null>(null)

  const columns = useMemo<Array<ColumnDef<Token, any>>>(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => <SortHeader column={column} title="Name" />,
        cell: ({ row }) => (
          <div className="grid">
            <span className="font-medium">{row.original.name}</span>
            <code className="text-xs text-muted-foreground">{row.original.prefix}…</code>
          </div>
        ),
      },
      {
        id: "owner",
        accessorFn: (t) => userById(t.owner)?.name ?? "",
        header: "Owner",
      },
      {
        id: "scopes",
        header: "Scopes",
        cell: ({ row }) => (
          <div className="flex max-w-64 flex-wrap gap-1">
            {row.original.scopes.map((s) => (
              <Badge key={s} variant="outline" className="font-mono">
                {s}
              </Badge>
            ))}
          </div>
        ),
      },
      {
        id: "lastUsed",
        accessorFn: (t) => t.lastUsed ?? "",
        header: ({ column }) => <SortHeader column={column} title="Last used" />,
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {row.original.lastUsed ? ago(row.original.lastUsed) : "Never"}
          </span>
        ),
      },
      {
        id: "expires",
        accessorFn: (t) => t.expiresAt ?? "9999",
        header: ({ column }) => <SortHeader column={column} title="Expires" />,
        cell: ({ row }) => {
          const { expiresAt } = row.original
          if (!expiresAt) return <Badge variant="destructive">Never</Badge>
          const days = daysUntil(expiresAt)
          return days <= 14 ? (
            <Tooltip>
              <TooltipTrigger render={<Badge variant="secondary" className="bg-amber-500/10 text-amber-700 dark:text-amber-400" />}>
                <TriangleAlert />
                in {days} days
              </TooltipTrigger>
              <TooltipContent>Expires {formatDate(expiresAt, "PPP")}. Rotate it before then.</TooltipContent>
            </Tooltip>
          ) : (
            <span className="whitespace-nowrap text-muted-foreground">{formatDate(expiresAt)}</span>
          )
        },
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setRevoking(row.original)}>
            Revoke
          </Button>
        ),
      },
    ],
    []
  )

  return (
    <>
      <PageHeader title="API tokens" description="Machine credentials for SCIM, SIEM exports and automation.">
        <Button onClick={() => setCreating(true)}>
          <Plus data-icon="inline-start" />
          Create token
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={tokens}
        getRowId={(t) => t.id}
        emptyTitle="No API tokens"
        emptyDescription="Create one to connect an identity provider or export the audit log."
      />

      <CreateTokenDialog
        open={creating}
        onOpenChange={setCreating}
        onCreate={(token) => setTokens((list) => [token, ...list])}
      />

      <AlertDialog open={!!revoking} onOpenChange={(open) => !open && setRevoking(null)}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke “{revoking?.name}”?</AlertDialogTitle>
            <AlertDialogDescription>
              Requests using <code>{revoking?.prefix}…</code> start failing with 401 right away.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (!revoking) return
                setTokens((list) => list.filter((t) => t.id !== revoking.id))
                toast.success(`${revoking.name} revoked`, TOASTER)
                setRevoking(null)
              }}
            >
              Revoke
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

function randomSecret() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789"
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => alphabet[b % alphabet.length]).join("")
}

function CreateTokenDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (token: Token) => void
}) {
  const [expiry, setExpiry] = useState<string | null>("90")
  const [scopes, setScopes] = useState<Array<string>>(["users:read"])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [secret, setSecret] = useState<string | null>(null)

  const close = (next: boolean) => {
    if (!next) {
      setSecret(null)
      setErrors({})
      setScopes(["users:read"])
      setExpiry("90")
    }
    onOpenChange(next)
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = String(new FormData(event.currentTarget).get("name")).trim()
    const next: Record<string, string> = {}
    if (name.length < 3) next.name = "Name the token after what uses it, e.g. “Terraform”."
    if (scopes.length === 0) next.scopes = "Pick at least one scope."
    setErrors(next)
    if (Object.keys(next).length) return

    const value = `nw_live_${randomSecret()}`
    const created = NOW
    onCreate({
      id: `tok_${value.slice(8, 14)}`,
      name,
      prefix: value.slice(0, 12),
      owner: users[0].id,
      scopes,
      createdAt: created.toISOString(),
      lastUsed: null,
      expiresAt:
        expiry === "never" ? null : new Date(created.getTime() + Number(expiry) * 86_400_000).toISOString(),
    })
    setSecret(value)
  }

  const copy = async () => {
    if (!secret) return
    try {
      await navigator.clipboard.writeText(secret)
      toast.success("Token copied to clipboard", TOASTER)
    } catch {
      toast.error("Couldn't copy. Select the token and copy it by hand.", TOASTER)
    }
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-md">
        {secret ? (
          <div className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Token created</DialogTitle>
              <DialogDescription>Store it in your secrets manager now.</DialogDescription>
            </DialogHeader>
            <Alert>
              <TriangleAlert />
              <AlertTitle>You won't see this token again</AlertTitle>
              <AlertDescription>We only keep a hash. Lose it and you'll need a new one.</AlertDescription>
            </Alert>
            <InputGroup>
              <InputGroupAddon>
                <KeyRound />
              </InputGroupAddon>
              <InputGroupInput readOnly value={secret} className="font-mono text-xs" aria-label="New API token" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Copy token" onClick={copy}>
                  <Copy />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <DialogFooter>
              <DialogClose render={<Button />}>Done</DialogClose>
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Create API token</DialogTitle>
              <DialogDescription>Tokens act as you, limited to the scopes you pick.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field data-invalid={!!errors.name}>
                <FieldLabel htmlFor="token-name">Name</FieldLabel>
                <Input id="token-name" name="name" placeholder="e.g. Terraform provider" aria-invalid={!!errors.name} />
                <FieldError>{errors.name}</FieldError>
              </Field>
              <Field>
                <FieldLabel>Expiration</FieldLabel>
                <Select items={expiryItems} value={expiry} onValueChange={setExpiry}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {expiryItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {expiry === "never" && (
                  <FieldDescription className="text-amber-700 dark:text-amber-400">
                    Policy flags tokens without expiry in the next access review.
                  </FieldDescription>
                )}
              </Field>
              <FieldSet data-invalid={!!errors.scopes}>
                <FieldLegend variant="label">Scopes</FieldLegend>
                <div className="grid grid-cols-2 gap-3">
                  {tokenScopes.map((scope) => (
                    <Field key={scope.id} orientation="horizontal">
                      <Checkbox
                        id={`scope-${scope.id}`}
                        checked={scopes.includes(scope.id)}
                        onCheckedChange={(checked) =>
                          setScopes((list) => (checked ? [...list, scope.id] : list.filter((s) => s !== scope.id)))
                        }
                      />
                      <FieldLabel htmlFor={`scope-${scope.id}`} className="font-normal">
                        {scope.label}
                      </FieldLabel>
                    </Field>
                  ))}
                </div>
                <FieldError>{errors.scopes}</FieldError>
              </FieldSet>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Create token</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
