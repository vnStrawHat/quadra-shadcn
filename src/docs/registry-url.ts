// The shadcn registry has no site of its own: it is the GitHub repository, read raw
// from main. Items are public/r/<name>.json and the images they show public/assets.
// Set VITE_REGISTRY_URL before `bun run registry` to try the registry from somewhere
// else, e.g. http://localhost:3100.
const repo = "vnStrawHat/quadra-shadcn"
const env = import.meta.env
const trim = (url: string) => url.replace(/\/$/, "")

export const REGISTRY_URL = trim(
  env.VITE_REGISTRY_URL ?? `https://raw.githubusercontent.com/${repo}/main/public`
)
export const REPOSITORY_URL = `https://github.com/${repo}`
