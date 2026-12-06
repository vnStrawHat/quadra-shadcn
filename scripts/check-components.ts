// Every component of the registry has its file, every file it lists exists, every
// category has a docs page, and no component file is left out of the registry.
import { existsSync } from "node:fs"
import { Glob } from "bun"

import { categories, components } from "../src/docs/registry"

const problems: Array<string> = []
const names = new Set(categories.map((c) => c.name))

for (const c of components) {
  if (!names.has(c.category)) problems.push(`${c.name}: no category ${c.category}`)
  const main = `src/components/quadra-shadcn/${c.category}/${c.name}.tsx`
  if (!existsSync(main)) problems.push(`${c.name}: missing ${main}`)
  for (const file of c.files) {
    if (!existsSync(`src/${file}`)) problems.push(`${c.name}: missing src/${file}`)
    // The code dialog reads files through a glob of src/components/**/*.{tsx,jsx,css}.
    if (!/^components\/.*\.(tsx|jsx|css)$/.test(file))
      problems.push(`${c.name}: the code dialog cannot show ${file}`)
  }
}
for (const name of names)
  if (!components.some((c) => c.category === name)) problems.push(`${name}: empty category`)

// The animations folder holds helpers the components import, not components.
const listed = new Set(components.map((c) => `${c.category}/${c.name}.tsx`))
for (const path of new Glob("*/*.tsx").scanSync("src/components/quadra-shadcn"))
  if (!path.startsWith("animations") && !listed.has(path.replaceAll("\\", "/")))
    problems.push(`${path}: not in the registry`)

// Every local image and video the code points at is in public/ (a folder, where a
// component adds the file name in a template).
let assets = 0
for (const path of new Glob("src/**/*.{ts,tsx,jsx,css}").scanSync(".")) {
  const text = await Bun.file(path).text()
  for (const [, url] of text.matchAll(/["'`(](\/assets\/[^"'`)\s?#]+)/g)) {
    assets++
    if (!existsSync(`public${decodeURI(url)}`)) problems.push(`${path}: missing public${url}`)
  }
}

console.log(`${components.length} components in ${categories.length} categories, ${assets} local asset paths`)
if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
