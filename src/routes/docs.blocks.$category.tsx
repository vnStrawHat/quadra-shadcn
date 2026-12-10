import { createFileRoute, notFound } from "@tanstack/react-router"

import { BlockView } from "@/docs/block-view"
import { blocks, listedBlockCategories } from "@/docs/blocks"
import { SidebarTrigger } from "@/components/ui/sidebar"

export const Route = createFileRoute("/docs/blocks/$category")({
  loader: ({ params }) => {
    const category = listedBlockCategories.find((c) => c.name === params.category)
    if (!category) throw notFound()
    return category
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "Not found"} Blocks · Quadra shadcn` }],
  }),
  component: CategoryPage,
})

// A block category's page: the heading, then each block's view.
function CategoryPage() {
  const category = Route.useLoaderData()
  const name = category.name.replace("-", " ")

  return (
    <>
      <div className="pb-6">
        <div className="fixed left-0 block rounded-e-md border border-border lg:hidden">
          <SidebarTrigger />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">
          Shadcn {name.charAt(0).toUpperCase() + name.slice(1)}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">{category.description}</p>
        {category.points && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-muted-foreground">
            {category.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="grid grid-cols-1 gap-6">
        {blocks
          .filter((block) => block.category === category.name)
          .map((block) => (
            <BlockView key={block.name} block={block} />
          ))}
      </div>
    </>
  )
}
