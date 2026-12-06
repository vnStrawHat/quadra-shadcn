// Live radius overrides for the /radius tab: written on <html> so portalled popups
// follow, kept in localStorage so the rest of the site can be browsed with them.
// They never touch globals.css; the tab prints the lines to paste there.
import { useSyncExternalStore } from "react"

import { allParts } from "@/docs/radius-components"

export const tokens = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const
export type Token = (typeof tokens)[number]
export type Ladder = Record<Token, number>

const key = "quadra-radius"
const event = "quadra-radius"

export function load(): Ladder | null {
  try {
    let saved = JSON.parse(localStorage.getItem(key) ?? "null")
    // The first shape kept { base, values } with "base" for tokens that followed it.
    if (saved?.values) {
      const { base, values } = saved
      saved = Object.fromEntries(tokens.map((t) => [t, values[t] === "base" ? base : values[t]]))
    }
    return saved && tokens.every((t) => typeof saved[t] === "number") ? saved : null
  } catch {
    return null
  }
}

export function apply(ladder: Ladder | null) {
  const s = document.documentElement.style
  for (const t of tokens) {
    if (ladder) s.setProperty(`--radius-${t}`, `${ladder[t]}px`)
    else s.removeProperty(`--radius-${t}`)
  }
}

export function save(ladder: Ladder | null) {
  if (ladder) localStorage.setItem(key, JSON.stringify(ladder))
  else localStorage.removeItem(key)
  apply(ladder)
  window.dispatchEvent(new Event(event))
}

// The ladder as globals.css has it, read from the computed style with no overrides on.
export function readStylesheet(): Ladder {
  apply(null)
  const css = getComputedStyle(document.documentElement)
  const ladder = Object.fromEntries(
    tokens.map((t) => [t, parseFloat(css.getPropertyValue(`--radius-${t}`)) || 0])
  ) as Ladder
  apply(load())
  return ladder
}

// Per component: a step of the scale, none, full or px; only the changed ones are kept.
export type PartValue = Token | "none" | "full" | number
export type Parts = Record<string, PartValue>
const partsKey = "quadra-radius-parts"

export function loadParts(): Parts | null {
  try {
    return JSON.parse(localStorage.getItem(partsKey) ?? "null")
  } catch {
    return null
  }
}

export const partCss = (v: PartValue) =>
  typeof v === "number" ? `${v}px` : v === "none" ? "0px" : v === "full" ? "9999px" : `var(--radius-${v})`

export function applyParts(parts: Parts | null) {
  const s = document.documentElement.style
  for (const p of allParts) {
    const v = parts?.[p.variable]
    if (v === undefined) s.removeProperty(`--${p.variable}-radius`)
    else s.setProperty(`--${p.variable}-radius`, partCss(v))
  }
}

export function saveParts(parts: Parts | null) {
  if (parts && Object.keys(parts).length) localStorage.setItem(partsKey, JSON.stringify(parts))
  else localStorage.removeItem(partsKey)
  applyParts(loadParts())
  window.dispatchEvent(new Event(event))
}

const subscribe = (cb: () => void) => {
  window.addEventListener(event, cb)
  return () => window.removeEventListener(event, cb)
}

export const useEdited = () =>
  useSyncExternalStore(subscribe, () => load() !== null || loadParts() !== null, () => false)
