import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"

import { blocks, listedBlockCategories, masterCategories } from "@/docs/blocks"
import { SidebarTrigger } from "@/components/ui/sidebar"

export const Route = createFileRoute("/docs/blocks/")({
  head: () => ({ meta: [{ title: "Blocks · Quadra shadcn" }] }),
  component: BlocksOverview,
})

// The blocks page, by master category.
const listed = blocks.filter((b) =>
  listedBlockCategories.some((c) => c.name === b.category)
)
const masters = masterCategories.filter((m) =>
  listedBlockCategories.some((c) => c.masterCategory === m.name)
)

function BlocksOverview() {
  return (
    <>
      <div className="pb-6">
        <div className="fixed left-0 block rounded-e-md border border-border lg:hidden">
          <SidebarTrigger />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">Blocks</h1>
        <p className="mt-2 text-base text-muted-foreground">
          {listed.length} blocks in {listedBlockCategories.length} categories, for
          React and Tailwind CSS, built on Base UI. Open a category to see each
          one full width, then copy its code.
        </p>
      </div>
      <div className="flex flex-col gap-16">
        {masters.map((master) => (
          <div key={master.name} id={master.name} className="w-full scroll-mt-48">
            <div className="flex flex-col gap-3 lg:max-w-3/4 xl:max-w-1/2">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {master.title} Blocks
              </h2>
              <p className="text-lg">{master.subtitle}</p>
            </div>
            <div className="mx-auto mt-12 grid max-w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {listedBlockCategories
                .filter((c) => c.masterCategory === master.name)
                .map((category) => (
                  <div
                    key={category.name}
                    className="group flex flex-col overflow-hidden rounded-lg bg-card transition hover:shadow-sm"
                  >
                    <div className="flex w-full flex-col gap-4 px-6 py-7">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-medium">{category.title}</h3>
                        <p className="text-base font-normal text-muted-foreground">
                          {blocks.filter((b) => b.category === category.name).length} blocks
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/docs/blocks/$category"
                      params={{ category: category.name }}
                      className="flex w-full items-center justify-between border-t border-muted px-7.5 py-6 text-base font-semibold transition-all hover:bg-accent hover:text-accent-foreground dark:text-white/50 dark:hover:bg-accent/50"
                    >
                      View All <ArrowRight className="size-5" />
                    </Link>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
