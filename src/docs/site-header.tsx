import { Link } from "@tanstack/react-router"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import Logo from "@/assets/logo/logo"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useEdited } from "@/docs/radius"

const links = [
  { to: "/docs", label: "Components" },
  { to: "/docs/blocks", label: "Blocks" },
  { to: "/examples/iam", label: "IAM admin" },
  { to: "/examples/devops", label: "DevOps console" },
  { to: "/examples/k8s", label: "Kubernetes" },
  { to: "/radius", label: "Radius" },
] as const

// The docs header: the logo, the sections and the theme switch.
export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const radiusEdited = useEdited()

  return (
    <header className="sticky top-0 z-5 border-b bg-background">
      <nav className="relative z-20 container mx-auto flex h-18 items-center justify-between border-primary/8 px-4 text-foreground shadow shadow-primary/1">
        <div className="flex items-center gap-3">
          <Link to="/docs">
            <Logo className="h-9 w-auto" />
          </Link>
          <Separator orientation="vertical" className="h-5! self-center!" />
          <div className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                className="text-muted-foreground data-[status=active]:text-foreground"
                nativeButton={false}
                render={<Link to={link.to} />}
              >
                {link.label}
                {link.to === "/radius" && radiusEdited && (
                  <span className="size-1.5 rounded-full bg-primary" title="Edited in this browser, not in globals.css" />
                )}
              </Button>
            ))}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden dark:block" />
          <Moon className="dark:hidden" />
        </Button>
      </nav>
    </header>
  )
}
