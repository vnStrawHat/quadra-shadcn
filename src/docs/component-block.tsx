import { Suspense, lazy, useEffect, useState } from "react"
import type { ComponentType } from "react"
import { CatchBoundary, ClientOnly } from "@tanstack/react-router"
import { Code, RotateCcw } from "lucide-react"

import type { Component } from "@/docs/registry"
import { Button } from "@/components/ui/button"
import type { FileEntry } from "@/components/ui/code-block"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { installTabs } from "@/docs/install-command"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// A component's preview card, on the client:
// each component loads when its card mounts, and its files load when the code opens.
const modules = import.meta.glob<{ default: ComponentType }>(
  "/src/components/quadra-shadcn/*/*.tsx"
)
const sources = import.meta.glob<string>(["/src/components/**/*.{tsx,jsx,css}", "/src/assets/**/*.tsx"], {
  query: "?raw",
  import: "default",
})

const previews = new Map<string, ComponentType>()
function previewOf(category: string, name: string) {
  const path = `/src/components/quadra-shadcn/${category}/${name}.tsx`
  let Preview = previews.get(path)
  if (!Preview) {
    Preview = lazy(modules[path])
    previews.set(path, Preview)
  }
  return Preview
}

export function ComponentBlock({ component }: { component: Component }) {
  const [animKey, setAnimKey] = useState(0)
  const Preview = previewOf(component.category, component.name)

  return (
    <div
      data-component={component.name}
      className="flex flex-col overflow-hidden rounded-md border border-primary/8 bg-background"
    >
      <div className="flex h-10 items-center justify-between gap-3 border-b border-muted pr-3 pl-4">
        <p className="flex items-center gap-2 truncate text-sm">
          {component.title}
        </p>
        <div className="flex items-center gap-1">
          {component.isNew && (
            <span className="rounded-md bg-teal-400/10 px-2.5 py-0.5 text-xs font-medium text-teal-400">
              New
            </span>
          )}
          {component.isAnimate && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                    onClick={() => setAnimKey((key) => key + 1)}
                  />
                }
              >
                <RotateCcw />
              </TooltipTrigger>
              <TooltipContent>
                <p>Replay animation</p>
              </TooltipContent>
            </Tooltip>
          )}
          <CodeSheet name={component.name} files={component.files} />
        </div>
      </div>
      <div className="flex min-h-48 w-full flex-1 items-center justify-center rounded px-4 py-5">
        <ClientOnly fallback={<Skeleton data-loading className="h-24 w-full" />}>
          <CatchBoundary
            getResetKey={() => animKey}
            errorComponent={({ error }) => (
              <p data-failed className="text-sm text-destructive">
                {component.name} failed: {String(error)}
              </p>
            )}
          >
            <Suspense fallback={<Skeleton data-loading className="h-24 w-full" />}>
              <div key={animKey} data-preview className="contents">
                <Preview />
              </div>
            </Suspense>
          </CatchBoundary>
        </ClientOnly>
      </div>
    </div>
  )
}

// The View Code sheet with two code blocks: the install command and
// the example's files (paths under src/). The blocks use it too.
const LanguageTabsCodeBlock = lazy(() =>
  import("@/components/ui/code-block").then((m) => ({ default: m.LanguageTabsCodeBlock }))
)
const MultiFileCodeBlock = lazy(() =>
  import("@/components/ui/code-block").then((m) => ({ default: m.MultiFileCodeBlock }))
)

export function CodeSheet({ name, files }: { name: string; files: Array<string> }) {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState<Array<FileEntry> | null>(null)

  useEffect(() => {
    if (!open || code) return
    void Promise.all(files.map((file) => sources[`/src/${file}`]())).then((raws) =>
      setCode(
        files.map((file, i) => ({
          filename: file.split("/").pop() ?? file,
          code: raws[i],
          language: file.split(".").pop() ?? "tsx",
        }))
      )
    )
  }, [open, code, files])

  const loading = (
    <div className="flex flex-col gap-2 rounded-lg border p-4">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  )

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger
          render={
            <SheetTrigger
              render={
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground"
                />
              }
            />
          }
        >
          <Code />
        </TooltipTrigger>
        <TooltipContent>
          <p>View Code</p>
        </TooltipContent>
      </Tooltip>
      <SheetContent className="gap-6 overflow-y-auto p-4 pt-12 data-[side=right]:w-full data-[side=right]:sm:max-w-3xl">
        <SheetTitle className="sr-only">{name}</SheetTitle>
        <section className="flex flex-col gap-2">
          <h4 className="font-medium">CLI Command</h4>
          <Suspense fallback={loading}>
            <LanguageTabsCodeBlock tabs={installTabs(name)} />
          </Suspense>
        </section>
        <section className="flex flex-col gap-2">
          <h4 className="font-medium">Source code</h4>
          <Suspense fallback={loading}>
            {code ? <MultiFileCodeBlock files={code} showLineNumbers /> : loading}
          </Suspense>
        </section>
      </SheetContent>
    </Sheet>
  )
}
