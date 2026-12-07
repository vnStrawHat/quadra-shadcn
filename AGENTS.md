# Quadra shadcn: notes for AI agents

shadcn/ui components and blocks on Base UI, Tailwind CSS 4 and React 19, with a docs
site on TanStack Start, example apps, and a shadcn registry served raw from
GitHub (`public/r`). Bun is the package manager and runner; never npm or pnpm.

`NOTES-FOR-REVIEW.md` holds the design decisions (dark mode, radius ladder, registry,
known issues). `public/llms.txt` is the guide for agents in apps that *use* the
registry; it is generated, so change `scripts/llms.ts` instead.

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
`VITE_REGISTRY_URL` set (grep `public/r` for `localhost`).

## Where things are

| Path | What |
| --- | --- |
| `src/components/ui/*.tsx` | The primitives. One line each in `scripts/ui-descriptions.ts` (the build fails without it) |
| `src/components/quadra-shadcn/<category>/<category>-NN.tsx` | The examples, listed in `src/docs/registry.ts` |
| `src/components/quadra-shadcn/blocks/<block>/` | The blocks, listed in `src/docs/blocks.ts` |
| `src/examples/<app>`, `src/routes/examples/<app>` | The example apps: mock data, then pages |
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
- **Git.** Commit only when asked; never push or add a remote without being asked.
  Messages follow [Conventional Commits](https://www.conventionalcommits.org):
  `type(scope): summary`, with type one of `feat`, `fix`, `docs`, `style`, `refactor`,
  `perf`, `test`, `build`, `ci`, `chore`, `revert`, and `!` or a `BREAKING CHANGE:`
  footer for breaking changes, e.g. `feat(registry): rename the namespace to @quadra-shadcn`.
