# Quadra shadcn: notes for AI agents

shadcn/ui components and blocks on Base UI, Tailwind CSS 4 and React 19, with a docs
site on TanStack Start, example apps, and a shadcn registry served raw from
GitHub (`public/r`). Bun is the package manager and runner; never npm or pnpm.

`NOTES-FOR-REVIEW.md` holds the design decisions (dark mode, radius ladder, registry,
known issues). `public/llms.txt` is the guide for agents in apps that *use* the
registry; it is generated, so change `scripts/llms.ts` instead. Its "Default layout and
style" section is the layout every app screen here follows: read it before building or
changing an example app or a dashboard block.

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

Run all of them before a commit. `public/r` and `public/llms.txt` are committed, as
`shadcn add` reads them from GitHub: after any change to a component, run
`bun run registry` and commit the result. Never commit a registry built with
`VITE_REGISTRY_URL` set (grep `public/r` for `localhost`). `public/r/registry.json`, the
index `shadcn search` reads, is committed too; only the root `registry.json` is ignored.

## Where things are

| Path | What |
| --- | --- |
| `src/components/ui/*.tsx` | The primitives. One line each in `scripts/ui-descriptions.ts` (the build fails without it) |
| `src/components/quadra-shadcn/<category>/<category>-NN.tsx` | The examples, listed in `src/docs/registry.ts` |
| `src/components/quadra-shadcn/blocks/<block>/` | The blocks, listed in `src/docs/blocks.ts` |
| `src/components/quadra-shadcn/blocks/dashboard-01/` | The default layout: the frame (`frame.tsx`), two pages in it (`page.tsx`), the page parts (`panel.tsx`) and the table (`resource-table.tsx`) |
| `src/examples/<app>`, `src/routes/examples/<app>` | The example apps: mock data, then pages. DevOps and Kubernetes are on the default layout; IAM is not yet |
| `src/docs`, `src/routes/docs*` | The docs site |
| `src/styles/globals.css` | Theme tokens, light and `.dark`, the radius ladder |
| `public/assets` | Images; `SOURCES.md` records where each came from |
| `scripts/build-registry.ts` | Builds the registry; dependencies come from imports |

## Rules

- **Fix at the root.** A bug or missing state in a primitive is fixed in
  `src/components/ui`, never patched in the example or app that met it. Then run the
  registry.
- **Base UI, not Radix.** Compose with the `render` prop, never `asChild`. Style states
  with `data-open`, `data-checked`, `data-highlighted`, `data-disabled`,
  `data-popup-open`, `data-panel-open`, `data-active`, not `data-[state=…]`.
- **Default layout.** An app screen (an example app, a dashboard block) is the
  `dashboard-01` frame: a bordered 224px sidebar that collapses to a 48px rail, a 48px
  header, and pages that run edge to edge as a `PageTitle` over one `panel` of ruled
  `cell`s or a `ResourceTable` of 32px rows. Import the parts from the block's folder;
  never copy them into an example. No padded pages of separate rounded cards. The one
  exception is a settings page (`settings-01` with tabs, `settings-02` with a list at
  the left): its title runs the width, then one section to a page in a centred 864px
  column: the section's title and description, then its groups of settings as one
  card in the panel's style, each group under a 32px `head` with its name, one setting
  to a line with its control at the right.
- **Colour marks only what is not healthy.** Healthy dots and bars are neutral
  (`StatusBadge`, `UsageBar`, `Ratio`), faults are `text-destructive` or `bg-destructive`,
  warnings amber-500; names, versions and figures are `font-mono text-xs`. A chart leads
  with `var(--primary-ink, var(--primary))` beside a `var(--muted-foreground)` line.
- **Primary is a fill; `--primary-ink` is the same blue as ink.** `bg-primary` always
  carries white text (`text-primary-foreground`). A link, a current item and its tint,
  an accent icon or a chart's leading line is drawn on the page's own ground, so it
  reads `--primary-ink` with primary as the fallback:
  `text-(--primary-ink,var(--primary))`, `bg-(--primary-ink,var(--primary))/10`. Never
  `text-primary`: in dark the fill is too deep to read as text.
- **The layout is documented twice.** A change to the frame, the page parts or these
  colour rules goes into the block, into `LAYOUT` in `scripts/llms.ts`, and into the
  DevOps and Kubernetes frames (`src/routes/examples/devops.tsx`, `k8s.tsx`), which
  repeat the block's sidebar and header with router links.
- **Sizes and radius.** Controls are h-8 (sm h-7), body text-sm, card padding p-4. A
  primitive's corners read its own variable with the ladder step as fallback, e.g.
  `rounded-(--card-radius,var(--radius-xl))`; a new one goes in
  `src/docs/radius-components.ts` too, or `check:radius` fails.
- **Adding an example**: the file, then its entry in `src/docs/registry.ts`. Adding a
  block: its folder, its entry in `src/docs/blocks.ts`, and the count in
  `scripts/check-blocks.ts`.
- **Images** go in `public/assets` with a line in `SOURCES.md` (source and licence),
  referenced as `/assets/…`; the registry build points them at GitHub.
- **Example apps** use fixed mock data: no `Math.random()`, `Date.now()` or unseeded
  faker while rendering, or server and browser render differently.
- **Style.** New code: no semicolons, double quotes, `Array<T>`; eslint covers the docs
  and example apps. The files under `src/components` keep the style they have.
- **Line endings** are LF everywhere, set by `.gitattributes` whatever `core.autocrlf`
  says. Never write CRLF: the registry embeds the sources, so it would leak into `public/r`.
- **Brand.** The product is "Quadra shadcn"; don't describe it as derived from or
  compared with other kits. The one credit is in README.
- **A decision comes with pictures.** Before asking the user to decide anything that
  can be seen (a colour, a state, a layout, keeping or reverting a change), send
  high-resolution images that set the cases side by side: before and after, or each
  option, built or not. Label each case on the image, put any measured figure under it
  (a contrast ratio, a size), crop close to the part that changes, then ask. The browser
  tool's own screenshots are too small to read on a phone: capture the running site
  with headless Chrome over the DevTools protocol at device scale 2 (4 for a single
  control), and show an option that is not built yet by injecting its style over the
  page. Keep the images out of the repository.
- **Git.** Commit only when asked; never push or add a remote without being asked.
  Messages follow [Conventional Commits](https://www.conventionalcommits.org):
  `type(scope): summary`, with type one of `feat`, `fix`, `docs`, `style`, `refactor`,
  `perf`, `test`, `build`, `ci`, `chore`, `revert`, and `!` or a `BREAKING CHANGE:`
  footer for breaking changes, e.g. `feat(registry): rename the namespace to @quadra-shadcn`.
