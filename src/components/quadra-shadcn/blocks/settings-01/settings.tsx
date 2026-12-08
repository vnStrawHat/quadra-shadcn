// A settings page in the default layout (dashboard-01), and the one page of it that does
// not run edge to edge. The title runs the width of the page and holds the one Save; under
// it one group of settings to a page, so a workspace with many settings never becomes one
// long scroll. The groups are listed as tabs across the top (settings-01) or down the left
// (settings-02, `layout="sidebar"`). The group sits in a centred column: its title, then
// its cards, each setting a ruled row with its control at the right. The column is as wide as a row reads
// well (864px); on a page wide enough for two such rows the card rules its settings into
// two columns, so the margins never outgrow the content. A search lists what matches from
// every group. The sample data is fixed.
import { useState } from "react"
import type { ReactNode } from "react"
import { KeyRound, Plus, Search, SearchX, UserPlus } from "lucide-react"

import { PageTitle, StatusBadge, figure, head } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// ---- The settings ------------------------------------------------------------

const workspace = "relay"

type Value = string | boolean
type Option = { value: string; label: string }
type Setting = { id: string; label: string; description: string; mono?: boolean } & (
  | { kind: "text"; value: string }
  | { kind: "select"; value: string; options: Array<Option> }
  | { kind: "switch"; value: boolean }
)
type Section = { id: string; title: string; note: string; settings: Array<Setting> }

const sections: Array<Section> = [
  {
    id: "workspace",
    title: "Workspace",
    note: "Its name, address and where it runs",
    settings: [
      { id: "name", kind: "text", label: "Name", value: "Relay", description: "Shown in the sidebar and in every email" },
      {
        id: "url",
        kind: "text",
        label: "URL",
        value: `${workspace}.quadra-shadcn.app`,
        mono: true,
        description: "Old links keep working for 30 days after a change",
      },
      {
        id: "region",
        kind: "select",
        label: "Primary region",
        value: "eu-west-1",
        description: "New services start here",
        options: [
          { value: "eu-west-1", label: "eu-west-1 (Ireland)" },
          { value: "eu-central-1", label: "eu-central-1 (Frankfurt)" },
          { value: "us-east-1", label: "us-east-1 (N. Virginia)" },
        ],
      },
      {
        id: "timezone",
        kind: "select",
        label: "Time zone",
        value: "utc",
        description: "For schedules, freezes and reports",
        options: [
          { value: "utc", label: "UTC" },
          { value: "europe-dublin", label: "Europe/Dublin" },
          { value: "america-new-york", label: "America/New_York" },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    note: "How members sign in",
    settings: [
      {
        id: "two-factor",
        kind: "switch",
        label: "Require two-factor authentication",
        value: true,
        description: "Members without a second factor enrol at their next sign-in",
      },
      {
        id: "sso",
        kind: "switch",
        label: "Single sign-on only",
        value: false,
        description: "Turn off passwords once every member signs in through your identity provider",
      },
      {
        id: "session",
        kind: "select",
        label: "Session length",
        value: "12h",
        description: "How long a sign-in lasts without activity",
        options: [
          { value: "1h", label: "1 hour" },
          { value: "12h", label: "12 hours" },
          { value: "7d", label: "7 days" },
        ],
      },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    note: "Email to priya@quadra-shadcn.com",
    settings: [
      { id: "incidents", kind: "switch", label: "Incidents", value: true, description: "When an incident opens, changes severity or resolves" },
      { id: "deployments", kind: "switch", label: "Failed deployments", value: true, description: "When a rollout fails or is rolled back" },
      { id: "budgets", kind: "switch", label: "Error budgets", value: false, description: "When a service has spent 75% of its budget" },
      { id: "membership", kind: "switch", label: "Membership", value: false, description: "When someone joins, leaves or changes role" },
      {
        id: "summary",
        kind: "select",
        label: "Summary",
        value: "weekly",
        description: "Deployments, incidents and budgets of the period, in one email",
        options: [
          { value: "off", label: "Off" },
          { value: "daily", label: "Daily, 09:00" },
          { value: "weekly", label: "Weekly, Monday 09:00" },
        ],
      },
    ],
  },
]

const settings = sections.flatMap((s) => s.settings)
const initial: Record<string, Value> = Object.fromEntries(settings.map((s) => [s.id, s.value]))

const members = [
  { name: "Priya Nair", email: "priya@quadra-shadcn.com", role: "Owner", status: "Active", seen: "now" },
  { name: "Tomas Lindqvist", email: "tomas@quadra-shadcn.com", role: "Admin", status: "Active", seen: "12m" },
  { name: "Mira Okafor", email: "mira@quadra-shadcn.com", role: "Member", status: "Active", seen: "3h" },
  { name: "Dan Whitlock", email: "dan@quadra-shadcn.com", role: "Member", status: "Active", seen: "2d" },
  { name: "Aiko Tanaka", email: "aiko@quadra-shadcn.com", role: "Viewer", status: "Invited", seen: "—" },
] as const
const activeMembers = members.filter((m) => m.status === "Active").length

type ApiKey = { name: string; token: string; scope: string; used: string }
const initialKeys: Array<ApiKey> = [
  { name: "CI pipeline", token: "rk_live_…4f2a", scope: "deploy:write", used: "4m" },
  { name: "Grafana", token: "rk_live_…91bc", scope: "metrics:read", used: "1h" },
]

// The groups, in the order of the tabs. Deleting the workspace sits under Workspace.
const groups = [...sections.map((s) => ({ id: s.id, title: s.title })), { id: "members", title: "Members" }, { id: "keys", title: "API keys" }]

const deleteNote = "Its services, deployment history and API keys are removed for good after 30 days"

// ---- Small pieces ------------------------------------------------------------

// The centred column, measured against the page under the title (the @container). A row
// reads well up to 864px: its label and description in 512px, 32px, its control in 288px.
// So the cards are 864px wide with at least 16px of page at each side, and from the page
// width where two rows fit side by side they take most of the page, up to two rows
// (1728px). The list at the left adds its 192px and a 32px gap to each figure.
const column = {
  tabs: "mx-auto w-[min(100%_-_2rem,54rem)] @[96rem]:w-[min(88cqw,108rem)]",
  sidebar: "mx-auto w-[min(100%_-_2rem,68rem)] @[104rem]:w-[min(92cqw,122rem)]",
}
// A group is a card whose rows and table run to its edges. It is a container, so its rows
// follow the card's own width, whatever the sidebar beside the page takes.
const group = "@container gap-0 py-0"
// The rows of a card: one column, two from a card of 1280px. Each row is ruled below and
// at its right, and the grid is pulled 1px past the card so its outer rules are cut off.
const rows = "-mr-px -mb-px grid @7xl:grid-cols-2"
// A row: what it is at the left, its control in a 288px column at the right; in a card
// under 576px the control goes below.
const row = "flex flex-col gap-x-8 gap-y-2 border-r border-b px-4 py-3 @xl:flex-row @xl:items-center"
const control = "flex w-full shrink-0 @xl:w-72 @xl:justify-end"
// A group on the page: its title, then its cards.
const part = "flex flex-col gap-4"

// The title of the open group, over its cards: what it is, one line about it, and its one
// action at the right. It takes the place of the head on the group's own card.
function GroupTitle({ title, note, action }: { title: string; note: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <h2 className="text-base font-medium">{title}</h2>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
      {action}
    </div>
  )
}

// The 32px head of a second card in a group: its title, and a muted note after it.
function Head({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return (
    <CardHeader className={head}>
      <CardTitle>
        {title} {note && <span className="font-normal text-muted-foreground">{note}</span>}
      </CardTitle>
      {action && <CardAction className="row-span-1 self-center">{action}</CardAction>}
    </CardHeader>
  )
}

// One control per kind of setting.
function Control({ setting, value, onChange }: { setting: Setting; value: Value; onChange: (value: Value) => void }) {
  const id = `settings-${setting.id}`
  if (setting.kind === "switch") return <Switch id={id} checked={value === true} onCheckedChange={onChange} />
  if (setting.kind === "text")
    return <Input id={id} value={String(value)} onChange={(e) => onChange(e.target.value)} className={cn(setting.mono && "font-mono")} />
  return (
    <Select items={setting.options} value={String(value)} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {setting.options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function SettingRow({ setting, value, onChange }: { setting: Setting; value: Value; onChange: (value: Value) => void }) {
  return (
    <div className={row}>
      <div className="min-w-0 flex-1">
        <label htmlFor={`settings-${setting.id}`} className="text-sm font-medium">
          {setting.label}
        </label>
        <p className="text-sm text-muted-foreground">{setting.description}</p>
      </div>
      <div className={control}>
        <Control setting={setting} value={value} onChange={onChange} />
      </div>
    </div>
  )
}

// What cannot be undone asks for the workspace's name first.
function DeleteWorkspace() {
  const [confirm, setConfirm] = useState("")

  return (
    <div className={row}>
      <div className="min-w-0 flex-1">
        <label htmlFor="settings-confirm" className="text-sm font-medium">
          Type <span className="font-mono">{workspace}</span> to confirm
        </label>
        <p className="text-sm text-muted-foreground">{deleteNote}</p>
      </div>
      <div className={cn(control, "gap-2")}>
        <Input
          id="settings-confirm"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="off"
          className="min-w-0 flex-1 font-mono"
        />
        <Button variant="destructive" disabled={confirm !== workspace}>
          Delete workspace
        </Button>
      </div>
    </div>
  )
}

// ---- The page ----------------------------------------------------------------

// `layout` is where the groups are listed: "tabs" across the top, "sidebar" down the left.
const Settings = ({ layout = "tabs" }: { layout?: "tabs" | "sidebar" }) => {
  const [saved, setSaved] = useState(initial)
  const [values, setValues] = useState(initial)
  const [keys, setKeys] = useState(initialKeys)
  const [active, setActive] = useState(groups[0].id)
  const [query, setQuery] = useState("")

  // Save is live only while a value differs from what was last saved, in any group.
  const dirty = settings.some((s) => values[s.id] !== saved[s.id])
  const createKey = () => setKeys([...keys, { name: `Key ${keys.length + 1}`, token: "rk_live_…c07e", scope: "deploy:read", used: "never" }])

  // The search matches a setting by its label, its description or its section's title;
  // a table's section by its title, a few other words for it, and what its rows hold.
  // While it holds a query no group is open: every match is listed, from every group.
  const q = query.trim().toLowerCase()
  const has = (...texts: Array<string>) => texts.some((text) => text.toLowerCase().includes(q))
  const show = (id: string, match: () => boolean) => (q ? match() : id === active)
  const showDelete = show("workspace", () => has("Delete workspace", "remove danger"))
  const found = sections
    .map((s) => ({ ...s, settings: !q || has(s.title) ? s.settings : s.settings.filter((x) => has(x.label, x.description)) }))
    .filter((s) => show(s.id, () => s.settings.length > 0 || (s.id === "workspace" && showDelete)))
  const count = found.reduce((sum, s) => sum + s.settings.length, 0)
  const showMembers = show("members", () => has("Members", "people users team roles invite", ...members.flatMap((m) => [m.name, m.email, m.role])))
  const showKeys = show("keys", () => has("API keys", "tokens access", ...keys.flatMap((k) => [k.name, k.scope])))
  const nothing = found.length === 0 && !showMembers && !showKeys

  const search = (
    <InputGroup className={cn("h-7", layout === "tabs" && "@3xl:w-56")}>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        placeholder="Search settings"
        aria-label="Search settings"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setQuery("")}
      />
    </InputGroup>
  )

  // Opening a group leaves the search; while searching, no group is the open one.
  const open = (id: string) => {
    setActive(id)
    setQuery("")
  }
  const surface = "flex-1 border-t bg-(--panel,var(--sidebar))"

  const content = (
    <div className="flex min-w-0 flex-1 flex-col gap-8">
      {q && count > 0 && (
        <p className="font-mono text-xs text-muted-foreground tabular-nums">
          {count} of {settings.length} settings
        </p>
      )}

      {found.map((section) => (
        <section key={section.id} className={part}>
          <GroupTitle title={section.title} note={section.note} />
          {section.settings.length > 0 && (
            <Card className={group}>
              <div className={rows}>
                {section.settings.map((s) => (
                  <SettingRow key={s.id} setting={s} value={values[s.id]} onChange={(value) => setValues({ ...values, [s.id]: value })} />
                ))}
              </div>
            </Card>
          )}
          {section.id === "workspace" && showDelete && (
            <Card className={group}>
              <Head title="Delete workspace" />
              <div className={rows}>
                <DeleteWorkspace />
              </div>
            </Card>
          )}
        </section>
      ))}

      {showMembers && (
        <section className={part}>
          <GroupTitle
            title="Members"
            note={`${activeMembers} active · ${members.length - activeMembers} invited`}
            action={
              <Button variant="outline" size="sm">
                <UserPlus />
                Invite
              </Button>
            }
          />
          <TableFrame>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Last seen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((m) => (
                  <TableRow key={m.email}>
                    <TableCell className="font-medium whitespace-nowrap">{m.name}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{m.email}</TableCell>
                    <TableCell>{m.role}</TableCell>
                    <TableCell>
                      <StatusBadge tone={m.status === "Active" ? "ok" : "info"}>{m.status}</StatusBadge>
                    </TableCell>
                    <TableCell className={cn(figure, "text-right text-muted-foreground")}>{m.seen}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableFrame>
        </section>
      )}

      {showKeys && (
        <section className={part}>
          <GroupTitle
            title="API keys"
            note="Shown once, when created"
            action={
              keys.length > 0 && (
                <Button variant="outline" size="sm" onClick={createKey}>
                  <Plus />
                  Create key
                </Button>
              )
            }
          />
          <TableFrame>
            {keys.length === 0 ? (
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <KeyRound />
                  </EmptyMedia>
                  <EmptyTitle>No API keys</EmptyTitle>
                  <EmptyDescription>Create one for a pipeline or a dashboard that reads from this workspace</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button size="sm" onClick={createKey}>
                    <Plus />
                    Create key
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Scope</TableHead>
                    <TableHead>Last used</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {keys.map((k) => (
                    <TableRow key={k.name}>
                      <TableCell className="font-medium whitespace-nowrap">{k.name}</TableCell>
                      <TableCell className={cn(figure, "text-muted-foreground")}>{k.token}</TableCell>
                      <TableCell className={figure}>{k.scope}</TableCell>
                      <TableCell className={cn(figure, "text-muted-foreground")}>{k.used}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="xs"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setKeys(keys.filter((other) => other !== k))}
                        >
                          Revoke
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TableFrame>
        </section>
      )}

      {nothing && (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>No settings match</EmptyTitle>
            <EmptyDescription>Nothing here is called "{query.trim()}"</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm" variant="outline" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )

  return (
    <>
      <PageTitle title="Settings" description={`${workspace}.quadra-shadcn.app · ${members.length} members · Team plan`}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground">{dirty ? "Unsaved changes" : "All changes saved"}</span>
          <Button size="sm" disabled={!dirty} onClick={() => setSaved(values)}>
            Save changes
          </Button>
        </div>
      </PageTitle>

      {layout === "tabs" ? (
        <Tabs value={q ? null : active} onValueChange={open} className={cn("@container gap-0", surface)}>
          {/* The bar's rule runs the width of the page; its tabs start where the cards do and
              sit on the rule. The bar is 36px with as much above the tabs as below, so the
              tab labels and the search share its middle line. On a narrow page
              the tabs scroll sideways and the search goes above them */}
          <div className="border-b">
            <div className={cn(column.tabs, "flex flex-col-reverse gap-x-4 gap-y-2 @3xl:flex-row @3xl:items-center @3xl:justify-between")}>
              <div className="overflow-x-auto pb-0.5 [scrollbar-width:none] @3xl:pt-0.5">
                <TabsList variant="line" className="px-0">
                  {groups.map((g) => (
                    <TabsTrigger key={g.id} value={g.id} className="flex-none px-2">
                      {g.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <div className="pt-2 @3xl:pt-0">{search}</div>
            </div>
          </div>
          <div className={cn(column.tabs, "flex py-6")}>{content}</div>
        </Tabs>
      ) : (
        <div className={cn("@container", surface)}>
          <div className={cn(column.sidebar, "flex flex-col gap-x-8 gap-y-4 py-6 @4xl:flex-row @4xl:items-start")}>
            {/* The groups as the app's sidebar lists its pages. The list stands beside the cards
                only where their rows still fit a label and a control side by side; on a
                narrower page it is a row that scrolls */}
            <div className="flex shrink-0 flex-col gap-3 @4xl:w-48">
              {search}
              <nav aria-label="Settings" className="flex gap-0.5 overflow-x-auto [scrollbar-width:none] @4xl:flex-col">
                {groups.map((g) => {
                  const current = !q && g.id === active
                  return (
                    <Button
                      key={g.id}
                      variant={current ? "secondary" : "ghost"}
                      aria-current={current ? "page" : undefined}
                      className={cn("justify-start", !current && "text-muted-foreground")}
                      onClick={() => open(g.id)}
                    >
                      {g.title}
                    </Button>
                  )
                })}
              </nav>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  )
}

export default Settings
