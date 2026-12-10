// What opens over a page. A form that creates or edits a record is a sheet from the
// right (`FormSheet`); so is a record's detail (`SideSheet`). A destructive step asks
// first in a centred dialog (`ConfirmDialog`). A form that runs an action and a
// read-only view are a centred dialog too, built from ui/dialog with its `size`. A record's
// sheet holds `SheetTabs`: the tab strip, then each tab as a card panel under its head.
import { useEffect, useId, useState } from "react"
import type { ComponentProps, FormEvent, ReactNode } from "react"

import { PageTabs } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import type { SectionTab } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"

// A destructive confirmation: Cancel is outline, the action destructive and named after
// what it does ("Delete service"). With `typeToConfirm` the action stays disabled until
// that exact text is typed. `onConfirm` may throw: its message shows above the buttons.
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  action,
  typeToConfirm,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: ReactNode
  action: string
  typeToConfirm?: string
  onConfirm: () => void | Promise<void>
}) {
  const id = useId()
  const [typed, setTyped] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  function change(next: boolean) {
    if (!next) {
      setTyped("")
      setError("")
    }
    onOpenChange(next)
  }

  async function confirm() {
    setBusy(true)
    setError("")
    try {
      await onConfirm()
      change(false)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {typeToConfirm && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={id}>
              Type <span className="font-mono">{typeToConfirm}</span> to confirm
            </Label>
            <Input id={id} className="font-mono" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => change(false)}>
            Cancel
          </Button>
          <Button variant="destructive" disabled={busy || (!!typeToConfirm && typed !== typeToConfirm)} onClick={confirm}>
            {action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// How wide a sheet is, by what it holds: `small` for a short form or a few facts,
// `medium` for a form with many fields, `large` for a record with tabs; or a width of
// its own (`size={400}`, `size="80vw"`). The three are set in ui/sheet.
type Size = ComponentProps<typeof SheetContent>["size"]

// A sheet from the right, as tall as the window: a ruled head, a body that is the only
// part that scrolls, and a foot that stays put. Mount it only while open: it slides in
// after mounting, and out before it calls `onClose`. With `onSubmit` it is a form: Enter
// and the foot's submit button call it. With `dirty`, closing asks before it drops
// unsaved changes.
export function SideSheet({
  title,
  description,
  size = "small",
  flush,
  actions,
  dirty,
  onClose,
  onSubmit,
  foot,
  children,
}: {
  title: ReactNode
  description?: ReactNode
  size?: Size
  // The body has no padding: its content (tabs, a panel) runs edge to edge, as on a page.
  flush?: boolean
  // Buttons at the right of the description's row; they wrap under it in a narrow window.
  actions?: ReactNode
  // Unsaved changes inside: closing asks first.
  dirty?: boolean
  onClose: () => void
  onSubmit?: () => void
  // The foot's content; `close` plays the exit, then `onClose` is called.
  foot?: (close: () => void) => ReactNode
  children: ReactNode
}) {
  // Opened after the first paint, or the sheet would appear without its entrance.
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(true), [])
  const [asking, setAsking] = useState(false)
  const change = (next: boolean) => (!next && dirty ? setAsking(true) : setOpen(next))
  const frame = "flex min-h-0 flex-1 flex-col"
  // The description is one row of facts: text, figures and a status badge, side by side
  const facts = "flex flex-wrap items-center gap-x-2 gap-y-1"
  const parts = (
    <>
      {/* The close button is over the title's row only */}
      <SheetHeader className={cn("border-b", !actions && "pr-12")}>
        <SheetTitle className={cn(actions && "pr-8")}>{title}</SheetTitle>
        {actions ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {description && <SheetDescription className={cn(facts, "min-w-0 flex-1 basis-64")}>{description}</SheetDescription>}
            <div className="ml-auto flex flex-wrap items-center gap-2">{actions}</div>
          </div>
        ) : (
          description && <SheetDescription className={facts}>{description}</SheetDescription>
        )}
      </SheetHeader>
      <div className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", !flush && "gap-4 p-4")}>{children}</div>
      {foot && <SheetFooter className="gap-3 border-t">{foot(() => change(false))}</SheetFooter>}
      {/* Inside the sheet, so it is a layer of it: Escape closes the question only */}
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title="Discard unsaved changes?"
        description="The changes made here are not saved yet."
        action="Discard changes"
        onConfirm={() => {
          setAsking(false)
          setOpen(false)
        }}
      />
    </>
  )
  return (
    <Sheet open={open} onOpenChange={change} onOpenChangeComplete={(next) => !next && onClose()}>
      <SheetContent className="gap-0" size={size}>
        {onSubmit ? (
          <form
            className={frame}
            onSubmit={(e: FormEvent) => {
              e.preventDefault()
              onSubmit()
            }}
          >
            {parts}
          </form>
        ) : (
          <div className={frame}>{parts}</div>
        )}
      </SheetContent>
    </Sheet>
  )
}

export type SheetTab = SectionTab

// The tabs of a record, as the only child of a `SideSheet flush`: `PageTabs` in a sheet.
// The strip sits right under the sheet's head; each tab is its head, then a card panel
// (or a plain table) that runs to the sheet's edges and fills what is left of it.
export function SheetTabs(props: { tabs: Array<SheetTab>; label: string; value?: string; onValueChange?: (value: string) => void }) {
  return <PageTabs inSheet {...props} />
}

// Two or three short fields that belong together, side by side from `sm` up.
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:auto-cols-fr sm:grid-flow-col">{children}</div>
}

// The frame of a form that creates or edits a record: a `SideSheet` around a form. Only
// the fields scroll (one FieldGroup, spaced here); a failure, Cancel and the
// submit button stay at the foot. Mount it only while open.
export function FormSheet({
  title,
  description,
  submit,
  busy,
  failure,
  onSubmit,
  onClose,
  size,
  cancel = "Cancel",
  extra,
  children,
}: {
  title: string
  description?: ReactNode
  // The submit button's label, named after what it does: "Create service", "Save changes".
  submit: string
  busy?: boolean
  // What the server answered, shown above the buttons.
  failure?: string
  onSubmit: () => void
  onClose: () => void
  // `medium` for a form with many fields.
  size?: Size
  // The label of the button that closes the sheet.
  cancel?: string
  // Buttons at the start of the foot, e.g. Back.
  extra?: ReactNode
  children: ReactNode
}) {
  return (
    <SideSheet
      title={title}
      description={description}
      size={size}
      onClose={onClose}
      onSubmit={onSubmit}
      foot={(close) => (
        <>
          {failure && (
            <Alert variant="destructive">
              <AlertDescription>{failure}</AlertDescription>
            </Alert>
          )}
          <div className="flex justify-end gap-2">
            {extra && <div className="mr-auto flex gap-2">{extra}</div>}
            <Button type="button" variant="outline" onClick={close}>
              {cancel}
            </Button>
            <Button type="submit" disabled={busy}>
              {submit}
            </Button>
          </div>
        </>
      )}
    >
      {/* The fields' spacing is the form's, so a FieldGroup is passed as it is */}
      <div className="contents [&>[data-slot=field-group]]:gap-4">{children}</div>
    </SideSheet>
  )
}
