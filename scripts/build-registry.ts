// Builds this site's shadcn registry: writes registry.json from the code, runs
// `shadcn build` into public/r, then points each file's /assets paths at this site.
//
// Every item's dependencies come from its imports:
// - `@/components/ui/x` and `@/hooks/x` become a dependency on this registry's item;
// - other files it imports (relative, `@/components/quadra-shadcn/…`, `@/assets/…`)
//   join its own files, and so do theirs;
// - packages become npm dependencies at the version package.json pins;
// - `@/lib/utils` is left to the app: everything imports only `cn` from it.
import { existsSync, rmSync } from "node:fs"
import { posix } from "node:path"
import { Glob } from "bun"

import { blockCategories, blocks } from "../src/docs/blocks"
import { categories, components } from "../src/docs/registry"
import { uiDescriptions } from "./ui-descriptions"
import { writeLlms } from "./llms"
import { REGISTRY_URL, REPOSITORY_URL } from "../src/docs/registry-url"
import pkg from "../package.json"

type File = { path: string; type: string; target?: string }
type Item = {
  name: string
  type: string
  title?: string
  description?: string
  categories?: Array<string>
  dependencies?: Array<string>
  registryDependencies?: Array<string>
  files: Array<File>
  cssVars?: object
  css?: object
}

const versions: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies }
const problems: Array<string> = []
const url = (name: string) => `${REGISTRY_URL}/r/${name}.json`
const read = (path: string) => Bun.file(path).text()

const uiPath = (path: string) => /^src\/components\/ui\/[^/]+\.tsx$/.test(path)
const hookPath = (path: string) => /^src\/hooks\/[^/]+\.ts$/.test(path)
const nameOf = (path: string) => posix.basename(path).replace(/\.\w+$/, "")

function resolve(from: string, spec: string) {
  const base = spec.startsWith("@/")
    ? `src/${spec.slice(2)}`
    : posix.join(posix.dirname(from), spec)
  for (const ext of ["", ".tsx", ".ts", ".jsx", ".js", "/index.tsx", "/index.ts"])
    if (existsSync(base + ext) && !base.endsWith("/") && (ext || /\.\w+$/.test(base)))
      return base + ext
  return null
}

// What a file imports: static, type-only, side-effect (css) and dynamic imports.
const importsOf = (text: string) =>
  [...text.matchAll(/(?:import|export)\s[^'"`;]*?from\s*["']([^"']+)["']|import\s*\(?\s*["']([^"']+)["']/g)].map(
    (m) => m[1] ?? m[2]
  )

// The marquee keyframes and animate-* values are not in a stock shadcn theme: an
// item whose code uses them carries them.
const marqueeCss = {
  cssVars: {
    theme: {
      "animate-marquee": "marquee var(--duration) infinite linear",
      "animate-marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      "animate-scroll":
        "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
    },
  },
  css: {
    "@keyframes marquee": {
      from: { transform: "translateX(0)" },
      to: { transform: "translateX(calc(-100% - var(--gap)))" },
    },
    "@keyframes marquee-vertical": {
      from: { transform: "translateY(0)" },
      to: { transform: "translateY(calc(-100% - var(--gap)))" },
    },
    "@keyframes scroll": { to: { transform: "translate(calc(-50% - 0.5rem))" } },
  },
}

async function item(base: Omit<Item, "files">, seed: Array<string>): Promise<Item> {
  const files = new Map<string, File>()
  const deps = new Set<string>()
  const regDeps = new Set<string>()
  let marquee = false
  const queue = [...seed]
  for (let path = queue.shift(); path; path = queue.shift()) {
    if (files.has(path)) continue
    const own = path === seed[0]
    if (!own && uiPath(path)) { regDeps.add(url(nameOf(path))); continue }
    if (!own && hookPath(path)) { regDeps.add(url(nameOf(path))); continue }
    if (!existsSync(path)) { problems.push(`${base.name}: no file ${path}`); continue }
    const type = uiPath(path) ? "registry:ui" : hookPath(path) ? "registry:hook" : path.endsWith(".css") ? "registry:file" : "registry:component"
    files.set(path, type === "registry:ui" || type === "registry:hook" ? { path, type } : { path, type, target: path.replace(/^src\//, "") })
    const text = await read(path)
    if (/\banimate-(marquee|marquee-vertical|scroll)\b/.test(text)) marquee = true
    for (const spec of importsOf(text)) {
      if (/^https?:/.test(spec)) continue
      if (spec.startsWith(".") || spec.startsWith("@/")) {
        if (spec === "@/lib/utils") continue
        const found = resolve(path, spec)
        if (found) queue.push(found)
        else problems.push(`${base.name}: ${path} imports ${spec}, which is not there`)
        continue
      }
      const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]
      if (name === "react" || name === "react-dom") continue
      const version = versions[name]
      if (!version) { problems.push(`${base.name}: ${path} imports ${name}, which package.json does not have`); continue }
      deps.add(/^\d/.test(version) ? `${name}@${version}` : name)
    }
  }
  return {
    ...base,
    ...(deps.size ? { dependencies: [...deps].sort() } : {}),
    ...(regDeps.size ? { registryDependencies: [...regDeps].sort() } : {}),
    files: [...files.values()],
    ...(marquee ? marqueeCss : {}),
  }
}

const items: Array<Item> = []

// The theme's colours and radius, for an app that wants to look the same.
const css = await read("src/styles/globals.css")
const varsOf = (selector: string) =>
  Object.fromEntries(
    [...css.match(new RegExp(`^${selector.replace(".", "\\.")} \\{([^}]*)\\}`, "m"))![1].matchAll(/--([\w-]+):\s*([^;]+);/g)].map(
      (m) => [m[1], m[2].trim()]
    )
  )
items.push({
  name: "theme",
  type: "registry:theme",
  title: "Theme",
  description: "The colours, radius ladder, motion curve and icon stroke of the components as shown on this site, light and dark.",
  files: [],
  // The radius ladder of @theme static, which a stock shadcn theme derives from --radius
  // instead, with the tinted shadows and the motion curve beside it.
  // The fonts of an app on the default layout, bundled so nothing loads from another
  // origin. The app imports both packages once in its entry; without them the stacks
  // fall back to the system's fonts. This site itself is set in Google Sans.
  dependencies: ["@fontsource-variable/inter", "@fontsource-variable/jetbrains-mono"],
  cssVars: {
    theme: {
      ...Object.fromEntries(
        [...css.matchAll(/^\s*--(radius-[\w]+|shadow-(?:2xs|xs|sm|md|lg|xl|2xl)|ease-out|default-transition-[\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()])
      ),
      "font-sans": '"Inter Variable", system-ui, sans-serif',
      "font-mono": '"JetBrains Mono Variable", ui-monospace, monospace',
    },
    light: varsOf(":root"),
    dark: varsOf(".dark"),
  },
  // The two base rules of globals.css that are part of the look.
  css: {
    "@layer base": {
      html: { "font-variant-ligatures": "none" },
      "svg.lucide": { "stroke-width": "1.5" },
    },
  },
})

const scan = (pattern: string) => [...new Glob(pattern).scanSync(".")].map((p) => p.replaceAll("\\", "/")).sort()
for (const path of scan("src/components/ui/*.tsx")) {
  const name = nameOf(path)
  if (!uiDescriptions[name]) problems.push(`ui/${name} has no line in scripts/ui-descriptions.ts`)
  items.push(await item({ name, type: "registry:ui", title: name, description: uiDescriptions[name], categories: ["ui"] }, [path]))
}
const hookDescriptions: Record<string, string> = {
  "use-mobile": "Whether the viewport is phone-sized.",
  "use-fieldset-disabled": "Whether an element sits in a disabled <fieldset>; the switch, checkbox and radio follow one with it.",
}
for (const path of scan("src/hooks/*.ts")) {
  const name = nameOf(path)
  if (!hookDescriptions[name]) problems.push(`hooks/${name} has no line in hookDescriptions (scripts/build-registry.ts)`)
  items.push(await item({ name, type: "registry:hook", description: hookDescriptions[name], categories: ["hooks"] }, [path]))
}
// An example's description: its category, what it shows, and the ui files it is built from.
const categoryTitle = new Map(categories.map((c) => [c.name, c.title]))
const usesOf = (i: Item) => (i.registryDependencies ?? []).map((u) => posix.basename(u, ".json")).join(", ")
for (const c of components) {
  const it = await item({ name: c.name, type: "registry:component", title: c.title, categories: [c.category] }, c.files.map((f) => `src/${f}`))
  const what = c.title.split(" - ").slice(1).join(" - ") || c.title
  it.description = `${categoryTitle.get(c.category) ?? c.category} example: ${what}.${usesOf(it) ? ` Built from ${usesOf(it)}.` : ""}`
  items.push(it)
}
for (const b of blocks)
  items.push(
    await item(
      { name: b.name, type: "registry:block", title: b.title, description: [b.description, ...(b.points ?? []).map((point) => `${point}.`)].join(" "), categories: [b.category] },
      [b.entry, ...b.files.map((f) => f.path)]
    )
  )

const urls = new Set<string>()
for (const i of items) {
  if (urls.has(url(i.name))) problems.push(`two items are named ${i.name}`)
  urls.add(url(i.name))
}
for (const i of items)
  for (const dep of i.registryDependencies ?? [])
    if (!urls.has(dep)) problems.push(`${i.name}: depends on ${dep}, which is not an item`)

// No item may depend on itself through others.
const depsOf = new Map(items.map((i) => [url(i.name), i.registryDependencies ?? []]))
const done = new Set<string>()
function walk(at: string, path: Array<string>) {
  if (path.includes(at)) return problems.push(`a cycle: ${[...path, at].map((u) => u.split("/r/")[1]).join(" → ")}`)
  if (done.has(at)) return
  for (const dep of depsOf.get(at) ?? []) walk(dep, [...path, at])
  done.add(at)
}
for (const u of urls) walk(u, [])
if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}

await Bun.write(
  "registry.json",
  JSON.stringify(
    { $schema: "https://ui.shadcn.com/schema/registry.json", name: "quadra-shadcn", homepage: REPOSITORY_URL, items },
    null,
    2
  ) + "\n"
)

// Start from an empty public/r, so an item that is gone is not served any more.
rmSync("public/r", { recursive: true, force: true })
const build = Bun.spawnSync(["bunx", "shadcn", "build", "registry.json", "--output", "public/r"], { stdout: "inherit", stderr: "inherit" })
if (build.exitCode !== 0) process.exit(build.exitCode ?? 1)

// The code names its images as /assets/…, which in another app is that app's own
// folder: point them at this repository's. Only quoted paths, so `@/assets/…` imports stay.
// On Windows a running dev server reads each file as it lands and may hold it a moment.
async function retry<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run()
    } catch (error) {
      const code = (error as { code?: string }).code
      if (attempt === 10 || !["EUNKNOWN", "EBUSY", "EPERM"].includes(code ?? "")) throw error
      await Bun.sleep(50 * attempt)
    }
  }
}

let rewritten = 0
for (const name of new Glob("*.json").scanSync("public/r")) {
  const path = `public/r/${name}`
  const built = await retry(() => Bun.file(path).json())
  if (!Array.isArray(built.files)) continue
  let changed = false
  for (const f of built.files) {
    const next = f.content?.replace(/(["'`(])(\/assets\/)/g, `$1${REGISTRY_URL}$2`)
    if (next !== f.content) { f.content = next; changed = true }
  }
  if (changed) { await retry(() => Bun.write(path, JSON.stringify(built, null, 2))); rewritten++ }
}
await writeLlms(items, categories, blockCategories)
console.log(`${items.length} items in public/r, ${rewritten} with their /assets paths pointed at ${REGISTRY_URL}`)
