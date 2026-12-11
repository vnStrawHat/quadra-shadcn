// Every block of src/docs/blocks.ts has its folder, its preview entry and every file
// it lists, and no block folder is left out.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { Glob } from "bun"

import { blockCategories, blocks, masterCategories } from "../src/docs/blocks"

const problems: Array<string> = []
const categories = new Set(blockCategories.map((c) => c.name))
const masters = new Set(masterCategories.map((m) => m.name))

// A description is one sentence; what a block shows goes in `points`.
for (const d of [...blocks, ...blockCategories])
  if (/[.!?]\s+\S/.test(d.description ?? "")) problems.push(`${d.name}: the description is more than one sentence; move the rest to points`)
if (new Set(blocks.map((b) => b.name)).size !== blocks.length) problems.push("duplicate block names")

// The patterns of the code explorer's raw-source glob in src/docs/block-view.tsx.
const readable = [
  new Glob("src/components/quadra-shadcn/{blocks,animations}/**/*.{ts,tsx,jsx,css}"),
  new Glob("src/assets/**/*.tsx"),
]
// The preview route's glob in src/routes/preview.$block.tsx.
const previewable = new Glob("src/components/quadra-shadcn/blocks/*/*.tsx")

for (const b of blocks) {
  if (!categories.has(b.category)) problems.push(`${b.name}: no category ${b.category}`)
  if (!masters.has(b.masterCategory)) problems.push(`${b.name}: no master category ${b.masterCategory}`)
  if (!existsSync(`src/components/quadra-shadcn/blocks/${b.folder}`))
    problems.push(`${b.name}: missing folder ${b.folder}`)
  if (!existsSync(b.entry)) problems.push(`${b.name}: missing preview entry ${b.entry}`)
  else if (!/^export default /m.test(readFileSync(b.entry, "utf8")))
    problems.push(`${b.name}: ${b.entry} has no default export to preview`)
  if (!previewable.match(b.entry)) problems.push(`${b.name}: the preview route cannot load ${b.entry}`)
  if (b.files.length === 0) problems.push(`${b.name}: no files`)
  for (const file of b.files) {
    if (!existsSync(file.path)) problems.push(`${b.name}: missing ${file.path}`)
    if (!readable.some((g) => g.match(file.path)))
      problems.push(`${b.name}: the code sheet cannot show ${file.path}`)
  }
}
for (const c of categories)
  if (!blocks.some((b) => b.category === c)) problems.push(`${c}: empty category`)

const folders = new Set(blocks.map((b) => b.folder))
for (const folder of readdirSync("src/components/quadra-shadcn/blocks"))
  if (!folders.has(folder)) problems.push(`${folder}: no block uses this folder`)

console.log(`${blocks.length} blocks in ${categories.size} categories`)
if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
