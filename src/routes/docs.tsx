import { Outlet, createFileRoute } from "@tanstack/react-router"

import { DocsSidebar } from "@/docs/docs-sidebar"
import { SiteHeader } from "@/docs/site-header"
import { SidebarProvider } from "@/components/ui/sidebar"

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
})

// The docs layout: the sidebar beside the page, under the header.
function DocsLayout() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-1 container mx-auto [&_[data-slot=sidebar]]:w-full [&_[data-slot=sidebar]]:max-w-72">
        <SidebarProvider className="relative min-h-[calc(100svh-73px)]!">
          <DocsSidebar />
          <div className="w-full min-w-0">
            <div className="w-full p-10 px-4 sm:px-10">
              <Outlet />
            </div>
          </div>
        </SidebarProvider>
      </main>
    </>
  )
}
