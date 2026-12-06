import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Label, Pie, PieChart, XAxis, YAxis } from "recharts"
import {
  ArrowUpRight,
  ClipboardCheck,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react"

import {
  ago,
  auditEvents,
  authMethods,
  formatDate,
  initials,
  mfaByDepartment,
  numberFormat,
  reviews,
  signIns,
  userById,
  users,
} from "@/examples/iam/data"
import { PageHeader } from "@/examples/iam/page"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Route = createFileRoute("/examples/iam/")({
  component: Overview,
})

const signInConfig = {
  success: { label: "Successful", color: "var(--chart-3)" },
  failed: { label: "Failed", color: "var(--chart-1)" },
} satisfies ChartConfig

const mfaConfig = {
  enrolled: { label: "Enrolled", color: "var(--chart-2)" },
  missing: { label: "Missing", color: "var(--chart-5)" },
} satisfies ChartConfig

const methodConfig = {
  count: { label: "Users" },
  passkey: { label: "Passkey", color: "var(--chart-2)" },
  totp: { label: "Authenticator app", color: "var(--chart-3)" },
  sms: { label: "SMS", color: "var(--chart-4)" },
  none: { label: "None", color: "var(--chart-1)" },
} satisfies ChartConfig

const enrolled = users.filter((u) => u.mfa).length
const active = users.filter((u) => u.status === "active").length
const riskyAdmins = users.filter((u) => !u.mfa && ["owner", "admin"].includes(u.role))
const pending = reviews.flatMap((r) => r.items).filter((i) => i.decision === "pending").length
const failed24h = auditEvents.filter((e) => e.result === "failure" && e.at > signIns[28].date).length
const totalMethods = authMethods.reduce((sum, m) => sum + m.count, 0)

const stats = [
  { label: "Active users", value: numberFormat.format(active), delta: "+4", up: true, note: "3 joined this week", icon: Users },
  { label: "MFA coverage", value: `${Math.round((enrolled / users.length) * 100)}%`, delta: "+6%", up: true, note: `${users.length - enrolled} people without a second factor`, icon: ShieldCheck },
  { label: "Failed sign-ins (24h)", value: numberFormat.format(failed24h), delta: "-12%", up: false, note: "Mostly CLI token expiry", icon: XCircle },
  { label: "Pending reviews", value: numberFormat.format(pending), delta: "2 due", up: true, note: `Next due ${formatDate(reviews[0].due)}`, icon: ClipboardCheck },
]

function Overview() {
  const [range, setRange] = useState("30d")
  const [loading, setLoading] = useState(false)
  const series = range === "7d" ? signIns.slice(-7) : signIns

  const refresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 900)
  }

  return (
    <>
      <PageHeader title="Overview" description="Identity posture for Northwind Labs at a glance.">
        <Button variant="outline" onClick={refresh} disabled={loading}>
          <RefreshCw data-icon="inline-start" className={loading ? "animate-spin" : undefined} />
          Refresh
        </Button>
      </PageHeader>

      {riskyAdmins.length > 0 && (
        <Alert className="border-amber-500/30 bg-amber-500/5 text-amber-800 dark:text-amber-300">
          <ShieldAlert />
          <AlertTitle>
            {riskyAdmins.length} privileged {riskyAdmins.length === 1 ? "account has" : "accounts have"} no MFA
          </AlertTitle>
          <AlertDescription>
            {riskyAdmins.map((u) => u.name).join(", ")} can change access for everyone. Enforce MFA for
            admins in security settings.
          </AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline" nativeButton={false} render={<Link to="/examples/iam/settings" />}>
              Enforce
            </Button>
          </AlertAction>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <stat.icon className="size-4" />
                {stat.label}
              </CardDescription>
              {loading ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                <CardTitle className="text-3xl font-semibold tabular-nums">{stat.value}</CardTitle>
              )}
              <CardAction>
                <Badge variant="outline">
                  {stat.up ? <TrendingUp /> : <TrendingDown />}
                  {stat.delta}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {loading ? <Skeleton className="h-4 w-40" /> : stat.note}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sign-ins</CardTitle>
            <CardDescription>Successful and failed authentications per day</CardDescription>
            <CardAction>
              <Tabs value={range} onValueChange={(value) => setRange(String(value))}>
                <TabsList>
                  <TabsTrigger value="7d">7 days</TabsTrigger>
                  <TabsTrigger value="30d">30 days</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardAction>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="aspect-[3/1] w-full" />
            ) : (
              <ChartContainer config={signInConfig} className="aspect-auto h-64 w-full">
                <AreaChart data={series} margin={{ left: -16, right: 8 }}>
                  <defs>
                    <linearGradient id="fill-success" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    minTickGap={24}
                    tickFormatter={(value: string) => formatDate(value, "MMM d")}
                  />
                  <YAxis tickLine={false} axisLine={false} width={48} />
                  <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        indicator="dot"
                        labelFormatter={(value) => formatDate(String(value), "EEE, MMM d")}
                      />
                    }
                  />
                  <Area dataKey="success" type="monotone" fill="url(#fill-success)" stroke="var(--color-success)" />
                  <Area dataKey="failed" type="monotone" fill="var(--color-failed)" fillOpacity={0.15} stroke="var(--color-failed)" />
                  <ChartLegend content={<ChartLegendContent />} />
                </AreaChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Second factors</CardTitle>
            <CardDescription>Strongest method per person</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <ChartContainer config={methodConfig} className="mx-auto aspect-square max-h-60">
              <PieChart>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="method" />} />
                <Pie data={authMethods} dataKey="count" nameKey="method" innerRadius={60} strokeWidth={4}>
                  <Label
                    content={({ viewBox }) =>
                      viewBox && "cx" in viewBox && "cy" in viewBox ? (
                        <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                          <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-2xl font-semibold">
                            {Math.round(((totalMethods - authMethods[3].count) / totalMethods) * 100)}%
                          </tspan>
                          <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 20} className="fill-muted-foreground text-xs">
                            protected
                          </tspan>
                        </text>
                      ) : null
                    }
                  />
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="method" />} className="flex-wrap" />
              </PieChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="text-sm text-muted-foreground">
            Passkeys up 18% since the October rollout.
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>MFA enrollment by department</CardTitle>
            <CardDescription>People with and without a second factor</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={mfaConfig} className="aspect-auto h-64 w-full">
              <BarChart data={mfaByDepartment} margin={{ left: -24 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="department" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v: string) => v.slice(0, 3)} />
                <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="enrolled" stackId="mfa" fill="var(--color-enrolled)" radius={[0, 0, 4, 4]} />
                <Bar dataKey="missing" stackId="mfa" fill="var(--color-missing)" radius={[4, 4, 0, 0]} />
                <ChartLegend content={<ChartLegendContent />} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Latest events from the audit log</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/examples/iam/audit" />}>
                View all
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ItemGroup>
              {auditEvents.slice(0, 6).map((event, i) => {
                const actor = userById(event.actor)
                return (
                  <div key={event.id}>
                    {i > 0 && <ItemSeparator />}
                    <Item size="sm" className="px-0">
                      <ItemMedia>
                        <Avatar size="sm">
                          <AvatarFallback>{initials(actor?.name ?? "?")}</AvatarFallback>
                        </Avatar>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>
                          {actor?.name}
                          <code className="text-xs font-normal text-muted-foreground">{event.action}</code>
                        </ItemTitle>
                        <ItemDescription>
                          {event.target} · {event.ip}
                        </ItemDescription>
                      </ItemContent>
                      <ItemActions className="flex-col items-end gap-1">
                        <Badge variant={event.result === "failure" ? "destructive" : "secondary"}>{event.result}</Badge>
                        <span className="text-xs text-muted-foreground">{ago(event.at)}</span>
                      </ItemActions>
                    </Item>
                  </div>
                )
              })}
            </ItemGroup>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
