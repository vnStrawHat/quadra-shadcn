import { Suspense, lazy } from "react"
import type { ComponentType } from "react"
import { CatchBoundary, ClientOnly, createFileRoute, notFound } from "@tanstack/react-router"

import { blocks } from "@/docs/blocks"

// One block on the whole page, no docs chrome: what the block view's iframe shows.
// It shares the site's stored theme through the root's ThemeProvider.
const modules = import.meta.glob<{ default: ComponentType }>(
  "/src/components/quadra-shadcn/blocks/*/*.tsx"
)

const previews = new Map<string, ComponentType>()
function previewOf(entry: string) {
  let Preview = previews.get(entry)
  if (!Preview) {
    Preview = lazy(modules[`/${entry}`])
    previews.set(entry, Preview)
  }
  return Preview
}

export const Route = createFileRoute("/preview/$block")({
  loader: ({ params }) => {
    const block = blocks.find((b) => b.name === params.block)
    if (!block) throw notFound()
    return block
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "Not found"} Preview · Quadra shadcn` }],
  }),
  component: BlockPreviewPage,
})

function BlockPreviewPage() {
  const block = Route.useLoaderData()
  const Preview = previewOf(block.entry)

  return (
    <div className="block-preview-wrapper">
      <ClientOnly>
        <CatchBoundary
          getResetKey={() => block.name}
          errorComponent={({ error }) => (
            <p data-failed className="p-4 text-sm text-destructive">
              {block.name} failed: {String(error)}
            </p>
          )}
        >
          <Suspense fallback={null}>
            <Preview />
          </Suspense>
        </CatchBoundary>
      </ClientOnly>
    </div>
  )
}
