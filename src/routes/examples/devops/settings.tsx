import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { Plus, ShieldAlert, Trash2, Webhook } from "lucide-react"
import { toast } from "sonner"

import { envVars, sonnerId } from "@/examples/devops/data"
import { cell, foot, head, joined, panel } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/ui/code-block"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Route = createFileRoute("/examples/devops/settings")({
  component: SettingsPage,
})

const regions = [
  { value: "eu-west-1", label: "eu-west-1 (Ireland)" },
  { value: "eu-central-1", label: "eu-central-1 (Frankfurt)" },
  { value: "us-east-1", label: "us-east-1 (N. Virginia)" },
]

function SettingsPage() {
  const [region, setRegion] = useState("eu-west-1")
  const [approval, setApproval] = useState(true)
  const [freeze, setFreeze] = useState(false)
  const [threshold, setThreshold] = useState(2)
  const [hooks, setHooks] = useState<Array<{ id: number; url: string }>>([])

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-medium">Environment settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Production · applies to every service in this environment.</p>
      </div>

      <Card className={cn(panel, joined)}>
        {/* The warning as a full-width row, ruled off like a cell */}
        <Alert className="rounded-none border-0 px-4">
          <ShieldAlert />
          <AlertTitle>You are editing production</AlertTitle>
          <AlertDescription>Changes are audited and take effect on the next deploy.</AlertDescription>
        </Alert>

        <Tabs defaultValue="general" className="flex-1 gap-0 bg-(--panel,var(--sidebar))">
          <TabsList variant="line" className="w-full justify-start rounded-none border-b bg-card px-2">
            <TabsTrigger value="general" className="flex-none">General</TabsTrigger>
            <TabsTrigger value="variables" className="flex-none">Variables</TabsTrigger>
            <TabsTrigger value="webhooks" className="flex-none">Webhooks</TabsTrigger>
          </TabsList>

          {/* The form held to a readable width; the footer's button lines up with its edge */}
          <TabsContent value="general" className={cn(cell, "flex-none")}>
            <CardHeader className={head}>
              <CardTitle>Deploy policy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex max-w-3xl flex-col gap-4">
                <p className="text-muted-foreground">Guard rails for every pipeline that targets production.</p>
                <FieldGroup>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="env-name">Display name</FieldLabel>
                      <Input id="env-name" defaultValue="Production" />
                    </Field>
                    <Field>
                      <FieldLabel>Primary region</FieldLabel>
                      <Select items={regions} value={region} onValueChange={(v) => v && setRegion(v)}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {regions.map((r) => (
                              <SelectItem key={r.value} value={r.value}>
                                {r.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>
                  <FieldSeparator />
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="env-approval">Require approval</FieldLabel>
                      <FieldDescription>A second engineer approves every production deploy.</FieldDescription>
                    </FieldContent>
                    <Switch id="env-approval" checked={approval} onCheckedChange={setApproval} />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="env-freeze">Friday freeze</FieldLabel>
                      <FieldDescription>Block deploys from Friday 15:00 to Monday 09:00.</FieldDescription>
                    </FieldContent>
                    <Switch id="env-freeze" checked={freeze} onCheckedChange={setFreeze} />
                  </Field>
                  <Field>
                    <div className="flex items-baseline justify-between">
                      <FieldLabel>Auto-rollback threshold</FieldLabel>
                      <span className="text-sm font-medium tabular-nums">{threshold.toFixed(1)}% errors</span>
                    </div>
                    <Slider
                      min={0.5}
                      max={10}
                      step={0.5}
                      value={[threshold]}
                      onValueChange={(v) => setThreshold(Array.isArray(v) ? v[0] : (v as number))}
                    />
                    <FieldDescription>Canaries roll back when the 5-minute error rate crosses this line.</FieldDescription>
                  </Field>
                </FieldGroup>
              </div>
            </CardContent>
            <CardFooter className={foot}>
              <div className="flex w-full max-w-3xl justify-end">
                <Button size="sm" onClick={() => toast.success("Deploy policy saved", { toasterId: sonnerId })}>
                  Save changes
                </Button>
              </div>
            </CardFooter>
          </TabsContent>

          <TabsContent value="variables" className="p-4 *:max-w-3xl">
            <CodeBlock code={envVars} language="dotenv" filename="production.env" showLineNumbers />
            <p className="mt-2 text-xs text-muted-foreground">Secrets are stored in Vault and never shown here.</p>
          </TabsContent>

          <TabsContent value="webhooks" className="grid content-start gap-3 p-4 *:max-w-3xl">
            {hooks.length === 0 ? (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Webhook />
                  </EmptyMedia>
                  <EmptyTitle>No webhooks yet</EmptyTitle>
                  <EmptyDescription>Send deploy and incident events to Slack, Teams or your own endpoint.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button size="sm" onClick={() => setHooks([{ id: 1, url: "https://hooks.slack.com/services/T000/B000/deploys" }])}>
                    <Plus />
                    Add webhook
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              hooks.map((h) => (
                <Item key={h.id} variant="outline">
                  <ItemMedia variant="icon">
                    <Webhook />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Slack · #deploys</ItemTitle>
                    <ItemDescription className="font-mono text-xs">{h.url}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button size="icon-sm" variant="ghost" aria-label="Remove webhook" onClick={() => setHooks([])}>
                      <Trash2 />
                    </Button>
                  </ItemActions>
                </Item>
              ))
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </>
  )
}
