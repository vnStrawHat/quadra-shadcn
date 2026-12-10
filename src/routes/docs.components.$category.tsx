import { createFileRoute, notFound } from "@tanstack/react-router"

import { BlockView } from "@/docs/block-view"
import { blocks, componentBlockCategories } from "@/docs/blocks"
import { ComponentBlock } from "@/docs/component-block"
import { categories, components } from "@/docs/registry"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/docs/components/$category")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.name === params.category)
    if (category) return { ...category, isBlocks: false }
    // A block category listed with the components (the sidebars).
    const blockCategory = componentBlockCategories.find(
      (c) => c.name === params.category
    )
    if (!blockCategory) throw notFound()
    return {
      ...blockCategory,
      headingTitle: `Shadcn ${blockCategory.title}`,
      columns: 1,
      className: "grid-cols-1", // caps the track, as on the blocks pages
      isBlocks: true,
    }
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "Not found"} · Quadra shadcn` }],
  }),
  component: CategoryPage,
})

// A component category's page: the heading, then a card for each component.
function CategoryPage() {
  const category = Route.useLoaderData()

  return (
    <>
      <div className="pb-6">
        <div className="fixed left-0 block rounded-e-md border border-border lg:hidden">
          <SidebarTrigger />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">
          {category.headingTitle}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">{category.description}</p>
        {"points" in category && category.points && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-muted-foreground">
            {category.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
      <div
        className={cn(
          "grid gap-5",
          {
            "lg:grid-cols-2": category.columns === 2,
            "sm:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3":
              category.columns === 3,
          },
          category.className
        )}
      >
        {category.isBlocks
          ? blocks
              .filter((b) => b.category === category.name)
              .map((block) => <BlockView key={block.name} block={block} />)
          : components
              .filter((c) => c.category === category.name)
              .map((component) => (
                <ComponentBlock key={component.name} component={component} />
              ))}
      </div>
    </>
  )
}
