// Mock data for the DevOps console. Everything here is deterministic (no
// Math.random, no Date.now) so the server render matches the client.

export type Health = "healthy" | "degraded" | "down"
export type Env = "production" | "staging" | "development"

export const environments: Array<{ value: Env; label: string }> = [
  { value: "production", label: "Production" },
  { value: "staging", label: "Staging" },
  { value: "development", label: "Development" },
]

// The id of the ui/sonner Toaster mounted by the layout (the root Toaster has none).
export const sonnerId = "devops"

export type Service = {
  id: string
  name: string
  description: string
  team: string
  tier: "critical" | "standard"
  language: string
  health: Health
  version: string
  replicas: number
  maxReplicas: number
  cpu: number
  memory: number
  latencyP95: number
  errorRate: number
  availability: number
  sloTarget: number
  region: string
  lastDeploy: string
  repo: string
}

export const services: Array<Service> = [
  { id: "api-gateway", name: "api-gateway", description: "Edge routing, auth checks and rate limits for every public request.", team: "Platform", tier: "critical", language: "Go", health: "healthy", version: "v3.18.2", replicas: 12, maxReplicas: 40, cpu: 54, memory: 61, latencyP95: 84, errorRate: 0.08, availability: 99.982, sloTarget: 99.95, region: "eu-west-1", lastDeploy: "2h ago", repo: "nimbus/api-gateway" },
  { id: "auth", name: "auth", description: "Sessions, OAuth flows and token issuance.", team: "Identity", tier: "critical", language: "Go", health: "healthy", version: "v2.7.0", replicas: 6, maxReplicas: 20, cpu: 31, memory: 44, latencyP95: 42, errorRate: 0.02, availability: 99.996, sloTarget: 99.95, region: "eu-west-1", lastDeploy: "1d ago", repo: "nimbus/auth" },
  { id: "billing", name: "billing", description: "Invoices, subscriptions and payment provider webhooks.", team: "Payments", tier: "critical", language: "Kotlin", health: "degraded", version: "v5.2.1", replicas: 8, maxReplicas: 16, cpu: 78, memory: 82, latencyP95: 412, errorRate: 1.84, availability: 99.71, sloTarget: 99.9, region: "eu-west-1", lastDeploy: "38m ago", repo: "nimbus/billing" },
  { id: "search", name: "search", description: "Full-text and vector search over the catalog.", team: "Discovery", tier: "standard", language: "Rust", health: "healthy", version: "v1.31.0", replicas: 10, maxReplicas: 30, cpu: 47, memory: 70, latencyP95: 118, errorRate: 0.11, availability: 99.94, sloTarget: 99.9, region: "us-east-1", lastDeploy: "5h ago", repo: "nimbus/search" },
  { id: "checkout", name: "checkout", description: "Cart, pricing and order placement.", team: "Payments", tier: "critical", language: "TypeScript", health: "healthy", version: "v4.9.3", replicas: 9, maxReplicas: 24, cpu: 39, memory: 52, latencyP95: 156, errorRate: 0.21, availability: 99.93, sloTarget: 99.9, region: "eu-west-1", lastDeploy: "3h ago", repo: "nimbus/checkout" },
  { id: "notifications", name: "notifications", description: "Push, SMS and in-app notification fan-out.", team: "Engagement", tier: "standard", language: "TypeScript", health: "down", version: "v2.3.0", replicas: 0, maxReplicas: 12, cpu: 0, memory: 0, latencyP95: 0, errorRate: 100, availability: 98.62, sloTarget: 99.5, region: "us-east-1", lastDeploy: "12m ago", repo: "nimbus/notifications" },
  { id: "inventory", name: "inventory", description: "Stock levels and warehouse reservations.", team: "Commerce", tier: "standard", language: "Java", health: "healthy", version: "v7.0.4", replicas: 4, maxReplicas: 12, cpu: 22, memory: 48, latencyP95: 64, errorRate: 0.04, availability: 99.97, sloTarget: 99.9, region: "eu-central-1", lastDeploy: "2d ago", repo: "nimbus/inventory" },
  { id: "media-cdn", name: "media-cdn", description: "Image resizing and signed media URLs.", team: "Platform", tier: "standard", language: "Go", health: "healthy", version: "v1.12.8", replicas: 5, maxReplicas: 20, cpu: 18, memory: 26, latencyP95: 37, errorRate: 0.01, availability: 99.99, sloTarget: 99.9, region: "global", lastDeploy: "6d ago", repo: "nimbus/media-cdn" },
  { id: "analytics-ingest", name: "analytics-ingest", description: "Event collection into the Kafka pipeline.", team: "Data", tier: "standard", language: "Python", health: "degraded", version: "v0.44.1", replicas: 14, maxReplicas: 32, cpu: 88, memory: 74, latencyP95: 240, errorRate: 0.67, availability: 99.82, sloTarget: 99.5, region: "us-east-1", lastDeploy: "9h ago", repo: "nimbus/analytics-ingest" },
  { id: "recommendations", name: "recommendations", description: "Ranking models behind the home feed.", team: "Discovery", tier: "standard", language: "Python", health: "healthy", version: "v2.15.0", replicas: 6, maxReplicas: 18, cpu: 63, memory: 77, latencyP95: 190, errorRate: 0.15, availability: 99.91, sloTarget: 99.5, region: "us-east-1", lastDeploy: "1d ago", repo: "nimbus/recommendations" },
  { id: "user-profile", name: "user-profile", description: "Profiles, preferences and avatars.", team: "Identity", tier: "standard", language: "TypeScript", health: "healthy", version: "v3.4.2", replicas: 4, maxReplicas: 10, cpu: 19, memory: 35, latencyP95: 58, errorRate: 0.03, availability: 99.98, sloTarget: 99.9, region: "eu-west-1", lastDeploy: "4d ago", repo: "nimbus/user-profile" },
  { id: "email-worker", name: "email-worker", description: "Transactional email queue consumer.", team: "Engagement", tier: "standard", language: "Elixir", health: "healthy", version: "v1.8.0", replicas: 3, maxReplicas: 8, cpu: 12, memory: 21, latencyP95: 0, errorRate: 0.0, availability: 99.99, sloTarget: 99.5, region: "eu-west-1", lastDeploy: "3d ago", repo: "nimbus/email-worker" },
]

export const healthLabel: Record<Health, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  down: "Down",
}

// Tailwind classes for a small status dot.
export const healthDot: Record<Health, string> = {
  healthy: "bg-emerald-500",
  degraded: "bg-amber-500",
  down: "bg-red-500",
}

export function serviceConfig(s: Service) {
  return `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ${s.name}
  namespace: ${s.team.toLowerCase()}
  labels:
    app: ${s.name}
    tier: ${s.tier}
spec:
  replicas: ${s.replicas}
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  template:
    spec:
      containers:
        - name: ${s.name}
          image: registry.nimbus.dev/${s.repo}:${s.version}
          resources:
            requests: { cpu: 250m, memory: 512Mi }
            limits: { cpu: "1", memory: 1Gi }
          readinessProbe:
            httpGet: { path: /healthz, port: 8080 }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ${s.name}
spec:
  minReplicas: 2
  maxReplicas: ${s.maxReplicas}
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
`
}

export const endpoints: Record<string, Array<{ method: string; path: string; p95: number; rps: number }>> = {
  default: [
    { method: "GET", path: "/healthz", p95: 2, rps: 40 },
    { method: "GET", path: "/v1/items", p95: 88, rps: 1240 },
    { method: "POST", path: "/v1/items", p95: 142, rps: 210 },
    { method: "DELETE", path: "/v1/items/:id", p95: 61, rps: 12 },
  ],
}

// --- Deployments -----------------------------------------------------------

export type StageStatus = "succeeded" | "running" | "failed" | "pending" | "skipped"
export type DeployStatus = "succeeded" | "running" | "failed" | "queued" | "rolled back"

export type Stage = { name: string; status: StageStatus; duration: string }

export type Deployment = {
  id: string
  service: string
  version: string
  commit: string
  message: string
  author: string
  env: Env
  strategy: "rolling" | "blue-green" | "canary"
  status: DeployStatus
  started: string
  duration: string
  progress: number
  stages: Array<Stage>
}

const stageNames = ["Build", "Unit tests", "Image scan", "Deploy staging", "Smoke tests", "Deploy production"]

function stages(done: number, last: StageStatus = "succeeded"): Array<Stage> {
  const durations = ["1m 42s", "3m 05s", "48s", "1m 12s", "2m 31s", "4m 10s"]
  return stageNames.map((name, i) => ({
    name,
    status: i < done ? "succeeded" : i === done ? last : "pending",
    duration: i <= done ? durations[i] : "—",
  }))
}

export const deployments: Array<Deployment> = [
  { id: "dep-9182", service: "billing", version: "v5.2.2", commit: "a91f3c2", message: "Retry webhook delivery with jitter", author: "Mara Okafor", env: "production", strategy: "canary", status: "running", started: "4m ago", duration: "4m 12s", progress: 68, stages: stages(4, "running") },
  { id: "dep-9181", service: "search", version: "v1.31.0", commit: "5be20d1", message: "Bump tantivy to 0.22", author: "Leo Brandt", env: "production", strategy: "rolling", status: "succeeded", started: "5h ago", duration: "13m 28s", progress: 100, stages: stages(6) },
  { id: "dep-9180", service: "notifications", version: "v2.3.0", commit: "ee4a019", message: "Move APNs client to HTTP/2 pool", author: "Priya Nair", env: "production", strategy: "rolling", status: "failed", started: "12m ago", duration: "6m 02s", progress: 83, stages: stages(5, "failed") },
  { id: "dep-9179", service: "checkout", version: "v4.9.3", commit: "07c9b8e", message: "Show tax breakdown at step 2", author: "Sam Whitfield", env: "production", strategy: "blue-green", status: "succeeded", started: "3h ago", duration: "11m 47s", progress: 100, stages: stages(6) },
  { id: "dep-9178", service: "api-gateway", version: "v3.18.2", commit: "c3d4e11", message: "Per-tenant rate limit overrides", author: "Mara Okafor", env: "production", strategy: "canary", status: "succeeded", started: "2h ago", duration: "18m 03s", progress: 100, stages: stages(6) },
  { id: "dep-9177", service: "recommendations", version: "v2.16.0-rc.1", commit: "9a0b7f4", message: "New ranking model behind flag", author: "Jun Takahashi", env: "staging", strategy: "rolling", status: "queued", started: "just now", duration: "—", progress: 0, stages: stages(0, "pending") },
  { id: "dep-9176", service: "analytics-ingest", version: "v0.44.1", commit: "1f2e3d4", message: "Batch size 500 → 2000", author: "Ada Lindqvist", env: "production", strategy: "rolling", status: "succeeded", started: "9h ago", duration: "9m 51s", progress: 100, stages: stages(6) },
  { id: "dep-9175", service: "billing", version: "v5.2.1", commit: "b8c7d6e", message: "Prorate seat changes mid-cycle", author: "Mara Okafor", env: "production", strategy: "canary", status: "rolled back", started: "1d ago", duration: "21m 40s", progress: 100, stages: stages(6) },
  { id: "dep-9174", service: "auth", version: "v2.7.0", commit: "44aa21c", message: "Rotate signing keys every 24h", author: "Tomás Ruiz", env: "production", strategy: "blue-green", status: "succeeded", started: "1d ago", duration: "12m 09s", progress: 100, stages: stages(6) },
  { id: "dep-9173", service: "user-profile", version: "v3.4.2", commit: "d0d0cafe", message: "Avatar uploads via signed URLs", author: "Priya Nair", env: "staging", strategy: "rolling", status: "succeeded", started: "2d ago", duration: "8m 15s", progress: 100, stages: stages(6) },
]

export const pipelineLog = `$ docker build -t registry.nimbus.dev/nimbus/billing:v5.2.2 .
#12 [build 4/6] RUN ./gradlew assemble --no-daemon
#12 DONE 98.4s
$ trivy image --severity HIGH,CRITICAL registry.nimbus.dev/nimbus/billing:v5.2.2
Total: 0 (HIGH: 0, CRITICAL: 0)
$ kubectl -n payments apply -f k8s/billing.yaml
deployment.apps/billing configured
$ kubectl -n payments argo rollouts set-weight billing 25
rollout "billing" weight set to 25%
waiting for analysis run billing-9182-1 ...
✔ error-rate < 1%     (0.41%)
✔ p95 latency < 300ms (241ms)
$ kubectl -n payments argo rollouts promote billing
rollout "billing" promoted (weight 50%)`

// --- Incidents ---------------------------------------------------------------

export type Severity = "SEV1" | "SEV2" | "SEV3"
export type IncidentStatus = "investigating" | "identified" | "monitoring" | "resolved"

export type TimelineEntry = { time: string; author: string; kind: "alert" | "update" | "action" | "resolved"; text: string }

export type Incident = {
  id: string
  title: string
  severity: Severity
  status: IncidentStatus
  service: string
  commander: string
  started: string
  duration: string
  impact: string
  timeline: Array<TimelineEntry>
}

export const incidents: Array<Incident> = [
  {
    id: "INC-2041",
    title: "Notifications pods crash-looping after v2.3.0",
    severity: "SEV1",
    status: "identified",
    service: "notifications",
    commander: "Priya Nair",
    started: "14:02 UTC",
    duration: "12m",
    impact: "No push or SMS notifications are being delivered. In-app inbox unaffected.",
    timeline: [
      { time: "14:02", author: "PagerDuty", kind: "alert", text: "notifications: 0/6 pods ready (CrashLoopBackOff)." },
      { time: "14:03", author: "Priya Nair", kind: "update", text: "Acknowledged. Taking incident command." },
      { time: "14:05", author: "Priya Nair", kind: "update", text: "Crash on boot: APNs pool fails to read the new certificate path." },
      { time: "14:08", author: "Leo Brandt", kind: "action", text: "Paused the rollout and froze deploys for the Engagement namespace." },
      { time: "14:11", author: "Priya Nair", kind: "update", text: "Root cause identified. Preparing rollback to v2.2.4." },
    ],
  },
  {
    id: "INC-2040",
    title: "Elevated billing latency on webhook retries",
    severity: "SEV2",
    status: "monitoring",
    service: "billing",
    commander: "Mara Okafor",
    started: "13:20 UTC",
    duration: "54m",
    impact: "Invoice webhooks delayed up to 4 minutes. No data loss.",
    timeline: [
      { time: "13:20", author: "Grafana", kind: "alert", text: "billing p95 latency > 400ms for 5m." },
      { time: "13:24", author: "Mara Okafor", kind: "update", text: "Retry storm from payment provider after their maintenance window." },
      { time: "13:40", author: "Mara Okafor", kind: "action", text: "Canary v5.2.2 adds jitter to retries; rolling out at 25%." },
      { time: "13:58", author: "Mara Okafor", kind: "update", text: "Latency recovering on canary pods. Monitoring." },
    ],
  },
  {
    id: "INC-2039",
    title: "analytics-ingest consumer lag above 2M events",
    severity: "SEV3",
    status: "investigating",
    service: "analytics-ingest",
    commander: "Ada Lindqvist",
    started: "11:47 UTC",
    duration: "2h 27m",
    impact: "Dashboards are ~20 minutes behind. Product features unaffected.",
    timeline: [
      { time: "11:47", author: "Kafka exporter", kind: "alert", text: "Consumer group ingest-main lag 2.1M." },
      { time: "11:55", author: "Ada Lindqvist", kind: "update", text: "CPU-bound on JSON decoding. Scaling out to 14 replicas." },
    ],
  },
  {
    id: "INC-2038",
    title: "Search returning stale results in us-east-1",
    severity: "SEV2",
    status: "resolved",
    service: "search",
    commander: "Leo Brandt",
    started: "Yesterday 09:12 UTC",
    duration: "1h 06m",
    impact: "About 8% of queries served from an index two hours old.",
    timeline: [
      { time: "09:12", author: "Synthetic check", kind: "alert", text: "Freshness probe failed in us-east-1." },
      { time: "09:30", author: "Leo Brandt", kind: "action", text: "Restarted the indexer leader." },
      { time: "10:18", author: "Leo Brandt", kind: "resolved", text: "Index caught up. Resolved." },
    ],
  },
]

export const severityClass: Record<Severity, string> = {
  SEV1: "bg-red-500/15 text-red-600 dark:text-red-400",
  SEV2: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  SEV3: "bg-sky-500/15 text-sky-700 dark:text-sky-400",
}

// --- Logs --------------------------------------------------------------------

export type LogLevel = "debug" | "info" | "warn" | "error"

export type LogLine = {
  id: number
  time: string
  level: LogLevel
  service: string
  message: string
  traceId: string
  attrs: Record<string, string | number>
}

const logTemplates: Array<{ level: LogLevel; service: string; message: string; attrs: Record<string, string | number> }> = [
  { level: "info", service: "api-gateway", message: "GET /v1/orders 200", attrs: { status: 200, duration_ms: 42, route: "/v1/orders" } },
  { level: "info", service: "checkout", message: "order placed", attrs: { order_id: "ord_8f2k", amount: 129.9, currency: "EUR" } },
  { level: "debug", service: "search", message: "query planned", attrs: { shards: 6, cache: "hit" } },
  { level: "warn", service: "billing", message: "webhook retry scheduled", attrs: { attempt: 3, backoff_ms: 4200, provider: "stripe" } },
  { level: "info", service: "auth", message: "token issued", attrs: { grant: "refresh_token", ttl_s: 3600 } },
  { level: "error", service: "notifications", message: "failed to load APNs certificate", attrs: { path: "/etc/apns/cert.p8", errno: "ENOENT" } },
  { level: "info", service: "api-gateway", message: "POST /v1/checkout 201", attrs: { status: 201, duration_ms: 156, route: "/v1/checkout" } },
  { level: "warn", service: "analytics-ingest", message: "consumer lag high", attrs: { lag: 2104331, partition: 7 } },
  { level: "debug", service: "recommendations", message: "model scored candidates", attrs: { candidates: 500, model: "rank-v14" } },
  { level: "error", service: "billing", message: "upstream timeout", attrs: { upstream: "payments-provider", timeout_ms: 5000 } },
  { level: "info", service: "inventory", message: "reservation confirmed", attrs: { sku: "SKU-44812", qty: 2 } },
  { level: "info", service: "media-cdn", message: "resized image", attrs: { width: 640, format: "avif", bytes: 48211 } },
]

function pad(n: number, w = 2) {
  return String(n).padStart(w, "0")
}

function logTime(i: number) {
  const ms = 14 * 3600 * 1000 + 2 * 60 * 1000 + i * 1373
  const h = Math.floor(ms / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(ms % 1000, 3)}`
}

export function makeLog(i: number): LogLine {
  const t = logTemplates[(i * 7) % logTemplates.length]
  return {
    id: i,
    time: logTime(i),
    level: t.level,
    service: t.service,
    message: t.message,
    traceId: ((i * 2654435761) >>> 0).toString(16).padStart(8, "0"),
    attrs: t.attrs,
  }
}

export const initialLogs: Array<LogLine> = Array.from({ length: 120 }, (_, i) => makeLog(i))

export const logLevelClass: Record<LogLevel, string> = {
  debug: "text-muted-foreground",
  info: "text-sky-600 dark:text-sky-400",
  warn: "text-amber-600 dark:text-amber-400",
  error: "text-red-600 dark:text-red-400",
}

// --- Metrics -----------------------------------------------------------------

export const traffic = Array.from({ length: 24 }, (_, h) => {
  const wave = Math.sin(((h - 6) / 24) * Math.PI * 2)
  return {
    hour: `${pad(h)}:00`,
    requests: Math.round(18000 + wave * 9000 + (h % 5) * 600),
    errors: Math.round(40 + Math.max(0, wave) * 60 + (h === 14 ? 420 : 0) + (h % 3) * 8),
    p50: Math.round(38 + wave * 6 + (h % 4)),
    p95: Math.round(120 + wave * 30 + (h === 13 || h === 14 ? 180 : 0) + (h % 6) * 3),
    p99: Math.round(260 + wave * 50 + (h === 13 || h === 14 ? 340 : 0) + (h % 7) * 5),
  }
})

export const statusCodes = [
  { code: "2xx", share: 94.1, fill: "var(--color-2xx)" },
  { code: "3xx", share: 3.2, fill: "var(--color-3xx)" },
  { code: "4xx", share: 2.1, fill: "var(--color-4xx)" },
  { code: "5xx", share: 0.6, fill: "var(--color-5xx)" },
]

export const deploysPerDay = [
  { day: "Mon", succeeded: 14, failed: 1 },
  { day: "Tue", succeeded: 18, failed: 2 },
  { day: "Wed", succeeded: 22, failed: 0 },
  { day: "Thu", succeeded: 17, failed: 3 },
  { day: "Fri", succeeded: 9, failed: 1 },
  { day: "Sat", succeeded: 2, failed: 0 },
  { day: "Sun", succeeded: 1, failed: 0 },
]

export function serviceSeries(s: Service) {
  const seed = s.name.length
  return Array.from({ length: 12 }, (_, i) => ({
    t: `${pad(i * 2)}:00`,
    cpu: Math.min(100, Math.round(s.cpu * (0.7 + 0.3 * Math.abs(Math.sin(i + seed))))),
    memory: Math.min(100, Math.round(s.memory * (0.85 + 0.15 * Math.abs(Math.cos(i * 0.7 + seed))))),
  }))
}

// --- Infrastructure ----------------------------------------------------------

export type NodePool = { name: string; instance: string; nodes: number; min: number; max: number; cpu: number; memory: number }
export type Cluster = {
  id: string
  name: string
  provider: "AWS" | "GCP"
  region: string
  version: string
  status: Health
  pods: number
  pools: Array<NodePool>
}

export const clusters: Array<Cluster> = [
  { id: "prod-eu", name: "prod-eu-west-1", provider: "AWS", region: "Ireland", version: "1.30.4", status: "healthy", pods: 412, pools: [
    { name: "general", instance: "m7i.2xlarge", nodes: 18, min: 6, max: 40, cpu: 58, memory: 66 },
    { name: "memory", instance: "r7i.4xlarge", nodes: 6, min: 3, max: 12, cpu: 41, memory: 79 },
  ] },
  { id: "prod-us", name: "prod-us-east-1", provider: "AWS", region: "N. Virginia", version: "1.30.4", status: "degraded", pods: 368, pools: [
    { name: "general", instance: "m7i.2xlarge", nodes: 14, min: 6, max: 40, cpu: 81, memory: 72 },
    { name: "gpu", instance: "g5.2xlarge", nodes: 4, min: 0, max: 8, cpu: 64, memory: 58 },
  ] },
  { id: "prod-de", name: "prod-eu-central-1", provider: "GCP", region: "Frankfurt", version: "1.29.8", status: "healthy", pods: 121, pools: [
    { name: "general", instance: "n2-standard-8", nodes: 6, min: 3, max: 20, cpu: 34, memory: 49 },
  ] },
  { id: "staging", name: "staging-eu-west-1", provider: "AWS", region: "Ireland", version: "1.31.0", status: "healthy", pods: 203, pools: [
    { name: "spot", instance: "m7i.xlarge", nodes: 8, min: 2, max: 16, cpu: 27, memory: 38 },
  ] },
]

// --- On-call -----------------------------------------------------------------

export type Person = { name: string; initials: string; handle: string; timezone: string; role: string }

export const people: Record<string, Person> = {
  priya: { name: "Priya Nair", initials: "PN", handle: "@priya", timezone: "Europe/London", role: "SRE" },
  leo: { name: "Leo Brandt", initials: "LB", handle: "@leo", timezone: "Europe/Berlin", role: "Backend" },
  mara: { name: "Mara Okafor", initials: "MO", handle: "@mara", timezone: "Europe/Lisbon", role: "Payments" },
  ada: { name: "Ada Lindqvist", initials: "AL", handle: "@ada", timezone: "Europe/Stockholm", role: "Data" },
  jun: { name: "Jun Takahashi", initials: "JT", handle: "@jun", timezone: "Asia/Tokyo", role: "ML" },
  tomas: { name: "Tomás Ruiz", initials: "TR", handle: "@tomas", timezone: "America/Mexico_City", role: "Identity" },
}

export const rotations = [
  { team: "Platform", primary: "priya", secondary: "leo", until: "Mon 09:00", escalation: "15 min" },
  { team: "Payments", primary: "mara", secondary: "tomas", until: "Wed 09:00", escalation: "10 min" },
  { team: "Data", primary: "ada", secondary: "jun", until: "Tue 09:00", escalation: "30 min" },
  { team: "Identity", primary: "tomas", secondary: "priya", until: "Fri 09:00", escalation: "15 min" },
]

export const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
// Who holds the Platform pager on each day of this week and the next.
export const platformSchedule = [
  ["priya", "priya", "priya", "leo", "leo", "leo", "leo"],
  ["ada", "ada", "ada", "jun", "jun", "priya", "priya"],
]

// --- Status ticker -----------------------------------------------------------

export const ticker = [
  { label: "api-gateway", value: "84 ms p95", health: "healthy" as Health },
  { label: "billing", value: "1.84% errors", health: "degraded" as Health },
  { label: "notifications", value: "0/6 pods", health: "down" as Health },
  { label: "search", value: "99.94% uptime", health: "healthy" as Health },
  { label: "checkout", value: "312 orders/min", health: "healthy" as Health },
  { label: "analytics-ingest", value: "lag 2.1M", health: "degraded" as Health },
  { label: "auth", value: "42 ms p95", health: "healthy" as Health },
]

export const releases = [
  { title: "Canary analysis now gates billing", body: "Error rate and p95 are checked at 25% and 50% before promotion.", tag: "Pipelines", accent: "from-sky-500/20" },
  { title: "Kubernetes 1.31 on staging", body: "Production clusters follow on the 12th after a week of soak.", tag: "Clusters", accent: "from-violet-500/20" },
  { title: "Log retention raised to 30 days", body: "Error and warn levels are kept for 90 days.", tag: "Logs", accent: "from-emerald-500/20" },
  { title: "New on-call handoff checklist", body: "Every handoff now posts open incidents to #oncall.", tag: "On-call", accent: "from-amber-500/20" },
]

export const envVars = `# billing · production
DATABASE_URL=postgres://billing@pg-main.internal:5432/billing
REDIS_URL=redis://cache-01.internal:6379/2
PAYMENTS_PROVIDER=stripe
WEBHOOK_MAX_RETRIES=8
WEBHOOK_RETRY_JITTER_MS=750
FEATURE_PRORATION=true
OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4317`
