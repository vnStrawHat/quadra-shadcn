import { useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Check, Circle, CircleSlash, GitCommitHorizontal, Rocket, Undo2, X } from "lucide-react"
import { toast as sonner } from "sonner"

import type { ConfettiRef } from "@/components/ui/confetti"
import type { Deployment, Stage, StageStatus } from "@/examples/devops/data"
import { deployments as seed, pipelineLog, services, sonnerId } from "@/examples/devops/data"
import { cell, head, joined, panel } from "@/examples/devops/panel"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/ui/code-block"
import { Confetti } from "@/components/ui/confetti"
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
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/motion-radio-group"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"

export const Route = createFileRoute("/examples/devops/deployments")({
  component: DeploymentsPage,
})

// A stable object: Confetti recreates its canvas instance whenever globalOptions changes identity.
const confettiGlobal = { resize: true, useWorker: true }

const serviceItems = services.map((s) => ({ value: s.id, label: s.name }))

const strategies = [
  { value: "rolling", title: "Rolling", body: "Replace pods 25% at a time." },
  { value: "blue-green", title: "Blue / green", body: "Switch all traffic once the new stack is healthy." },
  { value: "canary", title: "Canary", body: "5% → 25% → 100% with automatic analysis." },
] as const

const statusBadge: Record<Deployment["status"], string> = {
  succeeded: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  running: "bg-sky-500/15 text-sky-700 dark:text-sky-400",
  failed: "bg-red-500/15 text-red-700 dark:text-red-400",
  queued: "bg-muted text-muted-foreground",
  "rolled back": "bg-amber-500/15 text-amber-700 dark:text-amber-400",
}

function StageIcon({ status }: { status: StageStatus }) {
  if (status === "running") return <Spinner className="text-sky-500" />
  if (status === "succeeded") return <Check className="size-4 text-emerald-500" />
  if (status === "failed") return <X className="size-4 text-red-500" />
  if (status === "skipped") return <CircleSlash className="size-4 text-muted-foreground" />
  return <Circle className="size-4 text-muted-foreground/50" />
}

function Stages({ stages }: { stages: Array<Stage> }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1 gap-y-2">
      {stages.map((s, i) => (
        <li key={s.name} className="flex items-center gap-1">
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs",
              s.status === "running" && "border-sky-500/40 bg-sky-500/5",
              s.status === "failed" && "border-red-500/40 bg-red-500/5",
            )}
          >
            <StageIcon status={s.status} />
            {s.name}
          </span>
          {i < stages.length - 1 && <span className="h-px w-3 bg-border" />}
        </li>
      ))}
    </ol>
  )
}

let nextId = 9183

function DeploymentsPage() {
  const [items, setItems] = useState<Array<Deployment>>(seed)
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [service, setService] = useState("checkout")
  const [version, setVersion] = useState("v4.10.0")
  const [strategy, setStrategy] = useState<Deployment["strategy"]>("canary")
  const [smoke, setSmoke] = useState(true)
  const confetti = useRef<ConfettiRef>(null)
  // Rollouts started here that the user aborted; their timer stops on its next tick.
  const aborted = useRef<Set<string>>(new Set())

  const active = items.filter((d) => d.status === "running" || d.status === "queued")
  const done = items.filter((d) => d.status !== "running" && d.status !== "queued")
  const selected = items.find((d) => d.id === selectedId)

  const patch = (id: string, fn: (d: Deployment) => Deployment) =>
    setItems((prev) => prev.map((d) => (d.id === id ? fn(d) : d)))

  const startDeploy = () => {
    const id = `dep-${nextId++}`
    const stageCount = seed[1].stages.length
    const dep: Deployment = {
      id,
      service,
      version,
      commit: "f00dfee",
      message: "Manual deploy from console",
      author: "Priya Nair",
      env: "production",
      strategy,
      status: "running",
      started: "just now",
      duration: "—",
      progress: 0,
      stages: seed[1].stages.map((s, i) => ({
        ...s,
        status: i === 0 ? "running" : smoke || s.name !== "Smoke tests" ? "pending" : "skipped",
        duration: "—",
      })),
    }
    setItems((prev) => [dep, ...prev])
    setOpen(false)

    let step = 0
    const rollout = new Promise<void>((resolve, reject) => {
      const timer = setInterval(() => {
        if (aborted.current.has(id)) {
          clearInterval(timer)
          reject(new Error("aborted"))
          return
        }
        step += 1
        patch(id, (d) => {
          const stages = d.stages.map((s, i): Stage => {
            if (s.status === "skipped") return s
            if (i < step) return { ...s, status: "succeeded", duration: `${20 + i * 7}s` }
            if (i === step) return { ...s, status: "running" }
            return s
          })
          const finished = step >= stageCount
          return {
            ...d,
            stages,
            progress: Math.min(100, Math.round((step / stageCount) * 100)),
            status: finished ? "succeeded" : "running",
            duration: finished ? "2m 54s" : d.duration,
          }
        })
        if (step >= stageCount) {
          clearInterval(timer)
          resolve()
        }
      }, 900)
    })

    void toast.promise(rollout, {
      loading: { title: `Deploying ${service} ${version}`, description: `${strategy} rollout to production` },
      success: () => {
        void confetti.current?.fire({ particleCount: 140, spread: 90, origin: { y: 0.7 } })
        return { title: `${service} ${version} is live`, description: "All stages passed." }
      },
      error: { title: `${service} ${version} aborted`, description: "Traffic stays on the previous release." },
    })
  }

  const abort = (d: Deployment) => {
    aborted.current.add(d.id)
    patch(d.id, (x) => ({
      ...x,
      status: "failed",
      stages: x.stages.map((s) => (s.status === "running" ? { ...s, status: "failed" } : s)),
    }))
    sonner.error(`Aborted ${d.service} ${d.version}`, { toasterId: sonnerId, description: "Traffic stays on the previous release." })
  }

  const rollback = (d: Deployment) => {
    patch(d.id, (x) => ({ ...x, status: "rolled back" }))
    setSelectedId(null)
    sonner.warning(`Rolled back ${d.service} from ${d.version}`, { toasterId: sonnerId })
  }

  return (
    <>
      <Confetti
        ref={confetti}
        manualstart
        globalOptions={confettiGlobal}
        className="pointer-events-none fixed inset-0 z-100 size-full"
      />

      <div className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Deployments</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pipelines across all services. Click a row for its stages and build log.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button />}>
            <Rocket />
            New deployment
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>New deployment</DialogTitle>
              <DialogDescription>Ship a tagged image to production.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <FieldLabel>Service</FieldLabel>
                  <Select items={serviceItems} value={service} onValueChange={(v) => v && setService(v)}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {serviceItems.map((s) => (
                          <SelectItem key={s.value} value={s.value}>
                            {s.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="deploy-version">Version</FieldLabel>
                  <Input id="deploy-version" value={version} onChange={(e) => setVersion(e.target.value)} />
                </Field>
              </div>
              <Field>
                <FieldLabel>Strategy</FieldLabel>
                <RadioGroup value={strategy} onValueChange={(v) => setStrategy(v as Deployment["strategy"])} className="gap-2">
                  {strategies.map((s) => (
                    <Label
                      key={s.value}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal has-data-checked:border-primary/50 has-data-checked:bg-muted/50"
                    >
                      <RadioGroupItem value={s.value} className="mt-0.5 flex items-center justify-center" />
                      <span className="grid gap-0.5">
                        <span className="font-medium">{s.title}</span>
                        <span className="text-xs text-muted-foreground">{s.body}</span>
                      </span>
                    </Label>
                  ))}
                </RadioGroup>
              </Field>
              <Field orientation="horizontal">
                <Switch id="deploy-smoke" checked={smoke} onCheckedChange={setSmoke} />
                <div className="grid gap-0.5">
                  <FieldLabel htmlFor="deploy-smoke">Run smoke tests</FieldLabel>
                  <FieldDescription>Skipping them is logged in the audit trail.</FieldDescription>
                </div>
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button disabled={!version.trim()} onClick={startDeploy}>
                Deploy
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* One cell per rollout in progress, then the recent ones in a table */}
      <Card className={cn(panel, joined)}>
        {active.map((d) => (
          <div key={d.id} className={cell}>
            <CardHeader className={head}>
              <CardTitle className="flex min-w-0 items-center gap-2">
                {d.status === "running" && <Spinner />}
                {d.service}
                <code className="text-xs font-normal text-muted-foreground">{d.version}</code>
                <Badge className={statusBadge[d.status]}>{d.status}</Badge>
                <Badge variant="outline">{d.strategy}</Badge>
              </CardTitle>
              {d.status === "running" && (
                <CardAction className="row-span-1 self-center">
                  <Button size="sm" variant="destructive" onClick={() => abort(d)}>
                    Abort
                  </Button>
                </CardAction>
              )}
            </CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-xs text-muted-foreground">
                {d.message} · {d.author} · started {d.started}
              </p>
              <Stages stages={d.stages} />
              <Progress value={d.progress} />
            </CardContent>
          </div>
        ))}

        <div className={cn(cell, "flex-1 gap-0")}>
          <CardHeader className={head}>
            <CardTitle>Recent</CardTitle>
          </CardHeader>
          <Table className="[&_th]:h-8 [&_td]:h-8 [&_td]:py-0">
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Service</TableHead>
                <TableHead>Change</TableHead>
                <TableHead>Env</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead className="pr-4 text-right">Started</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {done.map((d) => (
                <TableRow key={d.id} className="cursor-pointer" onClick={() => setSelectedId(d.id)}>
                  <TableCell className="pl-4">
                    <span className="font-medium">{d.service}</span>
                    <code className="ml-2 text-xs text-muted-foreground">{d.version}</code>
                  </TableCell>
                  <TableCell className="max-w-72 truncate">
                    <GitCommitHorizontal className="mr-1 inline size-3.5 text-muted-foreground" />
                    {d.message}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{d.env}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusBadge[d.status]}>{d.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{d.duration}</TableCell>
                  <TableCell className="pr-4 text-right text-muted-foreground">{d.started}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <Drawer open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <DrawerContent>
          {selected && (
            <div className="mx-auto flex w-full max-w-3xl flex-col overflow-y-auto">
              <DrawerHeader>
                <DrawerTitle>
                  {selected.service} {selected.version}
                </DrawerTitle>
                <DrawerDescription>
                  {selected.id} · {selected.commit} · {selected.strategy} · {selected.author}
                </DrawerDescription>
              </DrawerHeader>
              <div className="grid gap-4 px-4">
                <Stages stages={selected.stages} />
                <CodeBlock code={pipelineLog} language="shellsession" filename="build.log" scrollable maxHeight={260} />
              </div>
              <DrawerFooter className="flex-row justify-end">
                {selected.status === "succeeded" && (
                  <Button variant="outline" onClick={() => rollback(selected)}>
                    <Undo2 />
                    Roll back
                  </Button>
                )}
                <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
              </DrawerFooter>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  )
}
