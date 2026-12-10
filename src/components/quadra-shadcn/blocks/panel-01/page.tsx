// The card panel: the body of every screen that is not a list. One card that runs to
// the page's edges, its rows `Cells`, their children `Cell`s under a head; cells touch,
// a hairline between them, and the last row grows to the end of the page.
import { ArrowRight, TriangleAlert } from "lucide-react"

import { services, statusTone } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Cell, Cells, Facts, PageTitle, Panel, Ratio, Stat, StatusBadge, figure } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const unhealthy = services.filter((s) => s.status !== "Healthy")
const down = services.filter((s) => s.status === "Down")
const replicas = services.reduce((n, s) => n + s.replicas, 0)
const ready = services.reduce((n, s) => n + s.ready, 0)
const teams = new Set(services.map((s) => s.team)).size

const Page = () => (
  <Frame active="Overview" onSelect={() => {}}>
    <PageTitle title="Overview" description={`${services.length} services · ${unhealthy.length} not healthy · ${teams} teams`} />
    <Panel>
      {/* A notice for the page is the panel's first row */}
      {down.length > 0 && (
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle>A service has no ready replicas</AlertTitle>
          <AlertDescription>{down.map((s) => s.name).join(", ")} is crash-looping since its last deployment</AlertDescription>
        </Alert>
      )}
      {/* Columns are for an overview's statistics only */}
      <Cells cols={4}>
        <Stat label="Services" value={services.length}>
          in {teams} teams
        </Stat>
        <Stat label="Not healthy" value={<span className={cn(unhealthy.length > 0 && "text-destructive")}>{unhealthy.length}</span>}>
          {down.length} down
        </Stat>
        <Stat label="Replicas ready" value={<Ratio ready={ready} of={replicas} />}>
          across every service
        </Stat>
        <Stat label="Busiest" value={<span className="font-mono">{[...services].sort((a, b) => b.cpu - a.cpu)[0].name}</span>}>
          by CPU
        </Stat>
      </Cells>
      {/* From here one cell to a row: facts in a flush cell */}
      <Cells>
        <Cell title="Environment" note="production" flush>
          <Facts
            rows={[
              ["Region", <span className={figure}>eu-west-1</span>],
              ["Cluster", <span className={figure}>prod-eu-1</span>],
              ["Deploy window", "Weekdays, 09:00 to 17:00"],
            ]}
          />
        </Cell>
      </Cells>
      {/* The last row grows; a table in a cell is a plain Table, flush */}
      <Cells grow>
        <Cell
          title="Needs attention"
          note={`${unhealthy.length} of ${services.length}`}
          action={
            <Button variant="ghost" size="xs">
              All services
              <ArrowRight aria-hidden="true" />
            </Button>
          }
          flush
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ready</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {unhealthy.map((s) => (
                <TableRow key={s.name}>
                  <TableCell className={cn(figure, "font-medium")}>{s.name}</TableCell>
                  <TableCell className={cn(figure, "text-muted-foreground")}>{s.team}</TableCell>
                  <TableCell>
                    <StatusBadge tone={statusTone[s.status]}>{s.status}</StatusBadge>
                  </TableCell>
                  <TableCell>
                    <Ratio ready={s.ready} of={s.replicas} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Cell>
      </Cells>
    </Panel>
  </Frame>
)

export default Page
