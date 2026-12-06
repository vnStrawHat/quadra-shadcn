import { useEffect } from "react"
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"
import { ThemeProvider } from "next-themes"

import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { apply, applyParts, load, loadParts } from "@/docs/radius"

import appCss from "../styles/globals.css?url"

// The providers: Toaster top-center, TooltipProvider, class themes.
// The Toaster is ui/sonner rather than sonner's own, so toasts take the theme's colours and --radius.
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Quadra shadcn" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  // Radius edits made on /radius, on every page of this browser; "storage" fires in
  // the other tabs and frames when they change, so those follow live.
  useEffect(() => {
    const sync = () => {
      apply(load())
      applyParts(loadParts())
    }
    sync()
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [])

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider attribute="class">
          <Toaster position="top-center" />
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
