import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"

import { blocks, componentBlockCategories } from "@/docs/blocks"
import { categories, components } from "@/docs/registry"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"

export const Route = createFileRoute("/docs/")({
  component: Introduction,
})

const cards = [
  ...categories.map((category) => {
    const own = components.filter((c) => c.category === category.name)
    return {
      ...category,
      count: own.length,
      fresh: own.filter((c) => c.isNew).length,
    }
  }),
  // The sidebars: blocks, listed here.
  ...componentBlockCategories.map((category) => ({
    ...category,
    count: blocks.filter((b) => b.category === category.name).length,
    fresh: 0,
  })),
].sort((a, b) => a.title.localeCompare(b.title))
const total = cards.reduce((sum, card) => sum + card.count, 0)

// The overview of the components.
function Introduction() {
  return (
    <>
      <div className="pb-6">
        <div className="fixed left-0 block rounded-e-md border border-border lg:hidden">
          <SidebarTrigger />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">Components</h1>
        <p className="mt-2 text-base text-muted-foreground">
          {total} components in {cards.length} categories,
          for React and Tailwind CSS, built on Base UI. Open a category to see
          each one working, then copy its code.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.name}
            className="group flex flex-col overflow-hidden rounded-lg border bg-card hover:shadow-sm"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <h2 className="text-lg! font-semibold">{card.title}</h2>
              <div className="flex items-center gap-2">
                {card.fresh !== card.count && (
                  <p className="text-base text-muted-foreground">{card.count}</p>
                )}
                {card.fresh > 0 && (
                  <Badge
                    variant="default"
                    className="rounded-sm px-1.5 text-xs font-medium"
                  >
                    {card.fresh === card.count ? "New" : `+${card.fresh} New`}
                  </Badge>
                )}
              </div>
            </div>
            <Link
              to="/docs/components/$category"
              params={{ category: card.name }}
              className="flex w-full items-center justify-between border-t border-muted px-6 py-5 text-base font-semibold transition-all hover:bg-accent hover:text-accent-foreground dark:text-white/50 dark:hover:bg-accent/50"
            >
              View All <ArrowRight className="size-5" />
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
