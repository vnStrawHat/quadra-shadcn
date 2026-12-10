// A list read entry by entry (a log, an audit trail): the list at the left and the
// picked entry in a pane at its right, under it on a narrow window. A click picks the
// row; the list stays in place while entries are read.
import { useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"

import { deploys } from "@/components/quadra-shadcn/blocks/dashboard-01/data"
import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import { Blank, Facts, Fill, PageTitle, Pane, StatusBadge, figure, snippet, split } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { ResourceTable } from "@/components/quadra-shadcn/blocks/dashboard-01/resource-table"
import { cn } from "@/lib/utils"

type Deploy = (typeof deploys)[number]
const idOf = (d: Deploy) => `${d.service}@${d.version}`

export default function Page() {
  const [picked, setPicked] = useState<string | undefined>(idOf(deploys[0]))
  const entry = deploys.find((d) => idOf(d) === picked)

  const columns = useMemo<Array<ColumnDef<Deploy>>>(() => [
    { accessorKey: "when", header: "When", enableSorting: false, meta: { className: cn(figure, "text-muted-foreground") } },
    { accessorKey: "service", header: "Service", enableHiding: false, meta: { className: cn(figure, "font-medium") } },
    { accessorKey: "version", header: "Version", meta: { className: figure } },
    { accessorKey: "by", header: "By", meta: { className: cn(figure, "text-muted-foreground") } },
  ], [])

  return (
    <Frame active="Logs" onSelect={() => {}}>
      <Fill>
        <PageTitle title="Deployment log" description={`${deploys.length} entries · last 24 hours · newest first`} />
        <div className={split}>
          <ResourceTable
            fill
            data={deploys}
            columns={columns}
            rowId={idOf}
            searchText={(d) => `${d.service} ${d.version} ${d.by}`}
            placeholder="Filter entries"
            noun="entry"
            // A click anywhere on the row picks it for the pane
            onOpen={(d) => setPicked(idOf(d))}
            selected={(d) => idOf(d) === picked}
            note="Click an entry for its details"
          />
          <Pane title="Entry" note={entry && idOf(entry)}>
            {entry ? (
              <>
                <Facts
                  rows={[
                    ["When", <span className={figure}>{entry.when}</span>],
                    ["Service", <span className={figure}>{entry.service}</span>],
                    ["Version", <span className={figure}>{entry.version}</span>],
                    ["By", <span className={figure}>{entry.by}</span>],
                    ["Result", <StatusBadge tone={entry.tone}>{entry.note}</StatusBadge>],
                  ]}
                />
                <pre className={snippet}>{JSON.stringify(entry, null, 2)}</pre>
              </>
            ) : (
              <Blank>Select an entry to see its details</Blank>
            )}
          </Pane>
        </div>
      </Fill>
    </Frame>
  )
}
