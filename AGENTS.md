# Quadra shadcn: notes for AI agents

- shadcn/ui components and blocks on Base UI, Tailwind CSS 4 and React 19, with a
  docs site on TanStack Start, example apps, and a shadcn registry served raw from
  GitHub (`public/r`).
- Bun is the package manager and runner; never npm or pnpm.
- `bun run verify` runs the types, the lint, every check and the build: run it before
  you finish, and fix what it reports.
- The build writes `public/r` and `public/llms.txt`, which are committed; never edit
  them by hand.
- Commit only when asked, as a Conventional Commit (`type(scope): summary`); never push
  or add a remote without being asked.

## What the checks cannot see

- **Fix at the root.** A bug or missing state in a primitive is fixed in
  `src/components/ui`, never patched in the example or app that met it.
- **Default layout.** An app screen (an example app, a dashboard block) is built from
  the parts of `src/components/quadra-shadcn/blocks/dashboard-01`, imported and never
  copied. Read "Default layout and style" in `public/llms.txt` before building or
  changing one: it says which part makes which screen.
- **A state has its colour, from the block's tone map.** A status is a `StatusBadge`,
  never colour alone; a measure (`UsageBar`, `Ratio`) is not a state; names, versions
  and figures are `figure`.
- **Primary is a fill.** `bg-primary` carries `text-primary-foreground`; what is drawn
  on the page's own ground reads `--primary-ink`.
- **A link is the primary's ink** (`textLink`, `rowLink`, `Button variant="link"`), on
  a hairline in text: what can be clicked in text is one colour.
- **One motion.** 150ms for hover and toggles, 200ms where something enters, on the
  theme's `--ease-out`.
- **A size is in a part, never in the guide.** `LAYOUT` in `scripts/llms.ts` (the
  source of `public/llms.txt`) says how content is presented; when a rule could only
  be followed by typing a number or a class, move that into the part. A new part also
  gets a block of its own in `page-parts`.
- **The layout is documented twice.** A change to the frame, the page parts or the
  colour rules goes into the block, into `LAYOUT`, and into the DevOps and Kubernetes
  frames (`src/routes/examples/devops.tsx`, `k8s.tsx`).
- **Images** go in `public/assets` with a line in `SOURCES.md` (source and licence).
- **Brand.** The product is "Quadra shadcn"; don't describe it as derived from or
  compared with other kits.
- **Bullets before prose** in whatever a person or an agent reads to act on.
- **A decision comes with pictures.** Before asking the user to decide anything that
  can be seen, send high-resolution images that set the cases side by side, labelled,
  and keep them out of the repository.
