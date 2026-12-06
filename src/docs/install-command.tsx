import { REGISTRY_URL } from "@/docs/registry-url"

// The install commands, one per package manager: an item is its URL under /r.
const packageManagers = {
  pnpm: { run: "pnpm dlx shadcn@latest add" },
  npm: { run: "npx shadcn@latest add" },
  yarn: { run: "yarn dlx shadcn@latest add" },
  bun: { run: "bunx --bun shadcn@latest add" },
}
type PackageManager = keyof typeof packageManagers

const itemUrl = (name: string) => `${REGISTRY_URL}/r/${name}.json`
const command = (pm: PackageManager, name: string) =>
  `${packageManagers[pm].run} ${itemUrl(name)}`

// The code sheet's "CLI Command" block: one tab per package manager.
export const installTabs = (name: string) =>
  Object.keys(packageManagers).map((pm) => ({
    label: pm,
    code: command(pm as PackageManager, name),
    language: "bash",
  }))
