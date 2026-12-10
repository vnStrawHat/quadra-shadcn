# Notes for review

The decisions behind this repository as it stands, so you can confirm each or ask
for the other way.

## Layout

- `src/components/ui/*`: the primitives. `src/components/quadra-shadcn/<category>/<name>.tsx`:
  the component examples, one file each; `src/components/quadra-shadcn/blocks/<block>/`:
  the blocks. `src/docs/registry.ts` and `src/docs/blocks.ts` list them for the docs
  and the registry.
- Base UI 1.5, Tailwind 4.3, lucide-react 0.562, recharts 3.8, motion 11.18, React
  19.2, on TanStack Start (Vite 8). No Radix package is left in `bun.lock`.
- `src/styles/globals.css`: the theme tokens, Google Sans, keyframes.
- **tsconfig is loose** (no `verbatimModuleSyntax`, no unused checks) for the
  example components; eslint checks the rest. No formatter runs over the examples
  (they keep their semicolons); the docs, ui changes and new blocks use no
  semicolons.
- **Dev port 3100** (`.claude/launch.json`).
- **Checks**: `bun run check` (Bun's type checker), `bun run lint`,
  `bun run check:components` (every listed file exists, nothing unlisted, every
  `/assets` path is in `public/`), `bun run check:blocks`, `bun run check:radius`,
  `bun run build` (builds the registry first; an import that does not resolve
  fails it).
- **Licences**: `THIRD-PARTY-LICENSE-shadcnspace.txt` (MIT, the source this code
  started from), `THIRD-PARTY-LICENSE-fluentui-emoji.txt` and
  `THIRD-PARTY-LICENSE-flag-icons.txt`.

## Docs site

- `/docs`: each category's page has a heading and a card per component.
  - A card shows the title, a New badge, a replay button for animated ones, and View
    Code.
  - Previews mount on the client only, one lazy chunk each, in an error boundary that
    names the component if it throws.
- **View Code** opens a sheet with two `ui/code-block`s and their copy buttons:
  - the CLI command, a tab per package manager, the copy button on the tab row;
  - the source, a tab per file, `.css` included.
- `/docs/blocks` and `/docs/blocks/<category>`: each block's title, its description
  with its points as bullets, a toolbar and the preview in an iframe.
  - The toolbar: phone, tablet and desktop widths, a theme switch for the preview
    alone, open in a new tab, View Code.
  - The desktop view lays the page out 1280px wide by the block's `iframeHeight` and
    scales that screen to the frame, so a block shows its desktop layout in a docs
    column narrower than that (Settings 02 keeps its side list).
  - Under a 768px frame, and at the phone and tablet widths, the page keeps its own
    width.
  - `/preview/<block>` renders one block alone.
  - The sidebars are listed under Components (`listedUnder: "components"`) but stay
    blocks: same folders, previews and `shadcn add` names.
- The header shows the Quadra/shadcn lockup; the favicon is the mark.

## The examples

- `/examples/iam` (Northwind Labs): overview with charts, users (TanStack Table:
  sort, search, filter, selection, bulk actions, pagination), user detail
  (profile, access, sessions, MFA enrolment with input-otp), groups, roles and
  permissions, access reviews, audit log, API tokens, security settings, a ⌘K
  palette.
- `/examples/devops` (Nimbus Ops): overview, services table and detail
  (scale, restart, roll back, YAML), deployments (stage-by-stage simulation,
  a toast when it goes live), incidents (timeline, postmortem questionnaire), logs
  (menubar, level toggles, live tail, resizable panes), metrics, infrastructure,
  on-call, settings.
- `/examples/k8s` (Fleet): a dense Kubernetes dashboard built from a few parts.
  - The parts: sidebar, data tables (sort, filter, paging), a resource sheet with
    tabs (overview, pods, events, YAML), stat cards, charts, breadcrumb, a ⌘K palette
    and status badges.
  - A namespace select filters every page; `?open=<name>` opens a sheet.
  - It shares the DevOps console's frame: a bordered 224px sidebar with folding
    sections, a 48px header, edge-to-edge pages of 1px-ruled cells and tables of
    one-line 32px rows.
  - The page parts and the table are the `dashboard-01` block's (`panel.tsx`,
    `resource-table.tsx`), which both examples import.
  - Every state has its colour, from the block's tone map (a tinted badge with a dot
    and a label).
  - Usage bars stay neutral until a bar passes 75%.
  - The usage chart draws CPU in the primary's ink beside a neutral memory line and
    the 75% and 90% thresholds.
  - Ready counts are written `ready/desired` in mono, the count red while it is short.
- The first two use 60 of the 66 `ui/*` files (not `animated-grid-pattern`,
  `aspect-ratio`, `confetti`, `direction`, `icons` or `marquee`).
- Mock data is fixed, so server and browser render the same; state resets on a page
  change.
- The root mounts sonner's plain `Toaster`; each example mounts its own themed
  `ui/sonner` Toaster with an id and sends its toasts there.
- Not done in the DevOps console: on a phone the logs split stays side by side,
  and the services table scrolls sideways.

## The ui primitives

Fixed:
- `ui/multi-select` did not open on a click (its popup took the focus and the
  next click closed it). The popup now leaves the focus in the input, a click on
  the field keeps the list open, leaving the input closes it, and an option also
  matches by its label.
- `ui/toast`'s server snapshot is one array, not a new `[]` per call (React
  reported an infinite loop when the Toaster rendered on the server).
- `ui/sidebar`: in icon mode `SidebarGroupLabel` is `pointer-events-none` (hidden,
  it took the clicks of the item above); `SidebarMenu` is `gap-1`; the inset
  page has a 1px `border-sidebar-border` instead of `shadow-sm`, which the dark
  planes hid.
- `ui/checkbox` shows a filled box with a minus when indeterminate.
- `ui/kbd`: in dark, a fill of the text colour at 10% (muted `#1a1d22` is too
  close to the page to show the key); light and tooltip keys unchanged.
- `ui/table` gains `TableFrame`; `ui/code-block`'s language tabs take tabs with
  no filename and then put the copy button beside the tabs.
- Base UI state attributes everywhere: classes written for Radix's
  `data-[state=…]` never applied and now use `data-panel-open`, `data-checked`,
  `data-popup-open`, `data-open`, `data-active`; collapsible panels animate with
  `h-(--collapsible-panel-height)` and `data-starting-style`/`data-ending-style`.
- Example sizes: about 200 examples written for larger controls (h-9/h-10, p-6
  cards, text-lg/xl titles) were brought to the ui's sizes: text-sm body,
  text-base titles, at most text-2xl figures, p-4 padding, h-8 raw controls.
  Examples whose subject is a size or an effect were left.

Known, not changed (say if you want any fixed):
- `AlertDialogAction` is a plain Button and does not close the dialog.
- `PaginationLink` renders only an `<a>`, with no disabled state.
- `SidebarMenuSkeleton` calls `Math.random()` while rendering (an SSR mismatch).
- `ui/autocomplete` is hand-written: it does not filter or open on focus by itself.
- `ui/slider` with a single number value draws two thumbs; it needs `[n]`.
- `ui/confetti` makes a new options object each render, restarting a burst.
- `ui/motion-radio-group` puts a focusable button inside each radio.
- `ui/select` pads `SelectGroup`, so items straight in `SelectContent` touch the edge.
- `CommandDialog` does not include `<Command>`.

## Command

- `ui/command.tsx` is built on Base UI's `Autocomplete` (always open, inline);
  `multi-select` uses the same parts.
- The parts, `data-slot`s and classes are cmdk's, except that the highlighted item is
  `data-highlighted`.
- Filtering: a substring match on each item's value and keywords, ignoring case
  and accents. Empty groups hide; `CommandEmpty` shows when nothing matches.
- Not there: fuzzy scoring and re-sorting, Home/End, Ctrl+N/P.
- Checked in the browser on the command demos and seven comboboxes:
  - the first item highlighted with the focus in the input, ArrowDown moves, no match
    shows the empty text, Escape closes and returns the focus;
  - command-02's scroll into view, command-04's Ctrl+J, combobox-04's 418 timezones
    (about 30 ms), combobox-07's "Create …", select-06's chips;
  - the IAM invite dialog and ⌘K palette.
- Not checked: a disabled item.

## Dark mode

The `.dark` tokens in `globals.css` are shadcn's names plus `--panel`.

- **The planes** of the default layout (`dashboard-01`, the DevOps and Kubernetes
  examples) are in the theme, so every page and an app that installs `theme` has them:
  - the page `#0a0a0a`;
  - the cells of a panel `#0f0f10` (`--panel`, read as `bg-(--panel,var(--sidebar))`
    so an app without it still draws);
  - the sidebar, cards and everything that floats `#15181b` (a menu over a card is set
    apart by its border and shadow).
- **The rest of dark**: muted `#1a1d22`, text `#dce0e5`, hover a translucent
  `#abb2bf14`, borders `#262a31`, inputs `#31363f`, charts its series palette.
- **Primary is split into a fill and an ink.** It was `#74ade8` under dark text until
  you asked for white text on the primary button and chose the split from three
  pictures.
  - Primary is the fill `#2076c9` under white text (4.67:1).
  - `--primary-ink` and the ring keep `#74ade8` for what is drawn on the page's own
    ground: links, the current item and its tint (6.39:1 over the sidebar), accent
    icons, a chart's leading line.
  - No one blue does both: white text needs a fill darker than any blue that reads as
    text on `#15181b`.
  - 76 classes in 37 files moved from `text-primary` and its tints to
    `(--primary-ink,var(--primary))`.
  - Borders, rings, strokes and the tints of a control's own state (a checked card, a
    slider's track) stay on the fill.
- Code is highlighted with one-dark-pro, and `body` has `dark:text-white`.
- **Light mode has the same roles**:
  - the page, cards and all that floats white; the sidebar and `--panel` on gray-50 of
    the same blue-tinted scale;
  - muted `#f3f4f6`, borders and secondary `#e5e7eb`, inputs `#d1d5db`;
  - primary and ring are dark's blue brought down to `#0f66ac`. It was near-black, so
    light had no accent: black buttons, a black chart line, a grey current item. You
    kept the blue after seeing it beside the black;
  - the fault red is `#c1253b` (5.6:1 on white; it was `#ef4444`, 3.8:1);
  - the chart series are dark's five hues at a lightness that holds 3.7:1 on white
    (`chart-1` was the fault red).
- **The planes were measured and left**: a panel is 1.04:1 off the page in light and
  1.03:1 in dark, a border 1.24:1 in both.
- **A hovered primary button** (and a link badge) no longer fades to `primary/80`,
  which left white text at 3.96:1 in light.
  - It mixes 15% of black into the primary, so the fill darkens under its white text
    in both themes (8.25:1 in light, 6.66:1 in dark).
  - The 19 examples that set `hover:bg-primary/80` (one `/90`) on a default `Button`
    have lost that class, so they take the primitive's hover.
- The registry's `theme` item ships these.
- Examples that set `bg-background` inside a card show as a darker inset.
- The page and the cells are neutral greys under blue-tinted cards; before, the page
  and the sidebar were one plane, `#0f1114`.

## Radius: a ladder of its own, 4 to 16px

- **The ladder**:
  - `sm` 4px: kbd, command items;
  - `md` 6px: menu items, small buttons;
  - `lg` 8px: buttons, fields, menus;
  - `xl` 10px: cards, dialogs, the command frame, the drawer's edge;
  - `2xl` 12px: toasts;
  - `3xl` 14px;
  - `4xl` 16px: badges, a pill at their 20px height.
- None follows `--radius` (4px), which stays in `:root` for shadcn components
  installed from elsewhere.
- `rounded-full` and explicit values in examples are untouched.
- The `theme` item carries the ladder.
- The ladder sits in `@theme static`, so the utilities read `var(--radius-*)`.

The **Radius** tab (`/radius`):

- It lists every token with what uses it, a slider each, and the parts of `ui/*` drawn
  with them.
- A change shows on the whole site in that browser (localStorage, a dot on the tab
  while it differs) until Reset.
- It prints the lines to paste into `globals.css`.

Its **Components** tab sets 34 components' radius on its own:

- The components: button, small controls, input, select, toggle, tabs, badge, kbd,
  card, dialog, drawer, popover, table frame, code block, accordion, empty, choice
  card, menu, menu item, command, tooltip, toast, calendar day, the floating sidebar,
  the inset page, sidebar items…
- Each takes a step, none, full or its own px.
- The classes in `ui/*` read a variable with the step as fallback, e.g.
  `rounded-(--card-radius,var(--radius-xl))`, so with nothing set they draw the
  default and an item installed on its own still works.
- `src/docs/radius-components.ts` lists them with their default; `bun run
  check:radius` fails when it and `ui/*` disagree.
- Your chosen defaults are the fallbacks:
  - cards and the drawer square;
  - popovers, menus and tooltips `sm`;
  - dialogs, the command frame, alerts and items `md`;
  - toasts and the inset page `lg`;
  - the table frame 0px.
- Still fixed, being small geometry: the checkbox box, tooltip and navigation-menu
  arrows, chart legend swatches, the resizable grip, the toast close button, the
  alert-dialog and item media.

## Brand and logo

- Every name a reader sees is "Quadra shadcn", and sample addresses use
  `quadra-shadcn` (`example@quadra-shadcn.com`, `{slug}.quadra-shadcn.app`).
- The logo is drawn as if still on the artboard (you picked 1 and 9 of ten sketches):
  - the mark is a Q inked three quarters round its dashed construction circle, with
    crosshairs, anchors and a handle;
  - the lockup sets "Quadra/shadcn" on cap, x-height and baseline guides with a
    selection and a text cursor;
  - guides are blue (`#2563eb`, `#74ade8` in dark).
- Files:
  - `public/assets/logo/logo-icon-black.svg` and `-white.svg`: the mark;
  - `logo-black.svg` and `logo-white.svg`: the lockup (README);
  - `theme-logo.svg`: the mark on a yellow disc;
  - `src/assets/logo/logo.tsx`: the lockup;
  - animated-beam-01/03's `QuadraIcon`;
  - `public/favicon.svg`: a heavier Q that follows the tab's light or dark.
- The five auth blocks (login, register, forgot password, 2FA, verify email) sit
  on a 20px dot grid of the text colour at 18%, on `muted` in light and the page
  colour in dark (you picked B of three).

## Images

- Every image the components and blocks show is in `public/assets`, except
  rating-02's emoji, which load from raw.githubusercontent.com (Microsoft's
  fluentui-emoji repository). `public/assets/SOURCES.md` names the source of each
  file: Unsplash photos, Fluent Emoji 3D (avatars, the 3D illustrations), flag-icons,
  Simple Icons' GitHub mark, and brand icons and placeholder logos drawn here.
  Paths and sizes are the ones the code already used.
- **Still remote**: the fonts (Google Sans, and Instrument Serif in two blocks)
  load from Google Fonts. empty-state-02 shows an invite URL as text, and the
  site-only `.highlight-marker` style points at svgbox.net, but nothing uses it.

## Table and Data Table

Added under Components (at the end of `src/docs/registry.ts`), built only from
`ui/*`, lucide and, for Data Table, `@tanstack/react-table` and `@dnd-kit`.

- **Table** (6): basic with a caption, a totals footer, status badges, a row
  actions menu, selectable rows, a table flush in a card.
- **Data Table** (1):
  - columns from data, sorting (the icon at the column's right edge), a filter with
    paging;
  - row selection counted in the pager bar, column visibility;
  - columns moved by dragging their header, or from the keyboard by a grip shown on
    focus, with `@dnd-kit`;
  - row actions, and status badges whose dot pings;
  - it sits in `TableFrame`, a bordered frame whose corners are `--table-radius`: a
    40px filled bar above the header, a 32px header and one-line 32px rows, a 40px
    pager bar below, every control in the bars `sm`;
  - its columns are ruled apart and the tick column is centred.

## The default layout: `dashboard-01`

The layout and style of the DevOps and Kubernetes examples, as a block an app
installs and an agent starts from (`public/llms.txt`, "Default layout and style",
written in `scripts/llms.ts`).

**The files**

- `frame.tsx`: `<Frame>`, the sidebar with folding sections and a rail and the 48px
  header with the breadcrumb, around a page. A block that is one page (`settings-01`,
  `settings-02`, the page parts) previews inside it.
- `page.tsx`: one page of each kind in the frame, switched by state:
  - an overview of cells;
  - a services list as tall as the window, with create and edit in a sheet, delete
    after a confirmation, and a service opening in a wider sheet with tabs;
  - an empty page.
- `panel.tsx`:
  - the parts: `PageTitle`, `Panel`, `Cells`, `Cell`, `Stat`, `Facts`, `Rows`, `Row`,
    `Blank`, `PageTabs`, `TabHead`, `Fill`, `Pane`;
  - the tone map (`toneDot`, `toneTint`) with `StatusBadge`, `UsageBar`, `barTone`,
    `Ratio`, `ShareBar`;
  - the classes `figure`, `figureWrap`, `rowLink`, `textLink`, `clip`, `snippet`,
    `chart`, `split`, `selectedRow`;
  - the class strings the parts are made of (`panel`, `joined`, `cell`, `head`,
    `foot`, `pageTabs`, `tabBody`), which the settings blocks and older pages still
    pass themselves.
- `resource-table.tsx`: `ResourceTable` (search, filters, sort, paging; `onOpen` is
  optional), and the pieces it is made of for a list the server pages: `ListFrame`,
  `ListSearch`, `SortHeader`, `ActionsHead`, `RowActions`, `RowAction`.
- `sheets.tsx`: `FormSheet` with `FieldRow`, `SideSheet`, `SheetTabs`,
  `ConfirmDialog`.
- The examples' frames (`src/routes/examples/devops.tsx`, `k8s.tsx`) repeat the
  block's sidebar and header with router links; a change to one goes to all three.
- Not in the block: the ⌘K palette. IAM is still on its older frame.

**Tables**

- Your rule: a table differs from the data table only in having no toolbar, no
  sorting and no footer bar.
- So the data table's look moved into `ui/table.tsx` itself: a 32px muted header that
  ignores the row hover, one-line 32px rows, columns ruled apart, and the page colour
  under the table and its frame (the header is translucent, so a Card under it had
  tinted it).
- The copies of that style went from `ResourceTable`, `data-table-01`, the DevOps
  services table, `/radius` and IAM, and the six Table examples sit in a `TableFrame`.
- This changes `public/r/table.json`, so every table in an app that updates it.
- Kept on purpose: 16px at the two edges of a table inside a panel cell (DevOps
  on-call, Kubernetes overview), to line up with the cell's head, and the row padding
  of IAM's two-line rows.

**Settings** (`settings-01`, `settings-02`)

- One settings page for this layout, previewed inside `<Frame>`:
  `settings-01/settings.tsx`, which `settings-02` imports with `layout="sidebar"`.
  Each registry item brings it, `panel.tsx` and `frame.tsx` along.
- It is the one page that does not run edge to edge. That was your call, in steps:
  - you picked "setting rows" of five layouts and asked for a search;
  - full-width rows put a label about 1100px from its control at 1920, and anchoring
    them left emptied the right of the page;
  - so you asked for the content centred with padding, the title still full width,
    the sections as tabs and as a list at the left, and kept both;
  - one section to a page, because real settings are too many to scroll.
- The side margins are accepted but sized from the row: a row reads well up to 864px
  (512 for the text, 32, 288 for the control), so the card is 864px wide.
- The search lists matches from every section, and opening a section leaves it.
- Each section has its title over its card (name, one line about it, its action at
  the right), which you proposed to tie the page to its title.
- The content under that title is the structure you then gave with a screenshot:
  - each group of settings in a card of the panel's kind, its name in a 32px head;
  - one setting to a line, its name and description at the left and its control at
    the right.
- Measured against the screenshot:
  - the groups are cells of one card (panel colour under heads on the card colour, 1px
    of border between two groups);
  - the settings are 12px apart and not ruled;
  - the description is `text-xs`.
- "One setting to a line" ended the two columns of rows a card took from a 1536px
  page, so the column is 864px at any width: 416px of page at each side on a 1920
  screen with tabs.
- Members and API keys follow the same shape, their table in a group's cell under a
  head ("People", "Keys").
- Deleting the workspace is Workspace's last group: alone it was a page of one row.

**The Card examples**

- The first three Card examples were still the kit's old cards (a blue welcome card
  with 3D art, tinted badges, icons in circles) when the layout moved to
  `dashboard-01`; you noticed.
- They now show the layout's own parts, standalone and in one file each:
  - `card-01`: a card with the 32px header and a footer (service health);
  - `card-02`: a ranked list with thin bars (error budget);
  - `card-03`: the row of statistics.
- `card-04` and `card-05` were already neutral and stay.
- `ui/card.tsx` is unchanged: the look comes from class names, as in `panel.tsx`.
- Left as they are: 23 other examples that use the same tinted badge or icon circle,
  and the two images the old cards used (`backgrounds/welcome-bg-1.png`,
  `stats-01.webp`).

**The DevOps example's colours**

- It follows the colour rule in `panel.tsx` since you asked: health, deploy status and
  severity are `StatusBadge`s on the block's tones (`healthTone`, `severityTone` in
  `data.ts`).
- A healthy dot, a good change, a passed stage and a resolved entry are neutral;
  faults are `destructive`.
- The coloured HTTP methods and the environment dot in the header are gone: neither
  is a health state, and the Kubernetes frame has no such dot.
- Warning *text* (log level, availability under its SLO, a cost increase) is amber-600
  in light mode and amber-500 in dark, as amber-500 on white is about 2:1; dots and
  bars stay amber-500.
- Not done: its figures are not all `font-mono text-xs` yet.
- Since the tone map (below), its badges are tinted and a healthy one is green: they
  are the block's `StatusBadge`.

## Defaults taken from an app built on the kit

- You pointed at an admin app of yours that is built on the kit and asked that an
  agent using the kit should, by default, produce screens as close to it as possible,
  and that a user can still change them.
- The app had copied the kit and then decided more: its own notes list each decision.
- What follows is what moved into the kit, so the default is now that app's look, and
  what did not.

**Two rules of the kit are reversed**, because the app decided them later and the
other way:

- "Colour marks only what is not healthy" is now "every state has its colour, from one
  tone map".
  - A status is a tinted badge (ground and text in the tone's colour) with a dot and a
    label.
  - The tones: `ok` emerald, `warn` amber, `bad` the fault red, `info` the primary's
    ink (it was sky-500), `idle` outlined grey, and a new `severe`, filled red.
  - `toneDot` and `toneTint` in the block's `panel.tsx` are the map; `RowAction` takes
    the same colours.
  - `UsageBar` and `Ratio` did not change: a measure is not a state.
  - To go back to quiet healthy states, give `ok` the classes of `idle`.
- "A link reads `--primary-ink`" is now "a link is the text colour on a hairline".
  - It is `Button variant="link"`, and the block's `textLink` and `rowLink`.
  - The ink still marks the current item, the `info` tone and a chart's leading line.

**Primitives** (`src/components/ui`), each the app's own change, at the root:

- `table`:
  - the first and last cell are 16px from the edge, in line with a page title or a
    card header;
  - borders are on the cells (`border-separate`), so a sticky header and a pinned
    column keep their rules;
  - the last row keeps its rule; the header is opaque (`--table-head`); a row is
    `group/row`;
  - the settings blocks' 16px inset and two examples' own copies of it are gone;
  - the toolbars that sat at 8px (data-table-01, DevOps services and logs, /radius)
    are at 16px.
- Motion:
  - no popup scales any more: menus, selects, dialogs, popovers, tooltips, hover
    cards, the combobox, autocomplete and multi-select lists fade and rise 4px over
    200ms on one curve (`--ease-out`, `cubic-bezier(0.22, 1, 0.36, 1)`, in the theme
    with a 150ms default);
  - `transition-all` is gone from `ui/*`;
  - the sidebar collapses without animating its width, and a progress bar does not
    animate its width;
  - the app has no alert dialog, context menu, hover card, menubar, popover,
    autocomplete, multi-select, navigation menu, accordion, toggle or OTP field:
    those got the same rule here, by the same reasoning, without an example to copy.
- `button`: the `link` variant; `xs` and `sm` are 12px text with their icons at
  stroke 2.
- `switch` (18 by 32px, only its colour transitions), `checkbox` and `radio-group`
  follow a disabled `<fieldset>` through the new hook `use-fieldset-disabled`.
- `scroll-area` wraps its children in the content part, so the thumb follows a list
  that grows.
- `empty`, and the shortcuts of `command`, `context-menu`, `dropdown-menu` and
  `menubar`, lost their letter spacing.
- Radii nest, in the classes and in `src/docs/radius-components.ts`:
  - `--dialog-radius` falls back to `xl` (10px, was 6px);
  - `--menu-radius` to `lg` (8px, was 4px);
  - `--menu-item-radius` to `sm` (4px, was 6px).

**Theme** (`globals.css`, shipped by the `theme` item):

- `--table-head`, the motion variables and `color-scheme`.
- Two base rules the item now carries as `css`: lucide icons at stroke 1.5, and
  ligatures off, so `>=` reads as typed.
- The app's fonts, which this site does not use: `--font-sans` Inter and
  `--font-mono` JetBrains Mono, with the two `@fontsource-variable` packages as its
  dependencies (written in `scripts/build-registry.ts`, as they are not in
  `globals.css`).
- An app imports the fonts once; without them the stacks fall back to the system's
  fonts.

**The block** grew the app's page parts (see the list above):

- The frame: the sidebar header is 47px over its separator and its last band 40px, so
  the page header's rule and a list's foot rule run on through the sidebar. The
  DevOps and Kubernetes frames got the same two lines.
- A list:
  - its action moved from the page title to the right of the list's toolbar;
  - a column sorts when its header is a string and it has a value, in three steps
    (up, down, as given);
  - the count is at the foot's left, and the pager shows only past one page of 50;
  - the count's plural follows the noun ("entries").
- A record's tabs are one part, `SheetTabs` (in `sheets.tsx`):
  - the strip, each tab's head and the rule over its panel were classes to repeat by
    hand;
  - the one sheet that did not repeat them (Kubernetes) came out with a taller strip.
- `pageTabs` lost its `h-9`, which never applied: a `TabsList` is 32px in a horizontal
  `Tabs`, in the app as here, and the guide said 36px.
- A list read entry by entry (a log, an audit trail) is `split` around a
  `ResourceTable` with `selected` and a `Pane`.
- Long text in a cell is `clip`; a log or a command to read is `snippet`.

**`public/llms.txt`** (`LAYOUT` in `scripts/llms.ts`) is rules first:

- Bullets under "Use the parts as they are", "A screen", "The card panel", "Tabs",
  "Lists", "Sheets and dialogs", "Forms", "States and colour" and "Text".
- Then the table of which part makes which screen, the parts with their props,
  settings, and "Changing the defaults", the one place a size is named.
- The rules say how content is presented and state no size: your decision, after the
  first version described the layout in prose with its pixels.
- The presentation rules are read off the app:
  - of its 37 rows of cells one has columns (the overview), and 21 are the last row
    and grow;
  - every tab with a panel starts with a title and one line;
  - a sheet's content is laid out as a page's.
- What the rules would have needed a class for went into the block:
  - `PageTabs`: the strip, a tab's head and the rule over its body, on a page and in
    a sheet;
  - `FieldRow` and the field spacing of a `FormSheet`;
  - an Alert as a row of a `Panel`.
- The size of a sheet, a dialog or a drawer is the primitive's `size`, by what it
  holds (see "The size of what opens over a page" below).
- The named sizes of a control (`size="sm"`, `size="xs"`) stay in the rules: your
  decision, as they are the primitive's own words and both test agents followed them.
- A last section, "Writing for people", asks an agent for bullets before prose in
  what it writes for a person to act on: your rule, which `AGENTS.md` states for this
  repository.

**The size of what opens over a page** (your decision)

- It depends on the content, so an agent chooses it; it is never a width class.
- `DialogContent`, `SheetContent` and `DrawerContent` take `size`:
  - three standard sizes, `small`, `medium` and `large`;
  - or a size of its own: a number of px (`size={400}`) or any CSS length
    (`size="80vw"`).
- The three sizes, set at the top of each primitive:
  - dialog: 384, 512 and 672px (`small` is the width it had);
  - sheet: 512, 672 and 896px, the block's former `default`, `wide` and `page`;
  - drawer: 384, 512 and 672px (`small` is the width a side drawer had).
- What `size` measures:
  - the width of a dialog, and of a sheet or a drawer at the left or the right;
  - the height of a sheet or a drawer at the top or the bottom.
- In a window narrower than the size, a dialog keeps its margin and a side sheet is
  the window's width.
- Without `size`:
  - a dialog is `small`;
  - a `SheetContent` keeps its narrow 384px default and a drawer its own, so the
    examples that set no size did not change;
  - the block's `SideSheet` and `FormSheet` are `small`.
- The block's `widths` map is gone; `FormSheet`'s `wide` is now `size`.
- Not done: the examples that still size a dialog or a sheet with a `max-w-*` class
  (they keep working, as the class overrides the size).

**Tried by agents**

- First, an agent given only `public/llms.txt` and the block built a job scheduler's
  admin (an overview, two lists, a form, a record, a confirmation).
  - Its screens came out on the layout.
  - Its report listed where the guide said two things or nothing, and those places
    were rewritten: what an app edits in `frame.tsx`; a tab that is a list against a
    tab with a table; a record against a read-only view, and the dialog's widths; the
    reading pane; a row's click against the name's button; the tone of pause and
    resume; dates and empty values; fixed sample data under SSR.
- Then a second agent built a certificate manager from the rules alone.
  - It typed two size classes, both because a rule told it to (`lg:col-span-2`, and
    mono text that wraps); those are now `Cell`'s `span` and `figureWrap`.
  - It found the block's own sample typing sizes the rules forbid, which went into
    parts as well: the chart's height (`chart`), the rows of a list in a cell (`Rows`,
    `Row`, `ShareBar`), a filter's width (the list's toolbar), the layout of a sheet's
    description (the sheet).
  - Its screens were on the layout; the two that were not (a chart with no height, a
    list in a tab that did not fill the page) are those gaps.
- Worth repeating after any larger change to `LAYOUT`.

**The parts are blocks too**

- A category "Page Parts": `panel-01`, `resource-table-01`, `page-tabs-01`,
  `sheet-tabs-01`, `form-sheet-01`, `reading-pane-01` and `confirm-dialog-01`, each
  the part alone on a page in the frame.
- They hold no copy of a part: their `page.tsx` imports it from `dashboard-01`.
- The registry build adds the files a block imports, so
  `shadcn add @quadra-shadcn/form-sheet-01` brings the sheet, the list and the frame
  it is shown in.
- Before, the parts were only files of `dashboard-01`, and so not to be seen under
  Blocks.
- A block's and a block category's description is one sentence, with what it shows
  as `points` in `src/docs/blocks.ts`: the docs list them as bullets, and the
  registry appends them to the item's description.

**Not taken, on purpose**

- The app's fonts for this site: the docs and the previews stay in Google Sans, loaded
  from Google, so a preview here and the same block in an app with the theme differ in
  their typeface. Yours to decide: bundle Inter and JetBrains Mono here too.
- What belongs to the product: its mark, its 2px line at the edge of a row that
  carries a decision, its severity bar, its permission checks and data hooks.
- A global `a` rule for the hairline link: the docs site's own navigation would take
  it. The link style is a class and a button variant instead.
- Dragging a list's column heads to move them. `data-table-01` still shows it.
- A select as a wrapper with `value` and `onChange` (the app's `SelectBox`) and the
  select with a search in its popup: the kit's `Select` and `Combobox` do both.

**Not done yet**

- DevOps Services keeps its checkbox column, its "…" menu and its own table, and the
  DevOps pages their own sheets and dialogs. The layout now says icon buttons, a
  checkbox column only with a bulk action, and the block's `FormSheet`.
- The Kubernetes rows still open their sheet with a click anywhere on the row
  (`onOpen`), where the layout now says the name is a `rowLink` button and `onOpen`
  is for a reading pane. The rest of Kubernetes was moved:
  - the lists: full-height pages, headers that sort by themselves, and a pod's menu
    as three `RowAction`s;
  - the resource sheet, which was its own (672px, the tab strip in a padded row 49px
    high, fields in a `<dl>` grid, bordered boxes): it is now the block's `SideSheet`
    with `SheetTabs`, every tab a card panel.
- The sheets of DevOps Infrastructure and of IAM Audit and Groups (no tabs) are still
  built from `ui/sheet` with padded content, not from `SideSheet` and a `Panel`.
- The DevOps pages with tabs (Service, Metrics, Incidents, Settings) have a 32px
  strip of their own (`border-b bg-card px-2`, starting 8px in) and not `pageTabs`.
- The IAM example is still not on the default layout.
- `body` still has `dark:text-white`, so the docs site's text in dark is white while
  an app with the theme reads `--foreground` (`#dce0e5`).

## Sidebars

Each is one `page.tsx` on `ui/sidebar`, lucide and local avatars.

| Block | Variant / collapse | What it shows |
| --- | --- | --- |
| `sidebar-inset` | inset, to icons (tooltips) | a CRM with the page, a skeleton, as a rounded card; workspace switcher, search, counts, sections that fold away, a list that fades out under the footer, the user's menu with status and dark mode |
| `sidebar-bordered` | default (a border on the right), to icons (tooltips) | the same CRM sidebar with the Quadra shadcn logo and the toggle at the top set apart by a separator that runs to the border, and only the user's menu at the foot, opening to the right; the page a skeleton |
| `sidebar-sections` | default, slides away, rail | sections that open on their own, icons, counts, the active item in the primary colour, a user menu; its line runs through the middle of the section icon |
| `sidebar-branches` | default, slides away, rail | lists hang off their section on curved branches (a line from the middle of the section icon, a rounded elbow into each item), counts on the right, the active item on a muted background |
| `sidebar-projects` | default, slides away, rail | lettered project tiles whose views hang off them on square branches, each view with an icon and an optional count |

- On phones `ui/sidebar` drops `<Sidebar>`'s className (the sheet's root has no
  element), so a block that wants its own background or variables there wraps the
  sidebar's content in a div that carries them; none does now, the sidebar's colour
  being the theme's. Not passed on to the sheet's panel in the primitive: the docs
  sidebar's className is its desktop layout.
- To decide: whether picking an item on a phone should close the Sheet
  (shadcn's demos leave it open; so do these).

## The registry

- `bun run registry` writes `registry.json` from the code and runs `shadcn build`
  into `public/r` (484 items: ui files, the hooks, the components, the blocks and an
  optional `theme`); `bun run build` runs it first.
- `public/r/registry.json`, the index `shadcn search` and `llms.txt` point at, is
  committed with the items (`.gitignore` names only the root `registry.json`; before,
  its pattern left the index out too).
- **It is served from GitHub**, as there is no site:
  - items are read raw from
    `https://raw.githubusercontent.com/vnStrawHat/quadra-shadcn/main/public/r/<name>.json`;
  - the images they show come from `…/main/public/assets/…` on the same host, which
    serves SVG, WebP, JPEG and PNG with their image types;
  - a push shows within about 5 minutes (raw's cache);
  - so `public/r` is committed: run `bun run registry` and commit it with any change
    to a component;
  - `VITE_REGISTRY_URL` points it elsewhere, e.g. `http://localhost:3100` to try it
    before pushing.
- Install with `bunx --bun shadcn@latest add <url>`; the code sheet prints the command.
- **Dependencies come from the imports**:
  - an imported ui file or hook is a dependency on this registry's item, by URL;
  - other imported files join the item;
  - packages are pinned at `package.json`'s versions;
  - an import that does not resolve stops the build; the graph has no cycles.
- Items whose code uses the marquee animations carry their keyframes and
  `animate-*` values.
- The `theme` item carries the colours and radius ladder; installing it replaces the
  app's colours, so nothing depends on it.
- Blocks install to `components/quadra-shadcn/blocks/<block>/`.
- An app that already has shadcn's own `button.tsx` (or any ui file of the same
  name) is asked whether to overwrite it.
- Not shipped: the Google Sans font.
- Proved from `http://localhost:3100` in a new Vite app with a components.json
  and `cn`: `theme`, command-01, avatar-01 and a block installed, and the app
  built with `tsc` and `vite build`, with no cmdk or Radix in its lockfile.
- Not yet proved from GitHub (it needs the repository pushed).

## What was checked

- Every category page renders in headless Chrome with no console errors, and
  every preview draws something.
- A click on the first trigger of every component (dialogs, menus, popovers,
  selects…) opens it, logs nothing, and Escape closes it; context menus on
  right-click, autocompletes on typing.
- Every image loads from `public/assets`, and nothing is requested outside the
  site but the fonts and rating-02's emoji.
- Every block preview renders with no console errors at 1440 and 390 px wide (the
  seven page-parts blocks at 1440 only).
- The sidebars: the phone Sheet, menus inside it, Ctrl+B, the rail, icon-mode
  tooltips, the filters, light and dark.
- In the examples every page loads with no console errors; the IAM invite, ⌘K,
  audit sheet and MFA set-up, and the DevOps deployment, scale popover, live tail,
  context menu and postmortem were clicked through.

Not checked:

- Phone widths of the component pages and examples.
- The production build in a browser (it builds and serves every route).

Known: the first `bun run dev` after Vite's cache is cleared can log one "Invalid
hook call" while Vite re-bundles a dependency; a reload clears it.
