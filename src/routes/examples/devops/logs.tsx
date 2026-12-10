import { useEffect, useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Copy, Filter, Pause, Play, Search, WrapText } from "lucide-react"
import { toast } from "sonner"

import type { LogLevel, LogLine } from "@/examples/devops/data"
import { initialLogs, logLevelClass, makeLog, services, sonnerId } from "@/examples/devops/data"
import { panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { CodeBlock } from "@/components/ui/code-block"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const Route = createFileRoute("/examples/devops/logs")({
  component: LogsPage,
})

const levels: Array<LogLevel> = ["debug", "info", "warn", "error"]
const serviceItems = [{ value: "all", label: "All services" }, ...services.map((s) => ({ value: s.id, label: s.name }))]

function LogsPage() {
  const [lines, setLines] = useState<Array<LogLine>>(initialLogs)
  const [live, setLive] = useState(false)
  const [wrap, setWrap] = useState(false)
  const [showTrace, setShowTrace] = useState(true)
  const [showTime, setShowTime] = useState(true)
  const [range, setRange] = useState("1h")
  const [active, setActive] = useState<Array<string>>(["info", "warn", "error"])
  const [service, setService] = useState("all")
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState<number | null>(5)

  useEffect(() => {
    if (!live) return
    const timer = setInterval(() => {
      setLines((prev) => [...prev.slice(-499), makeLog(prev[prev.length - 1].id + 1)])
    }, 800)
    return () => clearInterval(timer)
  }, [live])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lines
      .filter(
        (l) =>
          active.includes(l.level) &&
          (service === "all" || l.service === service) &&
          (!q || l.message.toLowerCase().includes(q) || l.traceId.includes(q)),
      )
      .reverse()
  }, [lines, active, service, query])

  const selected = lines.find((l) => l.id === selectedId)
  const counts = levels.map((lv) => lines.filter((l) => l.level === lv).length)

  const copyLine = (l: LogLine) => {
    void navigator.clipboard.writeText(`${l.time} ${l.level.toUpperCase()} ${l.service} ${l.message}`)
    toast("Log line copied", { toasterId: sonnerId })
  }

  return (
    <>
      <div className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-medium">Logs</h1>
          <p className="text-sm text-muted-foreground">
            {visible.length} of {lines.length} lines · last {range}
          </p>
        </div>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Query</MenubarTrigger>
            <MenubarContent className="w-52">
              <MenubarItem onClick={() => toast.success("Query saved as “billing errors”", { toasterId: sonnerId })}>
                Save query <MenubarShortcut>Ctrl S</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={() => toast("Share link copied", { toasterId: sonnerId })}>Copy share link</MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                onClick={() => {
                  setQuery("")
                  setService("all")
                  setActive(["info", "warn", "error"])
                }}
              >
                Reset filters
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent className="w-44">
              <MenubarCheckboxItem checked={showTime} onCheckedChange={setShowTime}>
                Timestamps
              </MenubarCheckboxItem>
              <MenubarCheckboxItem checked={showTrace} onCheckedChange={setShowTrace}>
                Trace IDs
              </MenubarCheckboxItem>
              <MenubarCheckboxItem checked={wrap} onCheckedChange={setWrap}>
                Wrap lines
              </MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Time</MenubarTrigger>
            <MenubarContent className="w-48">
              <MenubarGroup>
                <MenubarLabel>Range</MenubarLabel>
                <MenubarRadioGroup value={range} onValueChange={(v) => setRange(v as string)}>
                  <MenubarRadioItem value="15m">Last 15 minutes</MenubarRadioItem>
                  <MenubarRadioItem value="1h">Last hour</MenubarRadioItem>
                  <MenubarRadioItem value="24h">Last 24 hours</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      {/* One card: the 40px filter bar, then the viewer filling the rest of the page */}
      <Card className={panel}>
        <div className="flex min-h-10 flex-wrap items-center gap-2 border-b bg-muted/30 px-4 py-1">
          <InputGroup className="h-7 w-full sm:w-72">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput placeholder="Message or trace id…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </InputGroup>
          <Select items={serviceItems} value={service} onValueChange={(v) => setService(v ?? "all")}>
            <SelectTrigger size="sm" className="w-44">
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
          <ToggleGroup multiple variant="outline" size="sm" spacing={0} value={active} onValueChange={setActive} aria-label="Levels">
            {levels.map((lv, i) => (
              <ToggleGroupItem key={lv} value={lv} className="gap-1.5 capitalize">
                <span className={cn("size-1.5 rounded-full bg-current", logLevelClass[lv])} />
                {lv}
                <span className="text-xs text-muted-foreground tabular-nums">{counts[i]}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="ml-auto flex gap-1">
            <Toggle variant="outline" size="sm" pressed={wrap} onPressedChange={setWrap} aria-label="Wrap lines">
              <WrapText />
            </Toggle>
            <Toggle variant="outline" size="sm" pressed={live} onPressedChange={setLive} aria-label="Live tail">
              {live ? <Pause /> : <Play />}
              Live tail
              {live && <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />}
            </Toggle>
          </div>
        </div>

        {/* Absolute, so the panels get a definite height from the flex-1 box */}
        <div className="relative min-h-96 flex-1">
          <ResizablePanelGroup orientation="horizontal" className="absolute inset-0">
            <ResizablePanel defaultSize="62%" minSize="30%">
              <ScrollArea className="h-full">
                <div className="font-mono text-xs">
                  {visible.length === 0 && <p className="p-6 text-center text-muted-foreground">No lines match these filters.</p>}
                  {visible.map((l) => (
                    <ContextMenu key={l.id}>
                      <ContextMenuTrigger
                        render={
                          <button
                            type="button"
                            onClick={() => setSelectedId(l.id)}
                            className={cn(
                              "flex w-full gap-3 border-b border-border/50 px-4 py-1 text-left hover:bg-muted/50",
                              l.id === selectedId && "bg-muted",
                              !wrap && "whitespace-nowrap",
                            )}
                          />
                        }
                      >
                        {showTime && <span className="shrink-0 text-muted-foreground">{l.time}</span>}
                        <span className={cn("w-10 shrink-0 font-semibold uppercase", logLevelClass[l.level])}>{l.level}</span>
                        <span className="w-28 shrink-0 truncate text-muted-foreground">{l.service}</span>
                        <span className={cn("min-w-0 flex-1", !wrap && "truncate")}>{l.message}</span>
                        {showTrace && <span className="hidden shrink-0 text-muted-foreground/70 xl:inline">{l.traceId}</span>}
                      </ContextMenuTrigger>
                      <ContextMenuContent className="w-52">
                        <ContextMenuItem onClick={() => copyLine(l)}>
                          <Copy />
                          Copy line
                        </ContextMenuItem>
                        <ContextMenuItem onClick={() => setService(l.service)}>
                          <Filter />
                          Only {l.service}
                        </ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem onClick={() => setQuery(l.traceId)}>
                          <Search />
                          Follow trace {l.traceId.slice(0, 6)}
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  ))}
                </div>
              </ScrollArea>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="38%" minSize="20%">
              <ScrollArea className="h-full">
                {selected ? (
                  <div className="grid gap-3 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className={cn("uppercase", logLevelClass[selected.level])}>
                        {selected.level}
                      </Badge>
                      <span className="font-medium">{selected.service}</span>
                      <span className="font-mono text-xs text-muted-foreground">{selected.time}</span>
                    </div>
                    <p className="text-sm">{selected.message}</p>
                    <CodeBlock
                      code={JSON.stringify(
                        { timestamp: `2026-12-04T${selected.time}Z`, level: selected.level, service: selected.service, msg: selected.message, trace_id: selected.traceId, ...selected.attrs },
                        null,
                        2,
                      )}
                      language="json"
                      filename="event.json"
                      bodyClassName="bg-muted/30"
                    />
                  </div>
                ) : (
                  <p className="p-6 text-center text-sm text-muted-foreground">Select a line to inspect it.</p>
                )}
              </ScrollArea>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Card>
    </>
  )
}
