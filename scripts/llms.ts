// Writes public/llms.txt: what an AI agent in another app needs to find, install and
// use these components, and the layout and style it applies by default. Built with the registry, so it lists what public/r serves.
import { REGISTRY_URL } from "../src/docs/registry-url"

type Item = { name: string; type: string; title?: string; description?: string; categories?: Array<string>; files: Array<{ path: string }> }
type Category = { name: string; title: string }

// The names a ui file exports, default export included.
async function partsOf(path: string) {
  const s = await Bun.file(path).text()
  const names = new Set([...s.matchAll(/^export (?:default )?(?:async )?(?:function|const) (\w+)/gm)].map((m) => m[1]))
  for (const [, list] of s.matchAll(/^export \{([^}]*)\}/gm))
    for (const part of list.split(","))
      if (part.trim() && !part.trim().startsWith("type ")) names.add(part.trim().split(/\s+as\s+/).pop()!)
  for (const [, name] of s.matchAll(/^export default (\w+)\s*$/gm)) names.add(name)
  return [...names].sort()
}

// The layout and style an agent applies unless told otherwise: the dashboard-01 block,
// which the DevOps and Kubernetes examples are built on. Keep it in step with the block.
// It is what makes an agent's first draft look like the block: say what to build each
// kind of screen from, in the block's own names, and where a default is changed.
const LAYOUT = `## Default layout and style

- Unless the user asks for another look, every app screen you build with these
  components (an admin, a dashboard, a console, a list or a detail page) follows this
  layout.
- The layout is code: a block holds the frame, the parts of a page, the list and the
  sheets, and each part carries its own sizes, spacing, corners and colours.
- So the rules below say how content is presented with those parts, and never how big
  anything is. The one size you choose is that of what opens over a page (a sheet, a
  dialog, a drawer), as it depends on what it holds.

\`\`\`sh
bunx --bun shadcn@latest add @quadra-shadcn/theme @quadra-shadcn/dashboard-01
\`\`\`

It installs to components/quadra-shadcn/blocks/dashboard-01/:

- \`frame.tsx\`: the sidebar and the header, as \`<Frame>\` around a page.
- \`panel.tsx\`: the parts of a page (\`PageTitle\`, \`Panel\`, \`Cells\`, \`Cell\`, \`Stat\`,
  \`Facts\`, \`Rows\`, \`Blank\`, \`PageTabs\`, \`Fill\`, \`Pane\`), the states (\`StatusBadge\`,
  \`UsageBar\`, \`Ratio\`, \`ShareBar\`) and the classes (\`figure\`, \`figureWrap\`, \`rowLink\`,
  \`textLink\`, \`clip\`, \`snippet\`, \`chart\`).
- \`resource-table.tsx\`: the list (\`ResourceTable\`, \`RowAction\`, and under them
  \`ListFrame\`, \`ListSearch\`).
- \`sheets.tsx\`: what opens over a page (\`FormSheet\` with \`FieldRow\`, \`SideSheet\`,
  \`SheetTabs\`, \`ConfirmDialog\`).
- \`page.tsx\` and \`data.ts\`: one page of each kind on sample data. Read \`page.tsx\`
  before you write a page, then replace both with the app's own pages and data.

### Rules

**Use the parts as they are**

- Build every screen from the block's parts and the \`ui\` primitives at their defaults.
  Where a part exists, use it: do not rebuild it from primitives, copy it into a page
  or restyle it there.
- Never set a size to make something match: no height, width, padding, gap, corner,
  font-size or shadow class on a part or on a primitive inside one. The part has them
  already. A size that looks wrong is changed once, where it is defined (see "Changing
  the defaults"), and every screen follows.
- The sizes you do choose are named, not measured: \`size="sm"\` on a control in a
  toolbar, a header or a sheet's action row; \`size="xs"\` on the action of a cell or of
  an alert; \`cols\` on a row of cells and \`span\` on a cell.
- The one exception is the \`size\` of a sheet, a dialog or a drawer, which depends on
  what it holds: one of three names first, a measure of your own only when none fits
  (see "Sheets and dialogs").
- Keep the frame. In \`frame.tsx\` change only what is the app's own: \`overview\` and
  \`nav\` (the pages and their sections), the logo and the product name, the user and
  their menu. Put \`<Frame>\` in the layout route and give every navigation item the
  router's link in \`render\`.

**A screen**

- A screen is a \`<PageTitle>\` and then exactly one body: a card panel, a list, or tabs
  that hold one of those each. Nothing beside the body and nothing stacked under it.
- The body runs edge to edge: no padding around it, no maximum width, no rounded outer
  corners, no shadow. Only the settings page is a centred column (see "Settings").
- The title is the page's name; under it, one line of facts joined by " · " ("14 in
  view · 3 not healthy · busiest first"). A button beside the title acts on the page
  as a whole (Refresh on an overview, the one Save of settings). A list's action is
  never there.
- A notice for the whole page is an \`Alert\` as the first row of the panel, or above a
  list. Never between a list's toolbar and its rows.

**The card panel**

- Whatever is not a list is a card panel: \`<Panel>\`, its rows \`<Cells>\`, their
  children \`<Cell>\`s. That holds on a page, under a tab and inside a sheet alike: a
  record in a sheet is laid out exactly as a page is.
- Panels and cells touch. A hairline is all that separates two cells: never a gap, a
  margin, a border of their own or rounded corners between them, and never two panels
  with space between. One body is one \`Panel\`; more content is one more \`Cells\` row
  in it.
- Content is one column: one \`Cell\` to a row (\`<Cells>\` without \`cols\`), as wide as the
  panel. Columns belong to an overview only: a row of statistics, or one wide cell
  beside a narrow one (\`cols\` on the row, \`span={2}\` on the wide cell). In a sheet it
  is always one column.
- Every cell has a head: \`title\` says what the cell holds; \`note\`, muted on the same
  line, adds a count, a unit, a period or the order ("newest first"); \`action\` is the
  one thing to do there (a ghost \`size="xs"\` button, often a link to the full list).
  No icon in a title, and a title does not repeat its tab's or its page's.
- The last row takes \`grow\`, so the panel ends where the page or the sheet ends.
- What a cell holds decides how it is passed:
  - label and value pairs: \`<Facts rows>\` in a \`flush\` cell, the label at the left, the
    value at the right, one pair to a line;
  - a figure: \`<Stat label value>\` with one line of context under it, and no icon,
    sparkline or bar;
  - a table: a plain \`<Table>\` in a \`flush\` cell;
  - a ranked list or the latest events: \`<Rows>\` of \`<Row lead trail>\` in a \`flush\`
    cell, with text, a \`<ShareBar>\` or \`UsageBar\`s between the two;
  - a chart: \`<ChartContainer className={chart}>\` in a padded cell (no \`flush\`);
  - a short form, a few controls or text: a padded cell.
- Never loose padded content, a \`<dl>\` grid, a stack of separate rounded cards, or a
  bordered box around a group of facts: what groups content is a \`Cell\`. Only a thing
  to read or copy inside a padded cell keeps a frame of its own: a
  \`<pre className={snippet}>\`, a code block, an \`Empty\`.
- An overview reads top down: the page's notice, if there is one (an \`Alert\` as the
  panel's first row); the statistics; a cell of what needs attention; the one chart;
  then the lists and tables. One chart to a page; anything else that shows data is a
  ranked list or a table.
- Nothing to show: one sentence in \`<Blank>\`, in the cell or under the list's header.
  The cell and its head stay.

**Tabs**

- The tabs of a page are \`<PageTabs tabs label>\` under the PageTitle; the tabs of a
  record in a sheet are \`<SheetTabs tabs label>\`. Pass the tabs; do not build the strip
  from \`Tabs\`, wrap it or style it. Where a tab of a page is a list, the page is
  \`<Fill>\` around the \`PageTitle\` and the \`PageTabs\`, and that list takes \`fill\`, as
  on a page of one list.
- A tab's content starts with its head: the tab's label as a title and, under it, its
  \`note\`, one line that says what the tab holds ("Roll-outs of this service in the
  last 24 hours, newest first"). Then the tab's one body: a card panel, or a plain
  \`<Table>\`.
- A tab that is a list with its own toolbar (\`ResourceTable\`) has no \`note\` and so no
  head: its toolbar starts right under the strip.
- Tabs split one record or one page into sections. One section needs no tabs; tabs
  are never nested.

**Lists**

- A page whose content is one list is \`<Fill>\` around the \`PageTitle\` and a
  \`<ResourceTable fill>\`: the title, the toolbar, the header and the foot stay put and
  the rows scroll.
- The toolbar reads left to right: the search, the \`filters\` (\`size="sm"\` Selects),
  and at the right "Columns" and the list's one \`action\`: a \`size="sm"\` Button, filled
  for create ("Create service", with a Plus icon), outline for refresh.
- One line to a row. What would be a second line is a column of its own. Long text is
  cut with the whole of it in \`title\` (\`<span className={clip} title={text}>\`); a
  value that is absent is shown as "—".
- The first column names the row. Where the row has a record to open, it is a button
  or a link with \`rowLink\` that opens it; any other link in a table is \`textLink\`. Do
  not also pass \`onOpen\`: a click anywhere on the row is for a list with a reading
  pane.
- A row's \`actions\` are \`<RowAction label tone>\`s at the end of the row: neutral first,
  the one that removes last. Tones: \`neutral\` (edit, view, download, pause), \`run\`
  (start, test, preview, resume), \`warn\` (reset), \`danger\` (delete, revoke, remove).
  No "…" menu for two or three actions; no checkbox column without a bulk action.
- A column whose \`header\` is a string sorts by its value; sort by the raw value
  (\`accessorFn\`), not the text shown. \`meta: { right: true }\` sets figures at the
  right, \`meta: { className: figure }\` a plain cell in mono.
- A table without a toolbar (in a cell, a tab, a sheet, a dialog) is a plain
  \`<Table>\`: do not restyle its rows, header or rules.
- A list paged or searched by the server is \`ListFrame\` around a plain \`<Table>\`, with
  \`ListSearch\` and \`RowActions\`, so it looks the same.
- A list read entry by entry (a log, an audit trail) has a reading pane: \`split\`
  around the list and a \`<Pane>\`. A click picks the row (\`onOpen\`, \`selected\`), the
  list stays in place, and the pane holds \`Facts\` and a \`<pre className={snippet}>\`,
  or \`<Blank>\` until a row is picked.

**Sheets and dialogs**

- A form that creates or edits a record is a \`<FormSheet>\`, from the right: never a
  centred dialog and never a page of its own. Mount it only while open.
- A record opens in a \`<SideSheet flush>\` over its list; a routed page only where its
  URL is shared or bookmarked. Its title is the record's name; under it one row, the
  record's kind, key facts and status at the left (\`description\`: pass text, \`figure\`
  spans and a \`StatusBadge\` side by side in a fragment, the sheet lays them out), what
  can be done to it at the right (\`actions\`, \`size="sm"\` buttons, the destructive one
  last). Then its \`SheetTabs\`, or, for a record of one section, a \`Panel\`.
- A sheet, a dialog and a drawer are as large as what they hold, so their size is
  yours to choose, with \`size\` and never with a width class:
  - \`small\` for a short form, a few facts or a question;
  - \`medium\` for a form with many fields or with fields side by side, or a short
    table;
  - \`large\` for a record with tabs, a wide table or a log to read;
  - when none of the three fits the content, the size itself: \`size={400}\` (px) or
    any CSS length (\`size="80vw"\`);
  - \`SideSheet\` and \`FormSheet\` take the same \`size\`; without it they and a
    \`DialogContent\` are \`small\`.
- Deleting asks first, in a \`<ConfirmDialog>\`: its title is the question ("Delete
  billing?"), its description what is lost, its action named ("Delete service").
  Deleting what others depend on takes \`typeToConfirm\` with the record's name. What
  is undone with one click (pause, disable) does not ask.
- A form that runs an action (move, test, reset a password) and a read-only view (a
  job's log, the preview of a change) are a centred \`Dialog\` built from \`ui/dialog\`,
  its \`DialogContent\` given the \`size\` that fits what it shows. A record is
  what has a name and is come back to: that is the sheet. What one run left behind is
  the read-only view.
- Secrets are write-only: a form shows "Set" or "Replace", never the stored value; a
  token is shown once, in an alert, after it is created.

**Forms**

- A form is one column: one \`<FieldGroup>\` of \`<Field>\`s, the label above the control
  and one line of description, or the field's error, under it. Two or three short
  fields that belong together share a row (\`<FieldRow>\`). A switch or a checkbox sits
  beside its label and description (\`<Field orientation="horizontal">\`). The control
  of a name, a version or another figure is \`font-mono\`.
- Order the fields as the record is described: its name first, then what it is, then
  its options; a switch that turns the whole thing on or off comes last.
- The foot has Cancel and the submit button, named after what it does ("Create
  service", "Save changes"). What the server refused goes in \`failure\`, above them.
- A form that may only be read is the same form in a \`<fieldset disabled>\`.

**States and colour**

- Surfaces stay neutral; colour belongs to states and to the primary.
- Every state has its colour, from the one tone map in \`panel.tsx\`, and never colour
  alone: a status is \`<StatusBadge tone>\`, a tinted badge with a dot and its label.
  \`ok\` is green, \`warn\` amber, \`bad\` the fault red, \`info\` (in progress) the primary's
  ink, \`idle\` grey; \`severe\` is filled red, for the one state that must not be missed.
  Map your statuses to tones once, in one record beside the data (\`statusTone\`), not
  in each cell.
- A state's colour anywhere else is the theme's token, never a class of Tailwind's
  palette: a dot, a bar or a line in a chart is \`bg-success\`, \`bg-warning\`,
  \`var(--warning)\`; text is the ink, \`text-success-ink\`, \`text-warning-ink\`, and on a
  fault's own tint \`text-destructive-ink\`.
- A measure is not a state: a percentage is \`<UsageBar value>\`, neutral until it nears
  its limit; ready over desired is \`<Ratio ready of>\` (\`short={false}\` where falling
  short is no fault, as for something paused).
- A fault in text is \`text-destructive\`; a figure in a statistic is coloured only when
  it counts faults.
- Primary is a fill under white text: the main action, a checked control, a progress
  bar. Where the same blue is drawn on the page's own ground (the current page, a
  picked row, a link, the \`info\` tone, a chart's leading line) it is \`--primary-ink\` with
  primary as the fallback: \`text-(--primary-ink,var(--primary))\`. Never \`text-primary\`.
- What can be clicked in text is one colour, the primary's ink: a link is \`textLink\`
  (the ink on a hairline underline) or \`<Button variant="link">\`; the name that leads a
  row is \`rowLink\`, underlined only when hovered.
- A chart's leading series is \`var(--primary-ink, var(--primary))\`, a second one
  \`var(--muted-foreground)\`; thresholds are dashed lines in \`var(--warning)\` and
  \`var(--destructive)\`.

**Text**

- Names, versions, ids, hashes, counts, sizes, dates and ages are \`figure\` (mono), so
  columns line up. A value too long for one line (a command, a path, a URL) is
  \`figureWrap\` instead.
- A date is absolute and sorts as text (\`2026-03-12 14:05\`); an age is short (\`26m\`,
  \`3d\`).
- Sentence case everywhere; no uppercase labels, no letter spacing, regular and medium
  weight only.
- A page's description, a cell's note, a tab's line, a field's description and an
  empty state are one line without a closing period, their facts joined by " · ". A
  dialog's description is a sentence or two, with periods. A placeholder is short
  ("Filter services"). A button is named after what it does. No exclamation marks,
  greetings or emoji.
- Icons are lucide, in their text's colour: one to a navigation row, one in a button
  where it helps, none in a cell's title or a statistic.
- Sample data uses \`example.com\` hosts and invented names, written out, not generated.

### Which part for which screen

Each part is also a block of its own, the part alone on a page in the frame, to read
or to install (\`bunx --bun shadcn@latest add
@quadra-shadcn/sheet-tabs-01\`); dashboard-01 has them all together.

| Screen | Built from | Block |
| --- | --- | --- |
| Overview, dashboard | \`PageTitle\`, then a \`Panel\`: a row of \`Stat\`s, then cells | panel-01 |
| List | \`Fill\` around \`PageTitle\` and \`ResourceTable fill\` | resource-table-01 |
| List read entry by entry | \`Fill\` around \`PageTitle\` and a \`split\` of \`ResourceTable fill selected\` and \`Pane\` | reading-pane-01 |
| Page with sections | \`PageTitle\`, then \`PageTabs\` (in \`Fill\` when a tab is a list) | page-tabs-01 |
| One record | \`SideSheet flush\` over its list, holding \`SheetTabs\` or a \`Panel\` | sheet-tabs-01 |
| Create or edit a record | \`FormSheet\` | form-sheet-01 |
| Destructive step | \`ConfirmDialog\` | confirm-dialog-01 |
| A form that runs an action, a read-only view | \`Dialog\` from \`ui/dialog\` | |
| Settings | the settings block | settings-01, settings-02 |
| Nothing yet | \`Blank\` in a cell or under a list's header; an \`Empty\` in a padded cell for a whole page | empty-state-01 |
| Sign in, sign up | the auth blocks, outside the frame | login-01, register-01 |

### The parts

What each part takes; its sizes are its own, and none is passed:

- \`PageTitle\`: \`title\`, \`description\`, and as children the page's own buttons.
- \`Panel\`: \`fill\` (with a filled list inside). \`Cells\`: \`cols\` (1 to 4), \`grow\`,
  \`fill\`. \`Cell\`: \`title\`, \`note\`, \`action\`, \`flush\`, \`span\` (2 or 3), \`fill\`.
- \`Stat\`: \`label\`, \`value\`, and as children its one line of context.
- \`Facts\`: \`rows\`, an array of \`[label, value]\`. \`Blank\`: one sentence as children.
- \`Rows\` of \`Row\`: \`lead\` (what the row is), \`tone\` (a dot before it), \`trail\` (a
  figure at the right), and as children the rest of the line. \`ShareBar\`: \`total\`,
  \`most\`, \`bad\`.
- \`PageTabs\`, \`SheetTabs\`: \`label\` (what the tabs are sections of) and \`tabs\`, each
  \`{ value, label, note, content }\`; \`value\` and \`onValueChange\` to keep the open tab
  in the URL.
- \`Fill\`: around a page that is one list. \`split\` (a class) and \`Pane\` (\`title\`,
  \`note\`): a list with a reading pane.
- \`StatusBadge\`: \`tone\`. \`UsageBar\`: \`value\`. \`Ratio\`: \`ready\`, \`of\`, \`short\`.
- \`ResourceTable\`: \`data\`, \`columns\` (memoised), \`rowId\`, \`searchText\`, \`placeholder\`,
  \`noun\` (names the rows in the count), then \`filters\`, \`action\`, \`actions\` (a row's),
  \`initialSort\`, \`note\`, \`fill\`, \`inset\` (inside a cell), \`pageSize\`, and for a
  reading pane \`onOpen\` and \`selected\`.
- \`RowAction\`: \`label\` (its tooltip and accessible name), \`tone\`, \`onClick\`, an icon as
  its child.
- \`FormSheet\`: \`title\`, \`description\`, \`submit\`, \`onSubmit\`, \`onClose\`, \`busy\`,
  \`failure\`, \`size\`, and the fields as children; \`FieldRow\` around fields side by side.
- \`SideSheet\`: \`title\`, \`description\`, \`actions\`, \`size\`, \`flush\`, \`dirty\` (asks before
  a close drops unsaved changes), \`onClose\`.
- \`ConfirmDialog\`: \`open\`, \`onOpenChange\`, \`title\`, \`description\`, \`action\`,
  \`typeToConfirm\`, \`onConfirm\`.

A record in a sheet:

\`\`\`tsx
<SideSheet title={<span className="font-mono">{s.name}</span>} description={…} actions={…} size="large" flush onClose={onClose}>
  <SheetTabs
    label="Service sections"
    tabs={[
      {
        value: "overview",
        label: "Overview",
        note: "How the service is configured and what it uses of its limits",
        content: (
          <Panel>
            <Cells>
              <Cell title="Configuration" flush>
                <Facts rows={[["Team", <span className={figure}>{s.team}</span>], ["Version", <span className={figure}>{s.version}</span>]]} />
              </Cell>
            </Cells>
            <Cells grow>
              <Cell title="Usage" note="of its limit"><UsageBar value={s.cpu} /></Cell>
            </Cells>
          </Panel>
        ),
      },
      { value: "deployments", label: "Deployments", note: "Roll-outs in the last 24 hours, newest first", content: <Table>…</Table> },
    ]}
  />
</SideSheet>
\`\`\`

A list with a reading pane:

\`\`\`tsx
<Fill>
  <PageTitle title="Audit log" description="…" />
  <div className={split}>
    <ResourceTable fill data={entries} columns={columns} rowId={(e) => e.id} searchText={(e) => e.action} placeholder="Filter entries" noun="entry"
      onOpen={(e) => setPicked(e.id)} selected={(e) => e.id === picked} note="Click an entry for its details" />
    <Pane title="Entry" note={entry?.id}>
      {entry ? <Facts rows={[["Time", entry.time], ["Actor", entry.actor]]} /> : <Blank>Select an entry to see its details</Blank>}
    </Pane>
  </div>
</Fill>
\`\`\`

### Settings

- A settings page is the settings-01 block (sections as tabs) or settings-02 (sections
  down the left): \`bunx --bun shadcn@latest add @quadra-shadcn/settings-01\`. It is the
  one page that is a centred column and not edge to edge; the block sets the column.
- The PageTitle runs the width of the page and holds the one Save, beside "Unsaved
  changes" or "All changes saved"; Save is disabled until a value differs from what
  was last saved.
- One section to a page, never every section on one long scroll. A section starts
  with its title and one line about it, its one action at the right; then one card
  that holds the section's groups.
- Each group is a cell under a head with the group's name; a group's name does not
  repeat its section's.
- One setting to a line: its label over one line of description at the left, its
  control at the right. Never two settings on a line.
- Members, keys and other lists are sections whose group holds a plain \`<Table>\` that
  runs to the card's edges; their action is on the section's title line.
- What cannot be undone is the last group of its section and asks for the name.
- The search lists the matches from every section, each under its section and group.

### Changing the defaults

- The user's word comes first: when they ask for another look, change it where it is
  defined, once, so every screen follows.
- The places below are also the only ones where a size is set, but for the \`size\` an
  agent gives a sheet, a dialog or a drawer.
- Colours, light and dark: the variables of \`@quadra-shadcn/theme\` in the app's CSS
  (\`--primary\`, \`--primary-ink\`, \`--panel\`, \`--card\`, \`--border\`, \`--table-head\`).
- The colour of a state: the theme's \`--success\`, \`--warning\` and \`--severe\`, with
  \`--success-ink\`, \`--warning-ink\` and \`--destructive-ink\` for the text on their tints.
  Which tone draws what: \`toneDot\` and \`toneTint\` in \`panel.tsx\`. For quiet healthy
  states, give \`ok\` the classes of \`idle\`.
- Shadows: \`--shadow-tint\`, the red, green and blue every shadow is drawn in (\`15 23 42\`).
- Corners: each component's own variable (\`--card-radius\`, \`--dialog-radius\`,
  \`--menu-radius\`, \`--button-radius\`, \`--table-radius\`), or the ladder \`--radius-sm\` to
  \`--radius-4xl\`.
- Motion: \`--ease-out\`, \`--default-transition-duration\`. Icon stroke: the
  \`svg.lucide\` rule the theme adds. Fonts: \`--font-sans\`, \`--font-mono\`; the theme
  brings \`@fontsource-variable/inter\` and \`@fontsource-variable/jetbrains-mono\`, to
  import once in the app's entry.
- The height of a control, a row or a tab strip: the primitive in \`components/ui\`
  (\`button.tsx\`, \`table.tsx\`, \`tabs.tsx\`). A cell's head and padding, a page's title:
  the classes at the top of \`panel.tsx\`.
- The three sizes of a sheet, a dialog and a drawer: \`sheetSizes\`, \`dialogSizes\` and
  \`drawerSizes\` at the top of \`ui/sheet.tsx\`, \`ui/dialog.tsx\` and \`ui/drawer.tsx\`.
- Rows to a page: \`pageSize\`. Sidebar widths: the two variables on \`SidebarProvider\`
  in \`frame.tsx\`.
- A page that should not follow the layout (a marketing page, a canvas, a wizard on its
  own route) simply does not use the parts.
`

const RULES = `## Rules for code that uses these components

- The primitives are built on Base UI (@base-ui/react), not Radix. There is no \`asChild\`:
  to render a part as another element, pass it in \`render\`, e.g.
  \`<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>\`,
  \`<DropdownMenuTrigger render={<Button size="icon-sm" variant="ghost" />}>…\`,
  \`<SidebarMenuButton render={<a href="/inbox" />}>Inbox</SidebarMenuButton>\`.
- When \`render\` turns a Button into something that is not a <button> (a link, a router
  Link), also pass \`nativeButton={false}\`: \`<Button nativeButton={false} render={<a href="/docs" />}>\`.
- Style states with Base UI's attributes, not Radix's \`data-[state=…]\`: \`data-open\`,
  \`data-closed\`, \`data-checked\`, \`data-highlighted\`, \`data-disabled\`, \`data-popup-open\`,
  \`data-panel-open\`, \`data-active\`. One exception: TableRow highlights a selected row
  from \`data-state="selected"\`, which you set.
- Checkbox: \`checked\` and \`onCheckedChange\`, plus a separate \`indeterminate\` boolean for
  a partly selected group.
- Data tables are \`table\` driven by @tanstack/react-table. For a list page in the
  default layout use dashboard-01's ResourceTable (search, filters, sorting, a "Columns"
  menu, row actions, paging); data-table-01 is the same table standing alone in a
  bordered TableFrame, with row selection and column reordering (@dnd-kit) too.
- A cell renderer is a component: define \`columns\` outside the component or in
  \`useMemo\`, or every render mounts each cell again.
- Status badges: Badge has no success or warning variant. Use dashboard-01's
  \`<StatusBadge tone>\`; without the block, and with the theme, it is
  \`<Badge variant="outline" className="border-transparent bg-success/10 text-success-ink">\`
  (\`warning\` the same way; a fault is \`bg-destructive/10 text-destructive-ink\`) around a
  dot (\`<span className="size-1.5 rounded-full bg-success" />\`) and the label.
- \`<Button variant="link">\` is the primary's ink on a hairline underline.
- Switch, Checkbox and RadioGroup follow a disabled \`<fieldset>\` around them, as native
  controls do: disable a whole read-only form with one \`<fieldset disabled>\`.
- DialogContent and SheetContent show a close (X) button unless \`showCloseButton={false}\`;
  DialogFooter adds a Close button with \`showCloseButton\`. For Cancel, use
  \`<DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>\`.
- DialogContent, SheetContent and DrawerContent take \`size\`: \`"small"\`, \`"medium"\` or
  \`"large"\`, or a size of your own as px (\`size={400}\`) or any CSS length
  (\`size="80vw"\`). It is the width of a dialog and of a sheet or a drawer at a side,
  and the height of one at the top or the bottom. Use it in place of a \`max-w-*\` or a
  width class. dashboard-01's SideSheet and FormSheet pass it on, and set the ruled
  head and foot and the scrolling body for you; its SheetTabs the tabs of a record.
- A TabsList keeps its own height whatever height class it is given: do not set one,
  and do not pad the row around it.
- A table's borders are on its cells (\`border-separate\`), so a sticky header and a
  pinned column keep their rules: a row hides its rule with \`border-b-0\` on the row. A
  TableRow is \`group/row\`; a pinned cell is \`sticky right-0 bg-background
  group-hover/row:bg-(--table-head,var(--muted))\`.
- Popups (menus, selects, dialogs, tooltips) have their own motion; do not add
  \`zoom-in-*\`, \`transition-all\` or a width or height transition to anything.
- Select: give \`<Select items={[{ value, label }]}>\` so \`<SelectValue />\` shows the label,
  not the raw value. \`onValueChange\` may pass null.
- Slider takes its value as an array (\`[50]\`); one number draws two thumbs.
- CommandDialog does not include Command: put \`<Command>\` inside it. Command filters by
  substring on each item's value and \`keywords\`.
- AlertDialogAction is a plain Button and does not close the dialog: control \`open\` yourself.
- PaginationLink renders an \`<a>\` and has no disabled state.
- Autocomplete does not filter or open on focus by itself.
- SidebarMenuSkeleton picks a random width while rendering, which differs between server
  and browser; give it a fixed width under SSR. For the same reason nothing random or
  read from the clock (\`Math.random()\`, \`Date.now()\`, \`new Date()\`) while rendering, and
  sample data is written out, not generated.
- Imports: \`@/components/ui/<name>\`, \`@/hooks/use-mobile\`, and \`cn\` from \`@/lib/utils\`
  (clsx + tailwind-merge), which the app provides. Icons are lucide-react.
- Charts: \`<ChartContainer config={{ cpu: { label: "CPU", color: "var(--primary-ink, var(--primary))" } }}>\`
  around Recharts, with ChartTooltip and ChartTooltipContent. The leading series takes
  \`var(--primary-ink, var(--primary))\` and a second one \`var(--muted-foreground)\`;
  \`var(--chart-1)\` to
  \`var(--chart-5)\` are for a chart that has to tell more series apart.
- Sizes and corners belong to the primitives and the theme: use a primitive at its
  default or at a named size (\`size="sm"\`), and do not restate a height, a padding or a
  radius with classes. Install \`@quadra-shadcn/theme\` for the same colours (light and
  dark), radius ladder, motion curve, icon stroke and fonts.
- Images in installed examples load from this repository on GitHub; replace them with
  the app's own.
- Tailwind CSS 4 with the shadcn tokens (bg-background, text-muted-foreground, border,
  bg-card, bg-popover, primary, destructive, chart-1…5, sidebar-*). Dark mode is the \`dark\`
  class on <html>.
`

const WRITING = `## Writing for people

What you write for a person to act on (a README, a guide, a changelog, notes for a
reviewer, the summary of what you built) is clear bullets before prose:

- One point to a bullet, said so it stands on its own.
- A lead sentence only where the bullets need one, and no more than one.
- A paragraph only for reasoning that does not split into points, and then short.
- This is for documents and reports, not the interface: text on a screen follows
  "Text" under "Default layout and style".
`

export async function writeLlms(items: Array<Item>, categories: Array<Category>, blockCategories: Array<Category>) {
  const url = (name: string) => `${REGISTRY_URL}/r/${name}.json`
  const ui = items.filter((i) => i.type === "registry:ui")
  const examples = items.filter((i) => i.type === "registry:component")
  const blocks = items.filter((i) => i.type === "registry:block")
  const lines: Array<string> = [
    "# Quadra shadcn",
    "",
    "> shadcn/ui components and blocks for React 19 and Tailwind CSS 4, on Base UI, with",
    "> lucide icons and Recharts. A shadcn registry served from GitHub: every item installs",
    "> with the shadcn CLI. App screens follow one default layout and style, the",
    "> dashboard-01 block: read \"Default layout and style\" before building a page, and",
    "> build every screen from the block's parts unless the user asks for another look.",
    "",
    "## Setup in an app",
    "",
    "The app needs shadcn's components.json and `cn` in `@/lib/utils`. Add the registry to",
    "components.json:",
    "",
    "```json",
    `{ "registries": { "@quadra-shadcn": "${REGISTRY_URL}/r/{name}.json" } }`,
    "```",
    "",
    "Then:",
    "",
    "```sh",
    "bunx --bun shadcn@latest add @quadra-shadcn/theme          # the colours (light and dark), radius, motion and icon stroke of the default layout",
    "bunx --bun shadcn@latest add @quadra-shadcn/dashboard-01   # the default layout: the frame and the parts every page is built from",
    "bunx --bun shadcn@latest add @quadra-shadcn/button @quadra-shadcn/dialog",
    "bunx --bun shadcn@latest search @quadra-shadcn -q sidebar  # find items",
    "bunx --bun shadcn@latest view @quadra-shadcn/command-01    # read an item's code",
    "bunx --bun shadcn@latest mcp init --client claude          # shadcn's MCP server, which reads components.json",
    "```",
    "",
    `- Without the namespace, add by URL: \`bunx --bun shadcn@latest add ${url("button")}\`.`,
    `- Every item, with its title and description: ${url("registry")}.`,
    "- An example or block brings the ui files it uses with it.",
    "",
    LAYOUT,
    RULES,
    WRITING,
    "## Primitives (ui)",
    "",
    "Installed to components/ui/<name>.tsx; the parts are what the file exports.",
    "",
  ]
  for (const i of ui) lines.push(`- ${i.name}: ${i.description} Parts: ${(await partsOf(i.files[0].path)).join(", ") || "default export"}.`)
  lines.push("", "## Hooks", "")
  for (const i of items.filter((x) => x.type === "registry:hook")) lines.push(`- ${i.name}: ${i.description}`)
  lines.push("", "## Blocks", "", "Whole pages or sections, installed to components/quadra-shadcn/blocks/<name>/.", "")
  const blockTitle = new Map(blockCategories.map((c) => [c.name, c.title]))
  for (const b of blocks) lines.push(`- ${b.name} (${blockTitle.get(b.categories![0]) ?? b.categories![0]}): ${b.description}`)
  lines.push(
    "",
    "## Examples",
    "",
    "Ready-made uses of the primitives, named <category>-NN and installed to",
    "components/quadra-shadcn/<category>/. Each line is a category, then its examples.",
    ""
  )
  for (const c of categories) {
    const own = examples.filter((e) => e.categories?.[0] === c.name)
    if (!own.length) continue
    lines.push(`- ${c.title} (${own.length}): ${own.map((e) => `${e.name} ${e.title?.split(" - ").slice(1).join(" - ") ?? ""}`.trim()).join("; ")}`)
  }
  await Bun.write("public/llms.txt", lines.join("\n") + "\n")
}
