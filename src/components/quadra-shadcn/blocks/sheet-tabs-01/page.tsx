// A record: a sheet over its list. Its name, one row with its facts and status at the
// left and its actions at the right, then `SheetTabs`: each tab its head and, under it,
// a card panel of one column that runs to the sheet's edges, or a plain table.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"

import type { Service } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { deploys, services, statusTone } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Blank, Cell, Cells, Facts, Fill, PageTitle, Panel, Ratio, StatusBadge, UsageBar, figure, rowLink } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { SheetTabs, SideSheet } from "@/components/quadra-shadcn/blocks/dashboard-01/sheets"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

function ServiceSheet({ service: s, onClose }: { service: Service; onClose: () => void }) {
  const own = deploys.filter((d) => d.service === s.name)
  return (
    <SideSheet
      title={<span className="font-mono">{s.name}</span>}
      description={
        <>
          <span className={figure}>{s.team}</span>
          <StatusBadge tone={statusTone[s.status]}>{s.status}</StatusBadge>
          <span className={figure}>{s.version}</span>
        </>
      }
      // The destructive one last
      actions={
        <>
          <Button variant="outline" size="sm">
            Edit
          </Button>
          <Button variant="outline" size="sm">
            Restart
          </Button>
          <Button variant="destructive" size="sm">
            Delete
          </Button>
        </>
      }
      size="large"
      flush
      onClose={onClose}
    >
      <SheetTabs
        label="Service sections"
        tabs={[
          {
            value: "overview",
            label: "Overview",
            note: "How the service is configured and what it uses of its limits",
            content: (
              <Panel>
                <Cells>
                  <Cell title="Configuration" flush>
                    <Facts
                      rows={[
                        ["Name", <span className={figure}>{s.name}</span>],
                        ["Team", <span className={figure}>{s.team}</span>],
                        ["Version", <span className={figure}>{s.version}</span>],
                        ["Replicas", <Ratio ready={s.ready} of={s.replicas} />],
                        ["Last deployed", <span className={figure}>{s.deployed}</span>],
                      ]}
                    />
                  </Cell>
                </Cells>
                <Cells grow>
                  <Cell title="Usage" note="of its limit" flush>
                    <Facts rows={[["CPU", <UsageBar value={s.cpu} />], ["Memory", <UsageBar value={s.memory} />]]} />
                  </Cell>
                </Cells>
              </Panel>
            ),
          },
          {
            value: "deployments",
            label: "Deployments",
            note: "Roll-outs of this service in the last 24 hours, newest first",
            content: own.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Version</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>When</TableHead>
                    <TableHead>Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {own.map((d) => (
                    <TableRow key={d.version}>
                      <TableCell className={figure}>{d.version}</TableCell>
                      <TableCell className={figure}>{d.by}</TableCell>
                      <TableCell className={cn(figure, "text-muted-foreground")}>{d.when}</TableCell>
                      <TableCell className="text-muted-foreground">{d.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Blank>No roll-out in the last 24 hours</Blank>
            ),
          },
        ]}
      />
    </SideSheet>
  )
}

export default function Page() {
  // Open on the first paint, so the preview shows the sheet
  const [opened, setOpened] = useState<string | undefined>("billing")
  const open = services.find((s) => s.name === opened)

  const columns = useMemo<Array<ColumnDef<Service>>>(() => [
    {
      accessorKey: "name",
      header: "Service",
      enableHiding: false,
      cell: ({ row }) => (
        <button type="button" className={cn(figure, rowLink)} onClick={() => setOpened(row.original.name)}>
          {row.original.name}
        </button>
      ),
    },
    { accessorKey: "team", header: "Team", meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge> },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
  ], [])

  return (
    <Frame active="Services" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Services" description={`${services.length} in view · click a name to open it`} />
        <ResourceTable fill data={services} columns={columns} rowId={(s) => s.name} searchText={(s) => `${s.name} ${s.team}`} placeholder="Filter services" noun="service" />
      </Fill>
      {/* Mounted only while open */}
      {open && <ServiceSheet service={open} onClose={() => setOpened(undefined)} />}
    </Frame>
  )
}
