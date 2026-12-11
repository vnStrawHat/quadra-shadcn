// The rules of the kit that a pattern can find, so they are checked and not written
// in AGENTS.md. Each rule carries a sample that must trip it, so a rule that matches
// nothing fails here and not silently. `debt` names the files that still break a rule;
// one that no longer does has to leave the list.
import { existsSync, readFileSync } from "node:fs"
import { Glob } from "bun"

type Rule = {
  name: string
  fix: string
  files: Array<string>
  pattern: RegExp
  sample: string
  skip?: string
  debt?: Array<string>
}

const ui = "src/components/ui/**/*.{ts,tsx}"
const blocks = "src/components/quadra-shadcn/blocks/**/*.{ts,tsx}"
// The example apps; DevOps and Kubernetes are the ones on the default layout.
const apps = ["src/examples/**/*.{ts,tsx}", "src/routes/examples/**/*.{ts,tsx}"]
const layoutApps = [
  "src/examples/{devops,k8s}/**/*.{ts,tsx}",
  "src/routes/examples/{devops,k8s}/**/*.{ts,tsx}",
  "src/routes/examples/{devops,k8s}.tsx",
]
const dashboard = "src/components/quadra-shadcn/blocks/dashboard-01"

// What the block's files export in capitals is a page part: `Panel`, `ResourceTable`…
const parts = ["panel", "resource-table", "sheets", "frame"]
  .flatMap((f) => [...readFileSync(`${dashboard}/${f}.tsx`, "utf8").matchAll(/^export (?:function|const) ([A-Z]\w+)/gm)])
  .map((m) => m[1])

const rules: Array<Rule> = [
  {
    name: "asChild",
    fix: "Base UI composes with the `render` prop",
    files: ["src/**/*.tsx"],
    pattern: /\basChild\b/,
    sample: "<DialogTrigger asChild>",
  },
  {
    name: "data-[state=…]",
    fix: "Base UI sets data-open, data-checked, data-highlighted, data-disabled, data-popup-open, data-panel-open, data-active, data-pressed; only a state the kit sets itself (selected, collapsed, expanded) is read this way",
    files: ["src/**/*.{ts,tsx,css}"],
    pattern: /data-\[state=(?!selected\]|collapsed\]|expanded\])/,
    sample: "data-[state=open]:bg-muted",
  },
  {
    name: "text-primary",
    fix: "the primary is a fill: ink on the page's own ground is text-(--primary-ink,var(--primary))",
    files: ["src/**/*.{ts,tsx,css}"],
    pattern: /(?<![\w-])text-primary(?![\w-])/,
    sample: '"font-medium text-primary"',
    // The radio's dot is the control's own state, drawn with currentColor on the fill.
    debt: ["src/components/ui/motion-radio-group.tsx"],
  },
  {
    name: "transition-all or a zoom in a primitive",
    fix: "only colour, opacity, shadow and position animate; popups fade and rise",
    files: [ui],
    pattern: /\btransition-all\b|\bzoom-(?:in|out)-/,
    sample: "transition-all zoom-in-95",
  },
  {
    name: "a corner off the ladder's variables in a primitive",
    fix: "its own variable with the step as fallback, rounded-(--card-radius,var(--radius-xl)), listed in src/docs/radius-components.ts",
    files: [ui],
    pattern: /(?<![\w-])rounded-(?:sm|md|lg|xl|2xl|3xl|4xl)(?![\w-])/,
    sample: '"rounded-lg border"',
    // Small fixed geometry: arrows, swatches, the grip, media and close buttons.
    debt: [
      "src/components/ui/alert-dialog.tsx",
      "src/components/ui/autocomplete.tsx",
      "src/components/ui/code-block.tsx",
      "src/components/ui/empty.tsx",
      "src/components/ui/item.tsx",
      "src/components/ui/questionnaire.tsx",
      "src/components/ui/resizable.tsx",
      "src/components/ui/toast.tsx",
    ],
  },
  {
    name: "an animated width or height in a primitive",
    fix: "only colour, opacity, shadow and position animate",
    files: [ui],
    pattern: /transition-\[[^\]]*(?:width|height)/,
    sample: "transition-[width,height,padding]",
    debt: ["src/components/ui/drawer.tsx", "src/components/ui/navigation-menu.tsx", "src/components/ui/sidebar.tsx"],
  },
  {
    name: "a random number in a primitive",
    fix: "what renders on the server and in the browser must match",
    files: [ui],
    pattern: /Math\.random\(/,
    sample: "width: Math.random() * 40",
    // SidebarMenuSkeleton's width, and the grid pattern's squares.
    debt: ["src/components/ui/animated-grid-pattern.tsx", "src/components/ui/sidebar.tsx"],
  },
  {
    name: "a clock or a random number in an example app",
    fix: "fixed mock data, or server and browser render differently",
    files: apps,
    pattern: /Math\.random\(|Date\.now\(|new Date\(\)|from "@faker-js\/faker"/,
    sample: "const id = Math.random()",
  },
  {
    name: "a width class on a dialog, sheet or drawer",
    fix: 'its width is the primitive\'s size: size="small" | "medium" | "large", or size={400}',
    files: [...apps, blocks],
    pattern: /<(?:Sheet|Dialog|Drawer)Content\b[^>]*?\b(?:max-w-|w-\[|w-\d)/,
    sample: '<DialogContent className="sm:max-w-lg">',
  },
  {
    name: "a state coloured from Tailwind's palette",
    fix: "the theme's tokens: bg-success, bg-warning or var(--warning) for a dot, a bar, a line; text-success-ink, text-warning-ink for text (text-destructive-ink on a fault's own tint); in a block, with the palette as the fallback",
    files: [...apps, blocks],
    pattern: /(?<![\w-])(?:bg|text|border|ring|fill|stroke)-(?:emerald|green|amber|yellow|orange|red|rose)-\d|(?<!,\s?)var\(--color-(?:emerald|green|amber|yellow|orange|red|rose)-/,
    sample: '"size-1.5 rounded-full bg-emerald-500"',
    // The presence dots of two sidebar blocks, which are not states of the app.
    debt: [
      "src/components/quadra-shadcn/blocks/sidebar-bordered/page.tsx",
      "src/components/quadra-shadcn/blocks/sidebar-inset/page.tsx",
    ],
  },
  {
    name: "tabs styled by hand on the default layout",
    fix: "PageTabs on a page, SheetTabs in a sheet (dashboard-01)",
    files: layoutApps,
    pattern: /<TabsList\b/,
    sample: '<TabsList className="h-8">',
    debt: [
      "src/routes/examples/devops/incidents.tsx",
      "src/routes/examples/devops/metrics.tsx",
      "src/routes/examples/devops/services.$id.tsx",
      "src/routes/examples/devops/settings.tsx",
    ],
  },
  {
    name: "a sheet or a confirmation built from the primitive on the default layout",
    fix: "SideSheet, FormSheet and ConfirmDialog (dashboard-01/sheets.tsx)",
    files: layoutApps,
    pattern: /from "@\/components\/ui\/(?:sheet|alert-dialog)"/,
    sample: 'import { Sheet } from "@/components/ui/sheet"',
    debt: ["src/routes/examples/devops/infrastructure.tsx", "src/routes/examples/devops/services.$id.tsx"],
  },
  {
    name: "a copy of a page part",
    fix: `import it from ${dashboard}`,
    files: [...layoutApps, blocks],
    pattern: new RegExp(`^(?:export )?(?:function|const) (?:${parts.join("|")})\\b`, "m"),
    sample: "function Panel({ children }) {",
    skip: dashboard,
    debt: ["src/routes/examples/devops/services.index.tsx"],
  },
]

const problems: Array<string> = []
const norm = (p: string) => p.replaceAll("\\", "/")

for (const rule of rules) {
  if (!rule.pattern.test(rule.sample)) problems.push(`${rule.name}: the rule does not match its own sample`)
  const debt = new Set(rule.debt)
  const seen = new Set<string>()
  for (const glob of rule.files) {
    for (const path of new Glob(glob).scanSync(".")) {
      const file = norm(path)
      if (seen.has(file) || (rule.skip && file.startsWith(rule.skip))) continue
      seen.add(file)
      const text = readFileSync(file, "utf8")
      const hit = rule.pattern.exec(text)
      if (hit && !debt.has(file)) {
        const line = text.slice(0, hit.index).split("\n").length
        problems.push(`${file}:${line}: ${rule.name}. ${rule.fix}`)
      }
      if (!hit && debt.has(file)) problems.push(`${file}: no longer has ${rule.name}; take it off the rule's debt list`)
    }
  }
  for (const file of rule.debt ?? []) if (!seen.has(file)) problems.push(`${file}: on the debt list of "${rule.name}" but not a file the rule reads`)
}

// The guide says how content is presented; a size is in a part (AGENTS.md).
const guide = readFileSync("scripts/llms.ts", "utf8")
const layout = guide.slice(guide.indexOf("const LAYOUT = `"), guide.indexOf("const RULES = `"))
const sized = /\b\d+px\b|(?<![\w-])(?:h|w|min-w|max-w|min-h|max-h|p[xytblr]?|gap|rounded|text)-(?:\d[\d.]*|\[[^\]]+\]|xs|sm|md|lg|xl|[2-4]xl)(?![\w-])/g
if (!"a 32px row, `h-8` and `max-w-lg`".match(sized)) problems.push("LAYOUT sizes: the rule does not match its own sample")
if (layout.length < 1000) problems.push("scripts/llms.ts: LAYOUT not found")
for (const m of layout.matchAll(sized)) {
  const line = guide.slice(0, guide.indexOf("const LAYOUT = `") + m.index).split("\n").length
  problems.push(`scripts/llms.ts:${line}: LAYOUT states a size (${m[0]}). Move it into the part and let the guide name the part`)
}

// What the guide tells an app to work around must still be true of the primitive: a
// fix to the primitive takes the line out of RULES with it.
const action = /function AlertDialogAction\b[\s\S]*?\n}\n/.exec(readFileSync("src/components/ui/alert-dialog.tsx", "utf8"))?.[0] ?? ""
if (guide.includes("AlertDialogAction is a plain Button") && action.includes("AlertDialogPrimitive.Close"))
  problems.push("scripts/llms.ts: RULES says AlertDialogAction does not close the dialog, and it now does. Delete the line")

// Line endings are LF: the registry embeds the sources.
const tracked = Bun.spawnSync(["git", "ls-files", "-co", "--exclude-standard", "-z"]).stdout.toString().split("\0").filter(Boolean)
const text = /\.(?:[cm]?[jt]sx?|json|css|md|txt|ya?ml|html|svg|gitattributes|gitignore)$/
for (const file of tracked)
  if (text.test(file) && existsSync(file) && readFileSync(file).includes(13)) problems.push(`${file}: CRLF line endings; write LF`)

// The registry is served from GitHub, and the package manager is Bun.
for (const path of new Glob("public/r/*.json").scanSync("."))
  if (readFileSync(path, "utf8").includes("localhost")) problems.push(`${norm(path)}: built with VITE_REGISTRY_URL set; run bun run registry without it`)
for (const lock of ["package-lock.json", "pnpm-lock.yaml", "yarn.lock"])
  if (existsSync(lock)) problems.push(`${lock}: the package manager is Bun; delete it and run bun install`)

// The last commit's subject is a Conventional Commit. ponytail: only HEAD, so CI sees
// the last commit of a push; check a range there if more slip through.
const subject = Bun.spawnSync(["git", "log", "-1", "--no-merges", "--format=%s"]).stdout.toString().trim()
const conventional = /^(?:feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(?:\([\w.-]+\))?!?: \S/
if (conventional.test("Update files") || !conventional.test("feat(registry)!: rename")) problems.push("commit subjects: the rule fails its own samples")
if (subject && !conventional.test(subject)) problems.push(`the last commit, "${subject}", is not type(scope): summary (conventionalcommits.org)`)

console.log(`${rules.length + 6} rules`)
if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
