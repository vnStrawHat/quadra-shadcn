// Text holds 4.5:1 (WCAG 2) on every ground the theme draws it on, light and dark. The
// colours are read from src/styles/globals.css and the tints from dashboard-01's tone
// map, so a change to either is checked and not measured by hand.
import { readFileSync } from "node:fs"

type Rgb = [number, number, number]
type Colour = { rgb: Rgb; alpha: number }
type Vars = Record<string, string>

const css = readFileSync("src/styles/globals.css", "utf8")
const varsOf = (selector: string): Vars =>
  Object.fromEntries(
    [...css.match(new RegExp(`^${selector.replace(".", "\\.")} \\{([^}]*)\\}`, "m"))![1].matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
  )
const light = varsOf(":root")
// Dark inherits what it does not set.
const themes: Record<string, Vars> = { light, dark: { ...light, ...varsOf(".dark") } }

const encode = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const decode = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const clamp = (v: number) => Math.min(1, Math.max(0, v))

// sRGB, gamma-encoded, from a hex, an oklch() or a var() of the theme.
function colour(value: string, vars: Vars): Colour {
  const v = value.trim()
  const ref = /^var\(--([\w-]+)\)$/.exec(v)
  if (ref) return colour(vars[ref[1]], vars)
  if (v === "white") return { rgb: [1, 1, 1], alpha: 1 }
  const hex = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(v)
  if (hex) {
    const n = (i: number) => parseInt(hex[1].slice(i, i + 2), 16) / 255
    return { rgb: [n(0), n(2), n(4)], alpha: hex[2] ? parseInt(hex[2], 16) / 255 : 1 }
  }
  const ok = /^oklch\(([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\)$/.exec(v)
  if (ok) {
    const L = Number(ok[1]) / (ok[2] ? 100 : 1)
    const a = Number(ok[3]) * Math.cos((Number(ok[4]) * Math.PI) / 180)
    const b = Number(ok[3]) * Math.sin((Number(ok[4]) * Math.PI) / 180)
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    const linear = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
    return { rgb: linear.map((c) => encode(clamp(c))) as Rgb, alpha: 1 }
  }
  throw new Error(`check-contrast cannot read the colour "${value}"`)
}

// One colour over another, as a browser lays a translucent one on its ground.
const over = (top: Colour, ground: Rgb, alpha = top.alpha): Rgb => top.rgb.map((c, i) => c * alpha + ground[i] * (1 - alpha)) as Rgb
const luminance = ([r, g, b]: Rgb) => 0.2126 * decode(r) + 0.7152 * decode(g) + 0.0722 * decode(b)
const ratio = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// Text on a ground; `tint` is a colour laid on the ground first, at its light and dark alpha.
type Pair = { text: string; on: string; tint?: [token: string, light: number, dark: number] }
const pairs: Array<Pair> = []
const each = (text: string, grounds: Array<string>, tint?: Pair["tint"]) => grounds.forEach((on) => pairs.push({ text, on, tint }))

each("foreground", ["background", "muted"])
each("card-foreground", ["card", "panel"])
each("popover-foreground", ["popover"])
each("sidebar-foreground", ["sidebar"])
each("secondary-foreground", ["secondary"])
each("muted-foreground", ["background", "card", "panel", "sidebar", "muted"])
each("primary-foreground", ["primary"])
each("sidebar-primary-foreground", ["sidebar-primary"])
// What is drawn on the page's own ground: the ink, a fault in text, a state in text.
const page = ["background", "card", "panel"]
for (const ink of ["primary-ink", "destructive", "destructive-ink", "success-ink", "warning-ink"]) each(ink, page)
// A link in a hovered row.
each("primary-ink", ["muted"])
// Hover and the current item: the translucent accent, and the ink on its own tint in the sidebar.
each("accent-foreground", ["background", "card"], ["accent", 1, 1])
each("primary-ink", ["sidebar"], ["primary-ink", 0.1, 0.1])
// The tinted destructive button, at rest and hovered.
each("destructive", ["background", "card"], ["destructive", 0.1, 0.2])
each("destructive", ["background", "card"], ["destructive", 0.2, 0.3])

// The badges: each tone's text on its tint, as dashboard-01's tone map writes it.
const panel = readFileSync("src/components/quadra-shadcn/blocks/dashboard-01/panel.tsx", "utf8")
const map = /export const toneTint[^{]*\{([\s\S]*?)\n\}/.exec(panel)?.[1] ?? ""
const token = String.raw`(?:\(--([\w-]+),[^\s"]*\)|([\w-]+))`
const tones = [...map.matchAll(new RegExp(String.raw`^\s+(\w+): "bg-${token}(?:/(\d+))? text-${token}(?: dark:bg-\S+?/(\d+))?`, "gm"))]
for (const [, , bgVar, bgName, lightAlpha, textVar, textName, darkAlpha] of tones) {
  const [ground, text] = [bgVar ?? bgName, textVar ?? textName]
  if (lightAlpha) each(text, page, [ground, Number(lightAlpha) / 100, Number(darkAlpha ?? lightAlpha) / 100])
  else pairs.push({ text, on: ground })
}

// Pairs under 4.5:1 today, with their ratio; one that passes has to leave the list.
// All are the fault red on its own tint: the `bad` badge and the destructive button
// where the ground is a card (a sheet, a menu), and that button hovered.
const known: Record<string, number> = {
  "dark: destructive on destructive at 20% over card": 4.23,
  "dark: destructive-ink on destructive at 20% over card": 4.23,
  "light: destructive on destructive at 20% over background": 4.21,
  "light: destructive on destructive at 20% over card": 4.21,
  "dark: destructive on destructive at 30% over background": 4.05,
  "dark: destructive on destructive at 30% over card": 3.54,
}

const problems: Array<string> = []
if (tones.length < 5) problems.push(`the tone map of dashboard-01 was read as ${tones.length} tones, not 5`)
// The converter, against figures the theme's comments state.
const near = (a: number, b: number, by: number) => Math.abs(a - b) <= by
if (!near(ratio(colour("#ffffff", {}).rgb, colour("#2076c9", {}).rgb), 4.67, 0.01)) problems.push("self-test: white on #2076c9 is not 4.67:1")
if (!colour("oklch(0.985 0.002 247.839)", {}).rgb.every((c, i) => near(c * 255, [249, 250, 251][i], 1))) problems.push("self-test: oklch(0.985 0.002 247.839) is not #f9fafb")
if (!colour("oklch(69.6% 0.17 162.48)", {}).rgb.every((c, i) => near(c * 255, [0, 188, 125][i], 1))) problems.push("self-test: emerald-500 is not #00bc7d")

let lowest = { ratio: Infinity, name: "" }
const seen = new Set<string>()
for (const [theme, vars] of Object.entries(themes)) {
  for (const { text, on, tint } of pairs) {
    const name = `${theme}: ${text} on ${tint ? `${tint[0]} at ${Math.round((theme === "light" ? tint[1] : tint[2]) * 100)}% over ${on}` : on}`
    if (seen.has(name)) continue
    seen.add(name)
    let ground = colour(vars[on] ?? on, vars).rgb
    if (tint) ground = over(colour(vars[tint[0]] ?? tint[0], vars), ground, colour(vars[tint[0]] ?? tint[0], vars).alpha * (theme === "light" ? tint[1] : tint[2]))
    const r = ratio(colour(vars[text] ?? text, vars).rgb, ground)
    if (r < lowest.ratio) lowest = { ratio: r, name }
    if (process.argv.includes("--all")) console.log(r.toFixed(2), name)
    if (name in known) {
      if (r >= 4.5) problems.push(`${name} is ${r.toFixed(2)}:1 now; take it off the known list`)
      else if (r < known[name] - 0.005) problems.push(`${name} fell to ${r.toFixed(2)}:1 from the ${known[name]}:1 it is known at`)
    } else if (r < 4.5) problems.push(`${name} is ${r.toFixed(2)}:1, under 4.5:1`)
  }
}
for (const name of Object.keys(known)) if (!seen.has(name)) problems.push(`"${name}" is on the known list but is not a pair that is checked`)

console.log(`${seen.size} pairs of text and ground, the lowest ${lowest.ratio.toFixed(2)}:1 (${lowest.name})`)
if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
