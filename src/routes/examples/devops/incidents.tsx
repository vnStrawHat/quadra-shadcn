import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { BellRing, CheckCircle2, FileText, MessageSquare, MousePointerClick, Wrench } from "lucide-react"
import { toast } from "sonner"

import type { Incident, IncidentStatus, TimelineEntry } from "@/examples/devops/data"
import { incidents as seed, people, severityClass, sonnerId } from "@/examples/devops/data"
import { cell, head, joined, panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DotPattern } from "@/components/ui/dot-pattern"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

export const Route = createFileRoute("/examples/devops/incidents")({
  component: IncidentsPage,
})

const statuses: Array<{ value: IncidentStatus; label: string }> = [
  { value: "investigating", label: "Investigating" },
  { value: "identified", label: "Identified" },
  { value: "monitoring", label: "Monitoring" },
  { value: "resolved", label: "Resolved" },
]

const kindIcon: Record<TimelineEntry["kind"], typeof BellRing> = {
  alert: BellRing,
  update: MessageSquare,
  action: Wrench,
  resolved: CheckCircle2,
}

const byName = Object.values(people).reduce<Record<string, (typeof people)[string]>>((acc, p) => ({ ...acc, [p.name]: p }), {})

function IncidentsPage() {
  const [items, setItems] = useState<Array<Incident>>(seed)
  const [view, setView] = useState<"active" | "resolved">("active")
  const [selectedId, setSelectedId] = useState<string | null>(seed[0].id)
  const [note, setNote] = useState("")
  const [postmortemOpen, setPostmortemOpen] = useState(false)
  const [postmortems, setPostmortems] = useState<Set<string>>(() => new Set())

  const visible = items.filter((i) => (view === "resolved" ? i.status === "resolved" : i.status !== "resolved"))
  const selected = items.find((i) => i.id === selectedId)
  const commander = selected ? byName[selected.commander] : undefined

  const patch = (id: string, fn: (i: Incident) => Incident) => setItems((prev) => prev.map((i) => (i.id === id ? fn(i) : i)))

  const setStatus = (incident: Incident, status: IncidentStatus) => {
    patch(incident.id, (i) => ({
      ...i,
      status,
      timeline: [
        ...i.timeline,
        { time: "14:16", author: "Priya Nair", kind: status === "resolved" ? "resolved" : "update", text: `Status changed to ${status}.` },
      ],
    }))
    toast(`${incident.id} is now ${status}`, { toasterId: sonnerId })
  }

  const postUpdate = (incident: Incident) => {
    patch(incident.id, (i) => ({ ...i, timeline: [...i.timeline, { time: "14:16", author: "Priya Nair", kind: "update", text: note.trim() }] }))
    setNote("")
    toast.success("Update posted to #inc-" + incident.id.toLowerCase(), { toasterId: sonnerId })
  }

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-medium">Incidents</h1>
        <p className="mt-1 text-sm text-muted-foreground">Declare, coordinate and review. Updates are mirrored to Slack.</p>
      </div>

      {/* Master/detail: the list and the selected incident as two cells filling the panel */}
      <Card className={cn(panel, joined)}>
        <div className={cn("grid min-w-0 flex-1 lg:grid-cols-[22rem_minmax(0,1fr)]", joined)}>
          <div className="flex min-w-0 flex-col bg-(--panel,var(--sidebar))">
            <Tabs
              value={view}
              onValueChange={(v) => {
                setView(v as "active" | "resolved")
                setSelectedId(null)
              }}
              className="gap-0"
            >
              <TabsList variant="line" className="w-full justify-start rounded-none border-b bg-card px-2">
                <TabsTrigger value="active" className="flex-none">Active</TabsTrigger>
                <TabsTrigger value="resolved" className="flex-none">Resolved</TabsTrigger>
              </TabsList>
            </Tabs>
            {visible.map((i) => (
              <button
                key={i.id}
                type="button"
                onClick={() => setSelectedId(i.id)}
                className={cn(
                  "flex flex-col gap-1.5 border-b px-4 py-3 text-left text-sm transition-colors hover:bg-muted/50",
                  i.id === selectedId && "bg-muted/60",
                )}
              >
                <div className="flex items-center gap-2">
                  <Badge className={severityClass[i.severity]}>{i.severity}</Badge>
                  <span className="font-mono text-xs text-muted-foreground">{i.id}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{i.duration}</span>
                </div>
                <span className="font-medium">{i.title}</span>
                <span className="text-xs text-muted-foreground capitalize">
                  {i.status} · {i.service}
                </span>
              </button>
            ))}
          </div>

          {!selected ? (
            <div className="relative flex min-h-80 flex-col overflow-hidden bg-(--panel,var(--sidebar))">
              <DotPattern className="[mask-image:radial-gradient(260px_circle_at_center,white,transparent)] fill-muted-foreground/30" />
              <Empty className="relative">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MousePointerClick />
                  </EmptyMedia>
                  <EmptyTitle>Select an incident</EmptyTitle>
                  <EmptyDescription>Its timeline, impact and postmortem appear here.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : (
            <div className={cn("flex min-w-0 flex-col", joined)}>
              <div className={cell}>
                <CardHeader className={head}>
                  <CardTitle className="flex min-w-0 items-center gap-2">
                    <Badge className={severityClass[selected.severity]}>{selected.severity}</Badge>
                    <span className="truncate">{selected.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-mono text-xs">{selected.id}</span>
                  <span className="text-xs">started {selected.started}</span>
                  <span>·</span>
                  Commander
                  <HoverCard>
                    <HoverCardTrigger
                      render={<span className="inline-flex cursor-default items-center gap-1.5 font-medium text-foreground" />}
                    >
                      <Avatar className="size-5">
                        <AvatarFallback className="text-[10px]">{commander?.initials}</AvatarFallback>
                      </Avatar>
                      {selected.commander}
                    </HoverCardTrigger>
                    <HoverCardContent className="w-64">
                      <div className="flex gap-3">
                        <Avatar>
                          <AvatarFallback>{commander?.initials}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-0.5 text-sm">
                          <span className="font-medium">{selected.commander}</span>
                          <span className="text-xs text-muted-foreground">
                            {commander?.role} · {commander?.handle}
                          </span>
                          <span className="text-xs text-muted-foreground">{commander?.timezone}</span>
                        </div>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                  {/* Status and postmortem, kept out of the one-line header */}
                  <div className="ml-auto flex items-center gap-2 text-foreground">
                    <Select items={statuses} value={selected.status} onValueChange={(v) => v && setStatus(selected, v)}>
                      <SelectTrigger size="sm" className="w-36" aria-label="Status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {statuses.map((s) => (
                            <SelectItem key={s.value} value={s.value}>
                              {s.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>

                    <Drawer open={postmortemOpen} onOpenChange={setPostmortemOpen}>
                      <DrawerTrigger render={<Button size="sm" variant="outline" disabled={selected.status !== "resolved"} />}>
                        <FileText />
                        {postmortems.has(selected.id) ? "Edit postmortem" : "Write postmortem"}
                      </DrawerTrigger>
                      <DrawerContent>
                        <div className="mx-auto flex w-full max-w-2xl flex-col overflow-y-auto pb-6">
                          <DrawerHeader>
                            <DrawerTitle>Postmortem · {selected.id}</DrawerTitle>
                            <DrawerDescription>Blameless review. Five short questions; press a letter key to pick a choice.</DrawerDescription>
                          </DrawerHeader>
                          <div className="px-4">
                            <Questionnaire
                              defaultItem="detection"
                              shortcuts="letters"
                              onSubmit={(e) => {
                                e.preventDefault()
                                const data = new FormData(e.currentTarget)
                                setPostmortems((prev) => new Set(prev).add(selected.id))
                                setPostmortemOpen(false)
                                toast.success(`Postmortem for ${selected.id} saved`, {
                                  toasterId: sonnerId,
                                  description: `Root cause: ${String(data.get("cause") ?? "unknown")}`,
                                })
                              }}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-muted-foreground">{selected.service}</span>
                                <QuestionnaireProgress />
                              </div>
                              <Separator />
                              <QuestionnaireItem name="detection" required>
                                <QuestionnaireTitle>How was the incident detected?</QuestionnaireTitle>
                                <QuestionnaireChoices className="sm:grid-cols-2">
                                  <QuestionnaireChoice value="alert">Automated alert</QuestionnaireChoice>
                                  <QuestionnaireChoice value="synthetic">Synthetic check</QuestionnaireChoice>
                                  <QuestionnaireChoice value="customer">Customer report</QuestionnaireChoice>
                                  <QuestionnaireChoice value="engineer">An engineer noticed</QuestionnaireChoice>
                                </QuestionnaireChoices>
                                <QuestionnaireError />
                              </QuestionnaireItem>
                              <QuestionnaireItem name="cause" required>
                                <QuestionnaireTitle>What category was the root cause?</QuestionnaireTitle>
                                <QuestionnaireChoices>
                                  <QuestionnaireChoice value="change">
                                    Deploy or config change
                                    <QuestionnaireChoiceDescription>A release, flag flip or manifest edit.</QuestionnaireChoiceDescription>
                                  </QuestionnaireChoice>
                                  <QuestionnaireChoice value="capacity">
                                    Capacity
                                    <QuestionnaireChoiceDescription>Load beyond what we provisioned.</QuestionnaireChoiceDescription>
                                  </QuestionnaireChoice>
                                  <QuestionnaireChoice value="dependency">
                                    Dependency failure
                                    <QuestionnaireChoiceDescription>A vendor or another internal service.</QuestionnaireChoiceDescription>
                                  </QuestionnaireChoice>
                                  <QuestionnaireChoice value="unknown">Still unknown</QuestionnaireChoice>
                                </QuestionnaireChoices>
                                <QuestionnaireError />
                              </QuestionnaireItem>
                              <QuestionnaireItem name="mitigation" multiple>
                                <QuestionnaireTitle>Which mitigations helped?</QuestionnaireTitle>
                                <QuestionnaireDescription>Pick all that apply.</QuestionnaireDescription>
                                <QuestionnaireChoices className="sm:grid-cols-2">
                                  <QuestionnaireChoice value="rollback">Rollback</QuestionnaireChoice>
                                  <QuestionnaireChoice value="scale">Scale out</QuestionnaireChoice>
                                  <QuestionnaireChoice value="flag">Feature flag off</QuestionnaireChoice>
                                  <QuestionnaireChoice value="failover">Region failover</QuestionnaireChoice>
                                </QuestionnaireChoices>
                              </QuestionnaireItem>
                              <QuestionnaireItem name="minutes" required>
                                <QuestionnaireTitle>For how many minutes were customers affected?</QuestionnaireTitle>
                                <QuestionnaireInput type="number" min={0} placeholder="e.g. 12" />
                                <QuestionnaireError />
                              </QuestionnaireItem>
                              <QuestionnaireItem name="owner">
                                <QuestionnaireTitle>Who owns the follow-up actions?</QuestionnaireTitle>
                                <QuestionnaireInput placeholder="@handle" defaultValue={people.priya.handle} />
                              </QuestionnaireItem>
                              <QuestionnaireActions>
                                <QuestionnairePrevious size="sm" />
                                <QuestionnaireSkip size="sm" variant="ghost" />
                                <QuestionnaireNext size="sm" />
                                <QuestionnaireSubmit size="sm">Save postmortem</QuestionnaireSubmit>
                              </QuestionnaireActions>
                            </Questionnaire>
                          </div>
                        </div>
                      </DrawerContent>
                    </Drawer>
                  </div>
                </CardContent>
              </div>

              <div className={cell}>
                <CardHeader className={head}>
                  <CardTitle className="flex items-center gap-2">
                    <BellRing className="size-4 text-muted-foreground" />
                    Customer impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{selected.impact}</CardContent>
              </div>

              {/* The timeline scrolls; the update box follows it, ruled off */}
              <div className={cn(cell, "flex-1 gap-0 pb-0")}>
                <CardHeader className={head}>
                  <CardTitle>Timeline</CardTitle>
                </CardHeader>
                <ScrollArea className="h-72">
                  <ol className="relative grid gap-4 p-4">
                    {selected.timeline.map((t, idx) => {
                      const Icon = kindIcon[t.kind]
                      return (
                        <li key={idx} className="grid grid-cols-[auto_1fr] gap-3">
                          <span
                            className={cn(
                              "flex size-7 items-center justify-center rounded-full border bg-background",
                              t.kind === "alert" && "text-red-500",
                              t.kind === "resolved" && "text-emerald-500",
                            )}
                          >
                            <Icon className="size-3.5" />
                          </span>
                          <div className="grid gap-0.5">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span className="font-mono">{t.time}</span>
                              <span className="font-medium text-foreground">{t.author}</span>
                            </div>
                            <p className="text-sm">{t.text}</p>
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                </ScrollArea>
                <div className="grid gap-2 border-t p-4">
                  <Textarea
                    placeholder="Post an update for responders and stakeholders…"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-20"
                  />
                  <div className="flex justify-end">
                    <Button size="sm" disabled={!note.trim()} onClick={() => postUpdate(selected)}>
                      Post update
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </>
  )
}
