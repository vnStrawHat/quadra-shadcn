import { useEffect, useRef, useState } from "react"
import type { PanelImperativeHandle } from "react-resizable-panels"
import { useTheme } from "next-themes"
import {
  FullscreenIcon,
  Monitor,
  Moon,
  SmartphoneIcon,
  Sun,
  TabletIcon,
} from "lucide-react"

import type { Block } from "@/docs/blocks"
import { CodeSheet } from "@/docs/component-block"
import { Button } from "@/components/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// A block's view: its title and description, then a toolbar (preview widths, the
// preview's own theme, open in a new tab, View Code) over the preview in an iframe.

// blocks-screen-width.ts
const screens = [
  { name: "mobile", icon: SmartphoneIcon, size: 425 },
  { name: "tablet", icon: TabletIcon, size: 768 },
  { name: "desktop", icon: Monitor, size: "100%" },
] as const

type Screen = (typeof screens)[number]["name"]

const desktopWidth = 1280
const minWidth = 768 // the @min-[768px] in the frame's class

function isNew(date: string) {
  return (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24) <= 14
}

export function BlockView({ block }: { block: Block }) {
  const [screen, setScreen] = useState<Screen>("desktop")
  const iframeRef = useRef<HTMLIFrameElement>(null)

  return (
    <div className="mx-auto w-full py-8">
      <div className="flex flex-col gap-3 lg:col-span-7">
        <div className="flex items-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {block.title}
          </h2>
          {isNew(block.createdAt) && (
            <>
              <span className="mx-3 size-1 rounded-full bg-gray-300 dark:bg-white/30"></span>
              <span className="rounded-md bg-green-200 px-2.5 py-0.5 text-sm font-medium text-green-600">
                New
              </span>
            </>
          )}
        </div>
        <p className="max-w-2xl">{block.description}</p>
        {block.points && (
          <ul className="max-w-2xl list-disc space-y-1 pl-5 text-muted-foreground">
            {block.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-6 flex flex-col rounded-lg border border-border">
        <div className="flex flex-col flex-wrap justify-between gap-2 border-b border-border p-3 md:items-end">
          <Toolbar
            block={block}
            screen={screen}
            setScreen={setScreen}
            iframeRef={iframeRef}
          />
        </div>
        <Preview block={block} screen={screen} iframeRef={iframeRef} />
      </div>
    </div>
  )
}

function Toolbar({
  block,
  screen,
  setScreen,
  iframeRef,
}: {
  block: Block
  screen: Screen
  setScreen: (screen: Screen) => void
  iframeRef: React.RefObject<HTMLIFrameElement | null>
}) {
  return (
    <div className="flex w-full items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <div className="hidden h-8 items-center gap-1 rounded-md border p-1 shadow-xs lg:flex">
          {screens.map(({ name, icon: Icon }) => (
            <Tooltip key={name}>
              <TooltipTrigger
                render={
                  <Button
                    variant={name === screen ? "secondary" : "ghost"}
                    className="h-6 w-6"
                    onClick={() => setScreen(name)}
                  />
                }
              >
                <Icon />
              </TooltipTrigger>
              <TooltipContent>
                <p className="capitalize">{name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        <ThemeToggleButton iframeRef={iframeRef} />
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="outline"
                size="icon-sm"
                nativeButton={false}
                render={<a href={`/preview/${block.name}`} target="_blank" />}
              />
            }
          >
            <FullscreenIcon />
          </TooltipTrigger>
          <TooltipContent>
            <p>Open preview in new tab</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <CodeSheet
        name={block.name}
        files={block.files.map((f) => f.path.replace(/^src\//, ""))}
      />
    </div>
  )
}

// use-block-theme.ts: the preview follows the site's theme, and this button switches
// only the iframe's.
function ThemeToggleButton({
  iframeRef,
}: {
  iframeRef: React.RefObject<HTMLIFrameElement | null>
}) {
  const { resolvedTheme } = useTheme()
  const [theme, setTheme] = useState(resolvedTheme)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  useEffect(() => setTheme(resolvedTheme), [resolvedTheme])

  if (!mounted) return <Button variant="outline" size="icon-sm" />

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    const root = iframeRef.current?.contentDocument?.documentElement
    root?.classList.remove(theme === "light" ? "light" : "dark")
    root?.classList.add(next)
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon-sm"
            onClick={toggle}
            className="max-sm:hidden"
          />
        }
      >
        {theme === "light" ? <Moon /> : <Sun />}
      </TooltipTrigger>
      <TooltipContent>
        <p>Toggle theme</p>
      </TooltipContent>
    </Tooltip>
  )
}

function Preview({
  block,
  screen,
  iframeRef,
}: {
  block: Block
  screen: Screen
  iframeRef: React.RefObject<HTMLIFrameElement | null>
}) {
  const panelRef = useRef<PanelImperativeHandle>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const [groupWidth, setGroupWidth] = useState(0)

  useEffect(() => {
    panelRef.current?.resize(screens.find((s) => s.name === screen)?.size ?? 100)
  }, [screen])

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setGroupWidth(entry.contentRect.width)
    )
    observer.observe(groupRef.current!)
    return () => observer.disconnect()
  }, [])

  // The desktop view lays the page out at desktopWidth by the block's height and
  // scales that screen to the frame, so a block shows its desktop layout in a docs
  // column narrower than that. Under minWidth the text would be too small to read,
  // and the page keeps its own width. The frame's height is CSS, so it is right
  // before hydration; only the scale waits for the measured width.
  const scaled =
    screen === "desktop" && groupWidth >= minWidth && groupWidth < desktopWidth
  const scale = scaled ? groupWidth / desktopWidth : 1
  const height = block.iframeHeight ?? "700px"

  return (
    <div ref={groupRef} className="@container">
      <ResizablePanelGroup orientation="horizontal" className="bg-muted">
        <ResizablePanel panelRef={panelRef} defaultSize="100%" minSize={425}>
          <div
            className={`h-(--h) w-full overflow-clip rounded-b-lg ${screen === "desktop" ? "@min-[768px]:h-[min(var(--h),100cqw*var(--r))]" : ""}`}
            style={
              {
                "--h": height,
                "--r": parseFloat(height) / desktopWidth,
              } as React.CSSProperties
            }
          >
            <iframe
              ref={iframeRef}
              src={`/preview/${block.name}`}
              loading="lazy"
              className="block origin-top-left"
              style={{
                width: `${100 / scale}%`,
                height: `${100 / scale}%`,
                transform: scale === 1 ? undefined : `scale(${scale})`,
              }}
            />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle className="w-0" />
        <ResizablePanel defaultSize={0} />
      </ResizablePanelGroup>
    </div>
  )
}
