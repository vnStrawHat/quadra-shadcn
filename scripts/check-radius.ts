// Every per-component radius variable in ui/* falls back to the step listed in
// src/docs/radius-components.ts, and every listed variable is used.
import { readdirSync, readFileSync } from "node:fs"

import { allParts } from "../src/docs/radius-components"

const dir = "src/components/ui"
const found = new Map<string, Set<string>>()
for (const f of readdirSync(dir)) {
  const src = readFileSync(`${dir}/${f}`, "utf8")
  // The fallback is a step of the scale, or 0px for "none".
  for (const m of src.matchAll(/--([\w-]+)-radius,(?:var\(--radius-(\w+)\)|0px)/g)) {
    const [name, step] = [m[1], m[2] ?? "none"]
    if (!found.has(name)) found.set(name, new Set())
    found.get(name)!.add(`${step} (${f})`)
  }
}

const problems: Array<string> = []
for (const p of allParts) {
  const steps = found.get(p.variable)
  if (!steps) problems.push(`--${p.variable}-radius is listed but not used in ui/*`)
  else for (const s of steps) if (!s.startsWith(`${p.step} `)) problems.push(`--${p.variable}-radius falls back to ${s}, listed as ${p.step}`)
}
for (const name of found.keys())
  if (!allParts.some((p) => p.variable === name)) problems.push(`--${name}-radius is used in ui/* but not listed`)

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`${allParts.length} component radii match ui/*`)
