// A page in sections: `PageTabs` under the title. A tab starts with its head (its label
// and one line about it), then its one body, a card panel or a plain table. A tab that
// is a list with its own toolbar has no head: the toolbar starts under the strip.
import { useMemo } from "react"
import type { ColumnDef } from "@tanstack/react-table"

import { deploys, services } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Cell, Cells, Facts, Fill, PageTabs, PageTitle, Panel, StatusBadge, figure } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { cn } from "@/lib/utils"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

type Deploy = (typeof deploys)[number]
const failed = deploys.filter((d) => d.tone === "bad").length

export default function Page() {
  const columns = useMemo<Array<ColumnDef<Deploy>>>(() => [
    { accessorKey: "service", header: "Service", enableHiding: false, meta: { className: cn(figure, "font-medium") } },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
    { accessorKey: "by", header: "By", meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "when", header: "When", enableSorting: false, meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "note", header: "Result", cell: ({ row }) => <StatusBadge tone={row.original.tone}>{row.original.note}</StatusBadge> },
  ], [])

  return (
    <Frame active="Deployments" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Deployments" description={`${deploys.length} in the last 24 hours · ${failed} failed · ${services.length} services`} />
        <PageTabs
          label="Deployment sections"
          tabs={[
            {
              value: "history",
              label: "History",
              // A list: no note, so no head
              content: (
                <ResourceTable
                  fill
                  data={deploys}
                  columns={columns}
                  rowId={(d) => `${d.service} ${d.version}`}
                  searchText={(d) => `${d.service} ${d.version} ${d.by}`}
                  placeholder="Filter deployments"
                  noun="deployment"
                />
              ),
            },
            {
              value: "policy",
              label: "Policy",
              note: "The guard rails every roll-out to production passes · changes are audited",
              content: (
                <Panel>
                  <Cells>
                    <Cell title="Roll-out" flush>
                      <Facts
                        rows={[
                          ["Strategy", "One replica at a time"],
                          ["Window", "Weekdays, 09:00 to 17:00"],
                          ["Approvals", <span className={figure}>2</span>],
                          ["Rollback after", <span className={figure}>3 failed probes</span>],
                        ]}
                      />
                    </Cell>
                  </Cells>
                  <Cells grow>
                    <Cell title="Freeze" note="no roll-out starts while on">
                      <Field orientation="horizontal">
                        <Switch id="deploy-freeze" />
                        <FieldContent>
                          <FieldLabel htmlFor="deploy-freeze">Freeze deployments</FieldLabel>
                          <FieldDescription>Running roll-outs finish; new ones wait</FieldDescription>
                        </FieldContent>
                      </Field>
                    </Cell>
                  </Cells>
                </Panel>
              ),
            },
          ]}
        />
      </Fill>
    </Frame>
  )
}
