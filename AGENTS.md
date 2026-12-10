# Quadra shadcn: notes for AI agents

- shadcn/ui components and blocks on Base UI, Tailwind CSS 4 and React 19, with a
  docs site on TanStack Start, example apps, and a shadcn registry served raw from
  GitHub (`public/r`).
- Bun is the package manager and runner; never npm or pnpm.
- `NOTES-FOR-REVIEW.md` holds the design decisions (dark mode, radius ladder,
  registry, known issues).
- `public/llms.txt` is the guide for agents in apps that *use* the registry; it is
  generated, so change `scripts/llms.ts` instead.
- Its "Default layout and style" section is the layout every app screen here follows:
  read it before building or changing an example app or a dashboard block.

## Commands

```sh
bun run dev                # http://localhost:3100
bun run registry           # writes registry.json, public/r and public/llms.txt
bun run check              # types
bun run lint
bun run check:components   # src/docs/registry.ts against the files and public/assets
bun run check:blocks       # src/docs/blocks.ts against the block folders
bun run check:radius       # src/docs/radius-components.ts against ui/*
bun run build              # registry, then the site
```

- Run all of them before a commit.
- CI (`.github/workflows/ci.yml`) runs them on each push to `main` and each pull
  request, and fails when `public/r` or `public/llms.txt` is not what the code builds.
- `public/r` and `public/llms.txt` are committed, as `shadcn add` reads them from
  GitHub: after any change to a component, run `bun run registry` and commit the
  result.
- Never commit a registry built with `VITE_REGISTRY_URL` set (grep `public/r` for
  `localhost`).
- `public/r/registry.json`, the index `shadcn search` reads, is committed too; only
  the root `registry.json` is ignored.

## Where things are

| Path | What |
| --- | --- |
| `src/components/ui/*.tsx` | The primitives. One line each in `scripts/ui-descriptions.ts` (the build fails without it) |
| `src/components/quadra-shadcn/<category>/<category>-NN.tsx` | The examples, listed in `src/docs/registry.ts` |
| `src/components/quadra-shadcn/blocks/<block>/` | The blocks, listed in `src/docs/blocks.ts` |
| `src/components/quadra-shadcn/blocks/dashboard-01/` | The default layout: the frame (`frame.tsx`), the page parts and the tone map (`panel.tsx`), the list (`resource-table.tsx`), the sheets and the confirmation (`sheets.tsx`), and one page of each kind (`page.tsx`) |
| `src/components/quadra-shadcn/blocks/<part>-01/` | The page parts as blocks of their own (category `page-parts`): `panel-01`, `resource-table-01`, `page-tabs-01`, `sheet-tabs-01`, `form-sheet-01`, `reading-pane-01`, `confirm-dialog-01`. One `page.tsx` each, the part alone in the frame, importing it from `dashboard-01` |
| `src/examples/<app>`, `src/routes/examples/<app>` | The example apps: mock data, then pages. DevOps and Kubernetes are on the default layout; IAM is not yet |
| `src/docs`, `src/routes/docs*` | The docs site |
| `src/styles/globals.css` | Theme tokens, light and `.dark`, the radius ladder |
| `public/assets` | Images; `SOURCES.md` records where each came from |
| `scripts/build-registry.ts` | Builds the registry; dependencies come from imports |

## Rules

- **Fix at the root.** A bug or missing state in a primitive is fixed in
  `src/components/ui`, never patched in the example or app that met it. Then run the
  registry.
- **Base UI, not Radix.**
  - Compose with the `render` prop, never `asChild`.
  - Style states with `data-open`, `data-checked`, `data-highlighted`,
    `data-disabled`, `data-popup-open`, `data-panel-open`, `data-active`, not
    `data-[state=…]`.
- **Default layout.** An app screen (an example app, a dashboard block) is the
  `dashboard-01` frame:
  - a bordered 224px sidebar that collapses to a 48px rail, and a 48px header;
  - pages that run edge to edge as a `PageTitle` over one `Panel` of ruled `Cell`s or
    a `ResourceTable` of 32px rows, as tall as the window (`Fill`);
  - a list's action at the right of its toolbar, its rows' actions as `RowAction`s;
  - a form that creates or edits a record is a `FormSheet`;
  - a record is a `SideSheet` holding `SheetTabs`;
  - a destructive step is a `ConfirmDialog`;
  - a list read entry by entry is a `split` of the list and a `Pane`;
  - import the parts from the block's folder; never copy them into an example.
- **The card panel is the body of every screen**: on a page, under a tab and in a
  sheet alike.
  - What is not a list is a `Panel` of `Cells` and `Cell`s under 32px heads, facts as
    `Facts` in a `flush` cell.
  - No padded pages of separate rounded cards, no loose padded content or `<dl>` grid
    in a sheet, no bordered box around a group of facts. A log or code to read in a
    padded cell keeps its frame (`snippet`).
  - Content is one column, columns only on an overview.
  - Cells touch, with no gap between them.
  - Tabs are the block's `PageTabs` on a page and `SheetTabs` in a sheet, each tab
    starting with its head, never a `TabsList` styled by hand.
  - The one exception is a settings page (`settings-01` with tabs, `settings-02` with a
    list at the left):
    - its title runs the width, then one section to a page in a centred 864px column;
    - the section's title and description, then its groups of settings as one card in
      the panel's style;
    - each group under a 32px `head` with its name, one setting to a line with its
      control at the right.
- **Every state has its colour, from one tone map.**
  - A status is a `StatusBadge`: a tinted badge with a dot and a label. Never colour
    alone.
  - The tones: green for healthy, amber for a warning, red for a fault, the primary's
    ink for in progress, grey for idle, filled red for `severe` (`toneDot`, `toneTint`
    in the block's `panel.tsx`; row actions take the same tones).
  - A measure is not a state: `UsageBar` and `Ratio` stay neutral until a threshold.
  - Faults in text are `text-destructive`.
  - Names, versions and figures are `figure` (`font-mono text-xs`).
  - A chart leads with `var(--primary-ink, var(--primary))` beside a
    `var(--muted-foreground)` line.
- **Primary is a fill; `--primary-ink` is the same blue as ink.**
  - `bg-primary` always carries white text (`text-primary-foreground`).
  - A current item and its tint, the `info` tone, an accent icon or a chart's leading
    line is drawn on the page's own ground, so it reads `--primary-ink` with primary
    as the fallback: `text-(--primary-ink,var(--primary))`,
    `bg-(--primary-ink,var(--primary))/10`.
  - Never `text-primary`: in dark the fill is too deep to read as text.
- **A link is the text colour on a hairline**, not the primary:
  - `textLink`, or `Button variant="link"`;
  - the name that leads a table row is `rowLink`, underlined only on hover.
- **One motion.**
  - Only colour, opacity, shadow and position animate, on the theme's `--ease-out`:
    150ms for hover and toggles, 200ms where something enters.
  - Popups fade and rise 4px.
  - No `transition-all`, no `zoom-in-*`, no animated width or height in
    `src/components/ui`.
- **The layout is documented twice.**
  - `LAYOUT` in `scripts/llms.ts` is what makes an agent's first draft in another app
    look like the block, so it names every part and says where a default is changed.
  - A change to the frame, the page parts or these colour rules goes into the block,
    into `LAYOUT`, and into the DevOps and Kubernetes frames
    (`src/routes/examples/devops.tsx`, `k8s.tsx`), which repeat the block's sidebar
    and header with router links.
- **A size is in a part, never in the guide.**
  - `LAYOUT` is bullets that say how content is presented (one column, cells that
    touch, a tab's head first, where an action goes) and states no height, width,
    padding, gap or radius.
  - An agent gets the size by calling the part at its default.
  - When a rule could only be followed by typing a number or a class, move that into
    the part instead, as `PageTabs`, `FieldRow`, `Rows`, `chart` and an Alert in a
    `Panel` were.
  - A new part also gets a block of its own in `page-parts`, so it shows in the docs
    and installs alone.
  - What depends on its content (the size of a sheet, a dialog or a drawer) is the
    primitive's `size`: `small`, `medium` or `large`, each with a hint of when, or a
    size of its own (`size={400}`, `size="80vw"`) when none fits. Never a width class.
  - A named size of a control (`size="sm"` in a toolbar, `size="xs"` in a cell's
    head) stays in the guide: it is the primitive's own word, not a measure.
- **Sizes and radius.**
  - Controls are h-8 (sm h-7), body text-sm, card padding p-4.
  - A primitive's corners read its own variable with the ladder step as fallback, e.g.
    `rounded-(--card-radius,var(--radius-xl))`.
  - A new one goes in `src/docs/radius-components.ts` too, or `check:radius` fails.
  - Radii nest: a dialog is `xl`, a menu `lg` with `sm` items.
- **Adding an example**: the file, then its entry in `src/docs/registry.ts`.
- **Adding a block**:
  - its folder, its entry in `src/docs/blocks.ts`, and the count in
    `scripts/check-blocks.ts`;
  - a block's and a block category's `description` is one sentence;
  - what it shows goes in `points`, one to a bullet, which the docs list under it and
    the registry appends to the item's description.
- **Images** go in `public/assets` with a line in `SOURCES.md` (source and licence),
  referenced as `/assets/…`; the registry build points them at GitHub.
- **Example apps** use fixed mock data: no `Math.random()`, `Date.now()` or unseeded
  faker while rendering, or server and browser render differently.
- **Style.**
  - New code: no semicolons, double quotes, `Array<T>`; eslint covers the docs and
    example apps.
  - The files under `src/components` keep the style they have.
- **Line endings** are LF everywhere, set by `.gitattributes` whatever `core.autocrlf`
  says. Never write CRLF: the registry embeds the sources, so it would leak into
  `public/r`.
- **Bullets before prose.** Whatever a person or an agent reads to act on (a rule here
  or in `LAYOUT`, a block's or a category's description, a section of the docs or the
  README, a note in `NOTES-FOR-REVIEW.md`) is written as clear bullets, not as a
  paragraph:
  - one point to a bullet, said so it stands on its own;
  - a lead sentence only where the bullets need one, and no more than one;
  - a paragraph only for reasoning that does not split into points, and then short;
  - `public/llms.txt` asks the same of agents in apps that use the registry
    ("Writing for people", `WRITING` in `scripts/llms.ts`).
- **Brand.** The product is "Quadra shadcn"; don't describe it as derived from or
  compared with other kits. The one credit is in README.
- **A decision comes with pictures.** Before asking the user to decide anything that
  can be seen (a colour, a state, a layout, keeping or reverting a change), send
  high-resolution images that set the cases side by side, then ask:
  - the cases are before and after, or each option, built or not;
  - label each case on the image, and put any measured figure under it (a contrast
    ratio, a size);
  - crop close to the part that changes;
  - the browser tool's own screenshots are too small to read on a phone: capture the
    running site with headless Chrome over the DevTools protocol at device scale 2 (4
    for a single control);
  - show an option that is not built yet by injecting its style over the page;
  - keep the images out of the repository.
- **Git.**
  - Commit only when asked; never push or add a remote without being asked.
  - Messages follow [Conventional Commits](https://www.conventionalcommits.org):
    `type(scope): summary`, with type one of `feat`, `fix`, `docs`, `style`,
    `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
  - A breaking change takes `!` or a `BREAKING CHANGE:` footer, e.g.
    `feat(registry): rename the namespace to @quadra-shadcn`.
