import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"

import type { Cluster, NodePool } from "@/examples/devops/data"
import { clusters as seed, healthDot, healthLabel } from "@/examples/devops/data"
import { barTone, cell, head, joined, panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { toast } from "@/components/ui/toast"

export const Route = createFileRoute("/examples/devops/infrastructure")({
  component: InfrastructurePage,
})

const hourly: Record<string, number> = { "m7i.2xlarge": 0.40, "r7i.4xlarge": 1.06, "g5.2xlarge": 1.21, "n2-standard-8": 0.39, "m7i.xlarge": 0.2 }

type Target = { cluster: Cluster; pool: NodePool }

function InfrastructurePage() {
  const [items, setItems] = useState<Array<Cluster>>(seed)
  const [target, setTarget] = useState<Target | null>(null)
  const [nodes, setNodes] = useState(0)

  const openScale = (cluster: Cluster, pool: NodePool) => {
    setTarget({ cluster, pool })
    setNodes(pool.nodes)
  }

  const apply = () => {
    if (!target) return
    const { cluster, pool } = target
    const count = nodes
    setTarget(null)
    void toast.promise(new Promise((resolve) => setTimeout(resolve, 2200)), {
      loading: { title: `Scaling ${cluster.name}/${pool.name}`, description: `${pool.nodes} → ${count} nodes` },
      success: () => {
        setItems((prev) =>
          prev.map((c) =>
            c.id === cluster.id ? { ...c, pools: c.pools.map((p) => (p.name === pool.name ? { ...p, nodes: count } : p)) } : c,
          ),
        )
        return { title: "Node pool scaled", description: `${cluster.name}/${pool.name} now has ${count} nodes` }
      },
    })
  }

  const totalNodes = items.reduce((n, c) => n + c.pools.reduce((m, p) => m + p.nodes, 0), 0)
  const price = target ? (hourly[target.pool.instance] ?? 0.4) : 0
  const delta = target ? (nodes - target.pool.nodes) * price * 730 : 0

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-medium">Infrastructure</h1>
        <p className="text-sm text-muted-foreground">
          {items.length} Kubernetes clusters · {totalNodes} nodes · {items.reduce((n, c) => n + c.pods, 0)} pods
        </p>
      </div>

      <Card className={cn(panel, joined, "flex-none")}>
        <div className={cn("grid min-w-0 xl:grid-cols-2", joined)}>
          {items.map((c) => (
            // The pools are rows ruled off from each other, flush with the cell
            <div key={c.id} className={cn(cell, "gap-0 pb-0")}>
              <CardHeader className={head}>
                <CardTitle className="flex min-w-0 items-center gap-2">
                  <span className="font-mono">{c.name}</span>
                  <span className="truncate text-xs font-normal text-muted-foreground">
                    {c.provider} · {c.region} · Kubernetes {c.version} · {c.pods} pods
                  </span>
                </CardTitle>
                <CardAction className="row-span-1 self-center">
                  <Badge variant="outline">
                    <span className={cn("size-1.5 rounded-full", healthDot[c.status])} />
                    {healthLabel[c.status]}
                  </Badge>
                </CardAction>
              </CardHeader>
              <div className="divide-y">
                {c.pools.map((p) => (
                  <div key={p.name} className="grid gap-3 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm">{p.name}</span>
                      <code className="text-xs text-muted-foreground">{p.instance}</code>
                      <span className="ml-auto text-sm tabular-nums">
                        {p.nodes} <span className="text-muted-foreground">nodes</span>
                      </span>
                      <Button size="xs" variant="outline" onClick={() => openScale(c, p)}>
                        Scale
                      </Button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Progress value={p.cpu} className={cn("gap-1.5", barTone(p.cpu))}>
                        <ProgressLabel className="text-xs font-normal text-muted-foreground">CPU</ProgressLabel>
                        <ProgressValue className="font-mono text-xs" />
                      </Progress>
                      <Progress value={p.memory} className={cn("gap-1.5", barTone(p.memory))}>
                        <ProgressLabel className="text-xs font-normal text-muted-foreground">Memory</ProgressLabel>
                        <ProgressValue className="font-mono text-xs" />
                      </Progress>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Sheet open={!!target} onOpenChange={(o) => !o && setTarget(null)}>
        <SheetContent>
          {target && (
            <>
              <SheetHeader>
                <SheetTitle>Scale node pool</SheetTitle>
                <SheetDescription>
                  {target.cluster.name} / {target.pool.name} · {target.pool.instance}
                </SheetDescription>
              </SheetHeader>
              <div className="grid gap-6 px-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Nodes</span>
                  <span className="text-3xl font-medium tabular-nums">{nodes}</span>
                </div>
                <Slider
                  min={target.pool.min}
                  max={target.pool.max}
                  value={[nodes]}
                  onValueChange={(v) => setNodes(Array.isArray(v) ? v[0] : (v as number))}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>min {target.pool.min}</span>
                  <span>max {target.pool.max}</span>
                </div>
                <div className="rounded-lg border p-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly cost change</span>
                    <span className={cn("font-medium tabular-nums", delta > 0 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400")}>
                      {delta >= 0 ? "+" : "−"}${Math.abs(delta).toFixed(0)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">On-demand price, 730 h/month. The cluster autoscaler may adjust within the bounds.</p>
                </div>
              </div>
              <SheetFooter>
                <Button disabled={nodes === target.pool.nodes} onClick={apply}>
                  Apply
                </Button>
                <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
