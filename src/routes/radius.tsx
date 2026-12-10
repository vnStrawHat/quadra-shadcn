// Every radius token, what uses it, a slider each; then each component's own radius,
// a step of that scale or its own px; and the parts of ui/* drawn with them. Changes
// apply to the whole site at once (src/docs/radius.ts) and are printed as CSS.
import { createContext, useContext, useEffect, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Bold, Copy, Italic, Mail, RotateCcw, Search, Settings, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "sonner"

import { SiteHeader } from "@/docs/site-header"
import { load, loadParts, partCss, readStylesheet, save, saveParts, tokens, useEdited } from "@/docs/radius"
import type { Ladder, PartValue, Parts, Token } from "@/docs/radius"
import { allParts, parts as partGroups } from "@/docs/radius-components"
import type { Part } from "@/docs/radius-components"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { CodeBlock } from "@/components/ui/code-block"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const Route = createFileRoute("/radius")({
  head: () => ({ meta: [{ title: "Radius · Quadra shadcn" }] }),
  component: RadiusPage,
})

// What a step draws: the parts listed on it by default, then the rounded corners
// that examples and blocks draw themselves with it.
const own: Partial<Record<Token, string>> = {
  xl: "146 places in examples and blocks",
  "2xl": "80 places in examples and blocks",
  "3xl": "6 places in examples and blocks",
}
const uses = (t: Token) =>
  [allParts.filter((p) => p.step === t).map((p) => p.name.toLowerCase()).join(", "), own[t]].filter(Boolean).join("; ")

const px = (v: number) => `${v}px`

// The parts the left side points at, outlined on the right; scroll brings the first into view.
const Focus = createContext<{ active: Array<string>; point: (parts: Array<string>, scroll?: boolean) => void }>({
  active: [],
  point: () => {},
})

// The parts drawn with a step of the scale right now, overrides included.
const onStep = (t: Token) => allParts.filter((p) => (loadParts()?.[p.variable] ?? p.step) === t).map((p) => p.variable)

function RadiusPage() {
  const [stylesheet, setStylesheet] = useState<Ladder | null>(null)
  const [ladder, setLadder] = useState<Ladder | null>(null)
  const edited = useEdited()
  const [active, setActive] = useState<Array<string>>([])
  const point = (ps: Array<string>, scroll?: boolean) => {
    setActive(ps)
    if (scroll && ps[0]) document.querySelector(`[data-sample~="${ps[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  useEffect(() => {
    const s = readStylesheet()
    setStylesheet(s)
    setLadder(load() ?? s)
  }, [])

  const change = (next: Ladder) => {
    setLadder(next)
    save(next)
  }
  const reset = () => {
    save(null)
    setLadder(stylesheet)
  }

  const css = ladder && `@theme static {\n${tokens.map((t) => `  --radius-${t}: ${px(ladder[t])};`).join("\n")}\n}`
  const scaleEdited = edited && ladder !== null && load() !== null

  return (
    <>
      <SiteHeader />
      <Focus.Provider value={{ active, point }}>
        <main className="isolate container mx-auto grid gap-10 px-4 py-10 sm:px-10 lg:grid-cols-[380px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ScrollArea className="lg:h-[calc(100svh-8rem)]">
              <div className="flex flex-col gap-6 lg:pr-4">
                <div className="flex flex-col gap-1">
                  <h1 className="text-2xl font-semibold">Radius</h1>
                  <p className="text-sm text-muted-foreground">
                    Changes show on the whole site in this browser until you reset them; to keep them, send the CSS below.
                  </p>
                </div>

                <Tabs defaultValue="scale">
                  <TabsList>
                    <TabsTrigger value="scale">Scale</TabsTrigger>
                    <TabsTrigger value="components">Components</TabsTrigger>
                  </TabsList>
                  <TabsContent value="scale" className="flex flex-col gap-6 pt-4">
                    {ladder && (
                      <div className="flex flex-col gap-5">
                        {tokens.map((t) => (
                          <TokenRow
                            key={t}
                            onPoint={(scroll) => point(onStep(t), scroll)}
                            name={`rounded-${t}`}
                            variable={`--radius-${t}`}
                            note={uses(t)}
                            value={ladder[t]}
                            max={t === "4xl" ? 32 : 24}
                            onChange={(v) => change({ ...ladder, [t]: v })}
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" disabled={!scaleEdited} onClick={reset}>
                        <RotateCcw /> Reset to globals.css
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => css && navigator.clipboard.writeText(css).then(() => toast("Copied the radius lines"))}
                      >
                        <Copy /> Copy CSS
                      </Button>
                    </div>
                    {css && <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs">{css}</pre>}
                  </TabsContent>
                  <TabsContent value="components" className="pt-4">
                    {ladder && <PartsEditor ladder={ladder} />}
                  </TabsContent>
                </Tabs>
              </div>
            </ScrollArea>
          </aside>

          <Specimen />
        </main>
      </Focus.Provider>
    </>
  )
}

const custom = "custom"

function PartsEditor({ ladder }: { ladder: Ladder }) {
  const [parts, setParts] = useState<Parts>(() => loadParts() ?? {})

  const change = (p: Part, v: PartValue) => {
    const next = { ...parts }
    if (v === p.step) delete next[p.variable]
    else next[p.variable] = v
    setParts(next)
    saveParts(next)
  }
  const reset = () => {
    setParts({})
    saveParts(null)
  }

  const changed = allParts.filter((p) => p.variable in parts)
  const css = changed.length
    ? `:root {\n${changed.map((p) => `  --${p.variable}-radius: ${partCss(parts[p.variable])};`).join("\n")}\n}`
    : "/* Every component on its default step */"

  return (
    <div className="flex flex-col gap-6">
      <p className="text-xs text-muted-foreground">
        Each component points at a step of the scale; pick another step, none, full or a px value of its own.
      </p>
      {partGroups.map((g) => (
        <div key={g.group} className="flex flex-col gap-4">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{g.group}</span>
          {g.items.map((p) => (
            <PartRow key={p.variable} part={p} ladder={ladder} value={parts[p.variable] ?? p.step} onChange={(v) => change(p, v)} />
          ))}
        </div>
      ))}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={!changed.length} onClick={reset}>
          <RotateCcw /> Reset components
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(css).then(() => toast("Copied the component radii"))}>
          <Copy /> Copy CSS
        </Button>
      </div>
      <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs">{css}</pre>
    </div>
  )
}

function PartRow({ part, ladder, value, onChange }: { part: Part; ladder: Ladder; value: PartValue; onChange: (v: PartValue) => void }) {
  const { active, point } = useContext(Focus)
  const items = [
    ...tokens.map((t) => ({ value: t, label: `${t} · ${ladder[t]}px${t === part.step ? " · default" : ""}` })),
    { value: "none", label: `none · 0px${part.step === "none" ? " · default" : ""}` },
    { value: "full", label: "full" },
    { value: custom, label: "custom px" },
  ]
  const selected = typeof value === "number" ? custom : value

  return (
    <div
      className={cn("-mx-2 flex flex-col gap-2 rounded-[6px] px-2 py-1.5", active.includes(part.variable) && "bg-muted/60")}
      onPointerEnter={() => point([part.variable])}
      onFocusCapture={() => point([part.variable], true)}
      onClickCapture={() => point([part.variable], true)}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-medium">{part.name}</span>
          <span className="font-mono text-xs text-muted-foreground">--{part.variable}-radius</span>
        </span>
        <Select
          items={items}
          value={selected}
          onValueChange={(v) => onChange(v === custom ? (typeof value === "number" ? value : part.step === "none" ? 0 : ladder[part.step]) : (v as PartValue))}
        >
          <SelectTrigger size="sm" className="w-44 shrink-0" aria-label={`${part.name} radius`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {items.map((i) => (
              <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {typeof value === "number" && (
        <div className="flex items-center gap-3">
          <Slider value={[value]} max={32} step={1} onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)} aria-label={`${part.name} px`} />
          <span className="w-10 text-right font-mono text-xs tabular-nums">{px(value)}</span>
        </div>
      )}
      <span className="text-xs text-muted-foreground">{part.uses}</span>
    </div>
  )
}

function TokenRow({
  onPoint,
  name,
  variable,
  note,
  value,
  max = 24,
  onChange,
}: {
  onPoint: (scroll?: boolean) => void
  name: string
  variable: string
  note: string
  value: number
  max?: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex flex-col gap-2" onPointerEnter={() => onPoint()} onFocusCapture={() => onPoint(true)} onClickCapture={() => onPoint(true)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex flex-col">
          <span className="font-mono text-sm">{name}</span>
          <span className="font-mono text-xs text-muted-foreground">{variable}</span>
        </span>
        <span className="font-mono text-sm tabular-nums">{px(value)}</span>
      </div>
      <Slider
        value={[value]}
        max={max}
        step={1}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        aria-label={name}
      />
      <span className="text-xs text-muted-foreground">{note}</span>
    </div>
  )
}

const sampleCode = `import { Button } from "@/components/ui/button"

export const Save = () => <Button>Save</Button>`

// One labelled frame per part, outlined while its row on the left is pointed at.
function Sample({ parts, label, wide, children }: { parts: Array<string>; label?: string; wide?: boolean; children: React.ReactNode }) {
  const { active } = useContext(Focus)
  const on = parts.some((p) => active.includes(p))
  return (
    <section
      data-sample={parts.join(" ")}
      className={cn(
        "flex scroll-mt-28 flex-col gap-3 rounded-[6px] border border-dashed p-4 transition-shadow",
        wide && "md:col-span-2",
        on && "border-solid border-primary ring-2 ring-primary/40"
      )}
    >
      <span className="flex flex-wrap gap-x-3 font-mono text-xs text-muted-foreground">
        {label}
        {parts.map((v) => (
          <span key={v} className={cn(active.includes(v) && "text-(--primary-ink,var(--primary))")}>
            {allParts.find((p) => p.variable === v)?.name ?? v} · --{v}-radius
          </span>
        ))}
      </span>
      <div className="flex flex-wrap items-start gap-2">{children}</div>
    </section>
  )
}

// A block's preview page, shrunk: the sidebar parts only show on a whole page.
const Frame = ({ block }: { block: string }) => (
  <div className="relative h-72 w-full overflow-hidden rounded-[6px] border">
    <iframe
      src={`/preview/${block}`}
      title={block}
      loading="lazy"
      className="absolute top-0 left-0 h-[200%] w-[200%] origin-top-left scale-50"
    />
  </div>
)

function Specimen() {
  return (
    <div className="grid min-w-0 content-start gap-4 text-sm md:grid-cols-2">
      <Sample parts={["button"]} wide>
        <Button size="lg">Large</Button>
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button size="icon" variant="outline" aria-label="Settings"><Settings /></Button>
        <ButtonGroup>
          <Button variant="outline">Left</Button>
          <Button variant="outline">Middle</Button>
          <Button variant="outline">Right</Button>
        </ButtonGroup>
      </Sample>
      <Sample parts={["control-sm"]} wide>
        <Button size="sm">Small</Button>
        <Button size="sm" variant="outline">Small</Button>
        <Button size="xs" variant="outline">Extra small</Button>
        <Button size="icon-sm" variant="outline" aria-label="Settings"><Settings /></Button>
        <Select defaultValue="a" items={[{ value: "a", label: "Small select" }]}>
          <SelectTrigger size="sm" className="w-36"><SelectValue /></SelectTrigger>
        </Select>
        <ToggleGroup variant="outline" size="sm" defaultValue={["d"]}>
          <ToggleGroupItem value="d">Day</ToggleGroupItem>
          <ToggleGroupItem value="w">Week</ToggleGroupItem>
        </ToggleGroup>
        <InputGroup className="w-48">
          <InputGroupInput placeholder="Group button" />
          <InputGroupAddon align="inline-end"><InputGroupButton size="xs">Go</InputGroupButton></InputGroupAddon>
        </InputGroup>
      </Sample>
      <Sample parts={["input"]}>
        <Input className="w-48" placeholder="Input" />
      </Sample>
      <Sample parts={["textarea"]}>
        <Textarea className="h-16 w-56" placeholder="Textarea" />
      </Sample>
      <Sample parts={["select"]}>
        <Select defaultValue="a" items={[{ value: "a", label: "Select" }]}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
        </Select>
        <NativeSelect className="w-36" aria-label="Native select">
          <NativeSelectOption>Native select</NativeSelectOption>
        </NativeSelect>
      </Sample>
      <Sample parts={["input-group"]}>
        <InputGroup className="w-56">
          <InputGroupAddon><Search /></InputGroupAddon>
          <InputGroupInput placeholder="Input group" />
          <InputGroupAddon align="inline-end"><Kbd>⌘K</Kbd></InputGroupAddon>
        </InputGroup>
      </Sample>
      <Sample parts={["input-otp"]}>
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </Sample>
      <Sample parts={["toggle"]}>
        <Toggle variant="outline" aria-label="Bold"><Bold /></Toggle>
        <ToggleGroup variant="outline" defaultValue={["b"]}>
          <ToggleGroupItem value="b" aria-label="Bold"><Bold /></ToggleGroupItem>
          <ToggleGroupItem value="i" aria-label="Italic"><Italic /></ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup variant="outline" spacing={0} defaultValue={["w"]}>
          <ToggleGroupItem value="d">Day</ToggleGroupItem>
          <ToggleGroupItem value="w">Week</ToggleGroupItem>
        </ToggleGroup>
      </Sample>
      <Sample parts={["tabs", "tabs-trigger"]}>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Account</TabsTrigger>
            <TabsTrigger value="b">Password</TabsTrigger>
          </TabsList>
        </Tabs>
      </Sample>
      <Sample parts={["badge"]}>
        <Badge>Badge</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </Sample>
      <Sample parts={["choice-card"]}>
        <FieldLabel htmlFor="radius-choice" className="w-full">
          <Field orientation="horizontal">
            <Checkbox id="radius-choice" defaultChecked />
            <FieldContent>
              <FieldTitle>Choice card</FieldTitle>
              <FieldDescription>A label wrapping its field.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </Sample>
      <Sample parts={["kbd"]}>
        <Kbd>Esc</Kbd>
        <Kbd>⌘K</Kbd>
      </Sample>
      <Sample parts={["skeleton"]}>
        <Skeleton className="h-8 w-40" />
      </Sample>
      <Sample parts={["alert"]} wide>
        <Alert>
          <Mail />
          <AlertTitle>Alert</AlertTitle>
          <AlertDescription>An alert with a title and a line of text.</AlertDescription>
        </Alert>
      </Sample>
      <Sample parts={["accordion"]}>
        <Accordion defaultValue={["a"]} className="w-full">
          <AccordionItem value="a">
            <AccordionTrigger>Accordion (outline shows on keyboard focus)</AccordionTrigger>
            <AccordionContent>Its trigger takes --accordion-radius.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Sample>
      <Sample parts={["empty"]}>
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>Empty</EmptyTitle>
            <EmptyDescription>Nothing here yet.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Sample>
      <Sample parts={["card"]}>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Card</CardTitle>
            <CardDescription>Header, content and footer.</CardDescription>
          </CardHeader>
          <CardContent><Skeleton className="h-10" /></CardContent>
          <CardFooter><Button size="sm">Action</Button></CardFooter>
        </Card>
      </Sample>
      <Sample parts={["item"]}>
        <Item variant="outline" className="w-full">
          <ItemMedia variant="icon"><User /></ItemMedia>
          <ItemContent>
            <ItemTitle>Item</ItemTitle>
            <ItemDescription>Outline item</ItemDescription>
          </ItemContent>
        </Item>
      </Sample>
      <Sample parts={["table"]} wide>
        <TableFrame className="w-full">
          <div className="flex items-center gap-2 border-b bg-muted/30 px-4 py-2">
            <Input className="h-7 max-w-40" placeholder="Filter" aria-label="Filter" />
            <Button size="sm" variant="outline" className="ml-auto">Columns</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Seen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Ava Chen</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell className="text-right">Just now</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Leo Park</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell className="text-right">17 min ago</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableFrame>
      </Sample>
      <Sample parts={["code-block"]} wide>
        <CodeBlock className="w-full" filename="button.tsx" code={sampleCode} />
      </Sample>
      <Sample parts={["command", "command-item"]}>
        <Command className="h-40 border">
          <CommandInput placeholder="Command" />
          <CommandList>
            <CommandGroup>
              <CommandItem>Profile</CommandItem>
              <CommandItem>Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </Sample>
      <Sample parts={["calendar-day"]}>
        <Calendar mode="single" selected={new Date(2026, 11, 5)} defaultMonth={new Date(2026, 11, 1)} className="rounded-lg border" />
      </Sample>
      <Sample parts={["menu", "menu-item"]}>
        <div className="h-48">
          <DropdownMenu open modal={false}>
            <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>Menu</DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              <DropdownMenuItem data-highlighted="">Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Sample>
      <Sample parts={["popover", "tooltip"]}>
        <div className="flex h-48 w-full items-start justify-between">
          <Popover open>
            <PopoverTrigger render={<Button variant="outline" size="sm" />}>Popover</PopoverTrigger>
            <PopoverContent align="start" className="w-44">A popover panel.</PopoverContent>
          </Popover>
          <Tooltip open>
            <TooltipTrigger render={<Button variant="outline" size="sm" />}>Tooltip</TooltipTrigger>
            <TooltipContent side="bottom">Tooltip <Kbd>T</Kbd></TooltipContent>
          </Tooltip>
        </div>
      </Sample>
      <Sample parts={["dialog", "drawer"]}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" size="sm" />}>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog</DialogTitle>
              <DialogDescription>Its corners and its footer's.</DialogDescription>
            </DialogHeader>
            <Input placeholder="Name" />
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" size="sm" />}>Open drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>The open edge.</DrawerDescription>
            </DrawerHeader>
            <div className="h-24" />
          </DrawerContent>
        </Drawer>
        <span className="w-full text-xs text-muted-foreground">They cover the page, so they open on a click.</span>
      </Sample>
      <Sample parts={["toast"]}>
        {/* The frame ui/toast draws, and a real sonner toast */}
        <div className="flex w-full items-start gap-3 rounded-(--toast-radius,var(--radius-lg)) border bg-popover p-4 text-popover-foreground shadow-lg">
          <Mail className="mt-0.5 size-4" />
          <div className="flex flex-col gap-1">
            <span className="font-medium">Toast</span>
            <span className="text-muted-foreground">The frame ui/toast draws.</span>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => toast("A toast", { description: "Sonner's toasts use the same radius." })}>
          Show a sonner toast
        </Button>
      </Sample>
      <Sample parts={["sidebar"]} wide>
        {/* The panel ui/sidebar draws in its floating variant */}
        <div className="flex h-40 w-56 flex-col gap-1 rounded-(--sidebar-radius,var(--radius-lg)) bg-sidebar p-2 text-sidebar-foreground shadow-sm ring-1 ring-sidebar-border">
          {["Inbox", "Projects", "Settings"].map((item, i) => (
            <span
              key={item}
              className={cn("rounded-(--sidebar-item-radius,var(--radius-md)) p-2", i === 0 && "bg-sidebar-accent text-sidebar-accent-foreground")}
            >
              {item}
            </span>
          ))}
        </div>
      </Sample>
      <Sample parts={["sidebar-inset"]} wide>
        <Frame block="sidebar-inset" />
      </Sample>
      <Sample parts={["sidebar-item"]} wide>
        <Frame block="sidebar-sections" />
      </Sample>
      <Sample parts={[]} label="Not configurable" wide>
        <Checkbox defaultChecked aria-label="Checked" />
        <Checkbox aria-label="Unchecked" />
        <RadioGroup defaultValue="a" className="flex">
          <RadioGroupItem value="a" aria-label="A" />
          <RadioGroupItem value="b" aria-label="B" />
        </RadioGroup>
        <Avatar><AvatarFallback>AC</AvatarFallback></Avatar>
        <Switch defaultChecked aria-label="Switch" />
        <Progress value={60} className="w-32" />
        <span className="w-full text-xs text-muted-foreground">Fixed or round: checkbox, radio, avatar, switch, progress, slider.</span>
      </Sample>
    </div>
  )
}
