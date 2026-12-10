<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/assets/logo/logo-white.svg">
    <img src="public/assets/logo/logo-black.svg" alt="Quadra shadcn" width="360">
  </picture>
</p>

# Quadra shadcn

shadcn/ui components and blocks for React and Tailwind CSS, on Base UI, with
lucide icons and Recharts, on TanStack Start, with a dark mode of its own.

```sh
bun install
bun run registry   # builds the shadcn registry into public/r (commit it)
bun run dev        # http://localhost:3100
```

- `/docs`: every component by category, each working, with its code and its
  install command.
- `/docs/blocks`: the blocks by category; `/preview/<block>` shows one alone.
  `dashboard-01` is the default layout for an app: the frame, its pages of ruled
  cells and its tables.
- `/examples/iam`: an IAM admin dashboard.
- `/examples/devops`: a DevOps console.
- `/examples/k8s`: a Kubernetes dashboard.

Any component, block or ui file installs into another app with the shadcn CLI,
straight from this repository:

```sh
bunx --bun shadcn@latest add https://raw.githubusercontent.com/vnStrawHat/quadra-shadcn/main/public/r/command-01.json
bunx --bun shadcn@latest add https://raw.githubusercontent.com/vnStrawHat/quadra-shadcn/main/public/r/theme.json   # optional: the same colours and radius
```

- `public/r` is committed: run `bun run registry` and commit it with any change to a
  component.
- To try the registry before pushing, build it with
  `VITE_REGISTRY_URL=http://localhost:3100` and install from the dev server.

## With AI agents

In an app, add the registry to `components.json` so the shadcn CLI and its MCP server
know it by name:

```json
{
  "registries": {
    "@quadra-shadcn": "https://raw.githubusercontent.com/vnStrawHat/quadra-shadcn/main/public/r/{name}.json"
  }
}
```

```sh
bunx --bun shadcn@latest add @quadra-shadcn/button @quadra-shadcn/sidebar-inset
bunx --bun shadcn@latest search @quadra-shadcn -q table
bunx --bun shadcn@latest view @quadra-shadcn/data-table-01
bunx --bun shadcn@latest mcp init --client claude   # or cursor, vscode, codex, opencode
```

Point the agent at [`public/llms.txt`](https://raw.githubusercontent.com/vnStrawHat/quadra-shadcn/main/public/llms.txt),
which holds:

- the setup;
- the default layout and style it should give every app screen (the `dashboard-01`
  block, which the DevOps and Kubernetes examples are built on);
- the rules for these Base UI components (`render`, not `asChild`);
- every primitive with its parts, and every block and example.

Agents working on this repository read `AGENTS.md`.

## Layout

| Path | What |
| --- | --- |
| `src/components/ui` | The primitives (button, dialog, sidebar, chart…) |
| `src/components/quadra-shadcn/<category>/<name>.tsx` | The components |
| `src/components/quadra-shadcn/blocks/<block>` | The blocks |
| `public/assets` | The images the components and blocks show, with their sources in `SOURCES.md` |
| `src/styles/globals.css` | Theme tokens, font, keyframes |
| `src/docs` | The docs site and its lists of components and blocks |
| `scripts/build-registry.ts` | Writes `registry.json` and builds `public/r` |
| `src/examples`, `src/routes/examples` | The example apps |

- Checks: `bun run check` (types), `bun run lint`, `bun run check:components`,
  `bun run check:blocks`, `bun run check:radius`, `bun run build` (which builds the
  registry first).
- `NOTES-FOR-REVIEW.md` records the design decisions.

## Credits

The original code was adapted from [shadcnspace](https://github.com/shadcnspace/shadcnspace)
(MIT, see `THIRD-PARTY-LICENSE-shadcnspace.txt`). `public/assets/SOURCES.md` lists
where each image comes from.
