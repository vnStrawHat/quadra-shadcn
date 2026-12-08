// Mock data for the Kubernetes dashboard. Every value comes from a seeded generator
// at module load, never Math.random or Date.now while rendering, so the server and
// the browser draw the same cluster. Ages are minutes before a fixed "now".

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = mulberry32(20261206)
const int = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min
const pick = <T,>(list: ReadonlyArray<T>) => list[Math.floor(rand() * list.length)]
const hash = (n: number) => Array.from({ length: n }, () => "bcdfghjklmnpqrstvwxz2456789"[int(0, 26)]).join("")

export const sonnerId = "k8s"

export const clusters = [
  { value: "prod-eu-1", label: "prod-eu-1", region: "eu-west-1", version: "v1.31.4" },
  { value: "staging-us-1", label: "staging-us-1", region: "us-east-1", version: "v1.32.0" },
]

export const namespaces = ["default", "kube-system", "ingress-nginx", "monitoring", "payments", "storefront", "data"] as const
export type Namespace = (typeof namespaces)[number]

// "3d 4h", "17m": how kubectl shows an age.
export function formatAge(minutes: number) {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  if (h < 24) return `${h}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`
  const d = Math.floor(h / 24)
  return `${d}d${h % 24 ? ` ${h % 24}h` : ""}`
}

// The status dot of every kind, by its status text.
export type Tone = "ok" | "warn" | "bad" | "info" | "idle"
// A dot is coloured only when the state is not the healthy one: ok is as quiet as idle.
export const toneDot: Record<Tone, string> = {
  ok: "bg-muted-foreground/50",
  warn: "bg-amber-500",
  bad: "bg-destructive",
  info: "bg-sky-500",
  idle: "bg-muted-foreground/50",
}

// ---- Nodes -------------------------------------------------------------------

export type NodeStatus = "Ready" | "NotReady" | "SchedulingDisabled"
export type KNode = {
  name: string
  role: "control-plane" | "worker"
  status: NodeStatus
  instance: string
  zone: string
  version: string
  cpuCores: number
  memoryGi: number
  cpu: number
  memory: number
  podCapacity: number
  age: number
  internalIp: string
  kernel: string
  runtime: string
}

const zones = ["eu-west-1a", "eu-west-1b", "eu-west-1c"]
export const nodes: Array<KNode> = Array.from({ length: 9 }, (_, i) => {
  const control = i < 3
  const status: NodeStatus = i === 7 ? "NotReady" : i === 8 ? "SchedulingDisabled" : "Ready"
  return {
    name: control ? `cp-${i + 1}` : `worker-${String(i - 2).padStart(2, "0")}`,
    role: control ? "control-plane" : "worker",
    status,
    instance: control ? "m6i.large" : pick(["m6i.2xlarge", "m6i.2xlarge", "r6i.2xlarge"]),
    zone: zones[i % 3],
    version: "v1.31.4",
    cpuCores: control ? 2 : 8,
    memoryGi: control ? 8 : 32,
    cpu: status === "NotReady" ? 0 : control ? int(18, 34) : int(32, 91),
    memory: status === "NotReady" ? 0 : control ? int(40, 58) : int(41, 88),
    podCapacity: control ? 29 : 58,
    age: control ? 60 * 24 * 212 : int(60 * 24 * 3, 60 * 24 * 60),
    internalIp: `10.0.${i % 3}.${int(10, 250)}`,
    kernel: "6.1.115-126.197.amzn2023",
    runtime: "containerd://1.7.23",
  }
})

export const nodeTone: Record<NodeStatus, Tone> = { Ready: "ok", NotReady: "bad", SchedulingDisabled: "warn" }

// ---- Deployments and their pods ----------------------------------------------

export type DeploymentStatus = "Available" | "Progressing" | "Degraded"
export type Deployment = {
  name: string
  namespace: Namespace
  replicas: number
  ready: number
  upToDate: number
  image: string
  strategy: "RollingUpdate" | "Recreate"
  status: DeploymentStatus
  age: number
  labels: Record<string, string>
  cpuRequest: number
  memoryRequest: number
}

// [name, namespace, image, replicas, ready]
const deploymentSeeds: Array<[string, Namespace, string, number, number]> = [
  ["coredns", "kube-system", "registry.k8s.io/coredns/coredns:v1.11.3", 2, 2],
  ["metrics-server", "kube-system", "registry.k8s.io/metrics-server/metrics-server:v0.7.2", 1, 1],
  ["aws-load-balancer-controller", "kube-system", "public.ecr.aws/eks/aws-load-balancer-controller:v2.9.2", 2, 2],
  ["ingress-nginx-controller", "ingress-nginx", "registry.k8s.io/ingress-nginx/controller:v1.11.3", 3, 3],
  ["prometheus-server", "monitoring", "quay.io/prometheus/prometheus:v2.55.1", 1, 1],
  ["grafana", "monitoring", "grafana/grafana:11.3.1", 1, 1],
  ["alertmanager", "monitoring", "quay.io/prometheus/alertmanager:v0.27.0", 2, 2],
  ["payments-api", "payments", "ghcr.io/northwind/payments-api:4.12.0", 6, 6],
  ["ledger", "payments", "ghcr.io/northwind/ledger:2.3.1", 3, 2],
  ["fraud-scorer", "payments", "ghcr.io/northwind/fraud-scorer:1.8.4", 4, 4],
  ["webhooks", "payments", "ghcr.io/northwind/webhooks:3.0.2", 2, 0],
  ["storefront-web", "storefront", "ghcr.io/northwind/storefront-web:9.4.0", 8, 8],
  ["catalog", "storefront", "ghcr.io/northwind/catalog:5.1.7", 4, 4],
  ["cart", "storefront", "ghcr.io/northwind/cart:3.9.0", 4, 3],
  ["search", "storefront", "ghcr.io/northwind/search:2.2.5", 3, 3],
  ["recommendations", "storefront", "ghcr.io/northwind/recommendations:1.15.0", 2, 2],
  ["etl-scheduler", "data", "ghcr.io/northwind/etl-scheduler:0.9.3", 1, 1],
  ["kafka-connect", "data", "confluentinc/cp-kafka-connect:7.7.1", 3, 3],
  ["feature-store", "data", "ghcr.io/northwind/feature-store:0.21.0", 2, 2],
  ["hello-world", "default", "nginxdemos/hello:0.4", 1, 1],
]

export const deployments: Array<Deployment> = deploymentSeeds.map(([name, namespace, image, replicas, ready]) => ({
  name,
  namespace,
  replicas,
  ready,
  upToDate: name === "cart" ? replicas - 1 : replicas,
  image,
  strategy: name === "ledger" ? "Recreate" : "RollingUpdate",
  status: ready === 0 ? "Degraded" : ready < replicas ? "Progressing" : "Available",
  age: name === "cart" ? 9 : int(60 * 5, 60 * 24 * 90),
  labels: { app: name, "app.kubernetes.io/part-of": namespace === "kube-system" ? "platform" : namespace },
  cpuRequest: pick([100, 250, 500]),
  memoryRequest: pick([128, 256, 512, 1024]),
}))

export const deploymentTone: Record<DeploymentStatus, Tone> = { Available: "ok", Progressing: "info", Degraded: "bad" }

export type PodStatus = "Running" | "Pending" | "ContainerCreating" | "CrashLoopBackOff" | "Completed" | "Error"
export type Pod = {
  name: string
  namespace: Namespace
  owner: string
  ownerKind: "Deployment" | "Job" | "DaemonSet"
  status: PodStatus
  ready: string
  restarts: number
  node: string
  ip: string
  age: number
  cpu: number
  memory: number
  image: string
  containers: Array<{ name: string; image: string; state: string; restarts: number }>
}

const workers = nodes.filter((n) => n.role === "worker" && n.status === "Ready")
export const pods: Array<Pod> = []
for (const d of deployments) {
  const rs = hash(10)
  for (let i = 0; i < d.replicas; i++) {
    const broken = i >= d.ready
    const status: PodStatus = !broken
      ? "Running"
      : d.name === "webhooks"
        ? "CrashLoopBackOff"
        : d.name === "cart"
          ? "ContainerCreating"
          : "Pending"
    const sidecar = d.namespace === "payments"
    const restarts = status === "CrashLoopBackOff" ? int(14, 40) : rand() < 0.12 ? int(1, 3) : 0
    const app = d.name.split("-")[0]
    pods.push({
      name: `${d.name}-${rs}-${hash(5)}`,
      namespace: d.namespace,
      owner: d.name,
      ownerKind: "Deployment",
      status,
      ready: status === "Running" ? (sidecar ? "2/2" : "1/1") : status === "CrashLoopBackOff" && sidecar ? "1/2" : sidecar ? "0/2" : "0/1",
      restarts,
      node: status === "Pending" ? "—" : pick(workers).name,
      ip: status === "Pending" ? "—" : `10.42.${int(0, 7)}.${int(2, 254)}`,
      age: status === "ContainerCreating" ? int(1, 9) : Math.min(d.age, int(30, 60 * 24 * 20)),
      cpu: status === "Running" ? int(4, Math.round(d.cpuRequest * 1.3)) : 0,
      memory: status === "Running" ? int(Math.round(d.memoryRequest * 0.3), Math.round(d.memoryRequest * 1.1)) : 0,
      image: d.image,
      containers: [
        { name: app, image: d.image, state: status === "Running" ? "Running" : status === "CrashLoopBackOff" ? "Waiting (CrashLoopBackOff)" : "Waiting", restarts },
        ...(sidecar ? [{ name: "istio-proxy", image: "docker.io/istio/proxyv2:1.24.1", state: status === "Pending" || status === "ContainerCreating" ? "Waiting" : "Running", restarts: 0 }] : []),
      ],
    })
  }
}
// Jobs that ran to completion or failed.
for (const [name, ns, status] of [
  ["nightly-export-29104320", "data", "Completed"],
  ["nightly-export-29102880", "data", "Completed"],
  ["db-migrate-4-12-0", "payments", "Completed"],
  ["report-builder-29104300", "data", "Error"],
] as const) {
  pods.push({
    name: `${name}-${hash(5)}`,
    namespace: ns,
    owner: name,
    ownerKind: "Job",
    status,
    ready: "0/1",
    restarts: 0,
    node: pick(workers).name,
    ip: "—",
    age: int(60, 60 * 30),
    cpu: 0,
    memory: 0,
    image: `ghcr.io/northwind/${name.split("-").slice(0, 2).join("-")}:latest`,
    containers: [{ name: "job", image: `ghcr.io/northwind/${name.split("-").slice(0, 2).join("-")}:latest`, state: status === "Completed" ? "Terminated (Completed)" : "Terminated (Error)", restarts: 0 }],
  })
}
// DaemonSet pods on every ready node.
for (const n of nodes.filter((x) => x.status !== "NotReady")) {
  for (const ds of ["kube-proxy", "aws-node", "node-exporter"] as const) {
    pods.push({
      name: `${ds}-${hash(5)}`,
      namespace: ds === "node-exporter" ? "monitoring" : "kube-system",
      owner: ds,
      ownerKind: "DaemonSet",
      status: "Running",
      ready: "1/1",
      restarts: 0,
      node: n.name,
      ip: n.internalIp,
      age: n.age,
      cpu: int(2, 18),
      memory: int(20, 90),
      image: ds === "node-exporter" ? "quay.io/prometheus/node-exporter:v1.8.2" : `registry.k8s.io/${ds}:v1.31.4`,
      containers: [{ name: ds, image: ds === "node-exporter" ? "quay.io/prometheus/node-exporter:v1.8.2" : `registry.k8s.io/${ds}:v1.31.4`, state: "Running", restarts: 0 }],
    })
  }
}

export const podTone: Record<PodStatus, Tone> = {
  Running: "ok",
  Pending: "warn",
  ContainerCreating: "info",
  CrashLoopBackOff: "bad",
  Completed: "idle",
  Error: "bad",
}

// ---- Services ----------------------------------------------------------------

export type ServiceType = "ClusterIP" | "NodePort" | "LoadBalancer"
export type KService = {
  name: string
  namespace: Namespace
  type: ServiceType
  clusterIp: string
  externalIp: string
  ports: string
  selector: string
  endpoints: number
  age: number
}

export const services: Array<KService> = [
  ...deployments.map((d): KService => {
    const lb = d.name === "ingress-nginx-controller"
    return {
      name: d.name.replace(/-controller$/, ""),
      namespace: d.namespace,
      type: lb ? "LoadBalancer" : d.name === "grafana" ? "NodePort" : "ClusterIP",
      clusterIp: `172.20.${int(0, 255)}.${int(1, 254)}`,
      externalIp: lb ? "a1f3c9e2b7d4.elb.eu-west-1.amazonaws.com" : "—",
      ports: lb ? "80:31080/TCP, 443:31443/TCP" : d.name === "grafana" ? "3000:30300/TCP" : d.name === "coredns" ? "53/UDP, 53/TCP" : `${pick([80, 8080, 9090])}/TCP`,
      selector: `app=${d.name}`,
      endpoints: d.ready,
      age: d.age,
    }
  }),
  { name: "kubernetes", namespace: "default", type: "ClusterIP", clusterIp: "172.20.0.1", externalIp: "—", ports: "443/TCP", selector: "—", endpoints: 3, age: 60 * 24 * 212 },
]

export const serviceTone: Record<ServiceType, Tone> = { ClusterIP: "idle", NodePort: "info", LoadBalancer: "ok" }

// ---- Events ------------------------------------------------------------------

export type KEvent = {
  id: string
  type: "Normal" | "Warning"
  reason: string
  kind: "Pod" | "Deployment" | "Node" | "Service" | "HorizontalPodAutoscaler"
  object: string
  namespace: Namespace | "—"
  message: string
  count: number
  lastSeen: number
}

const firstPod = (owner: string, status?: PodStatus) => pods.find((p) => p.owner === owner && (!status || p.status === status))!.name
// A deployment's pods share its ReplicaSet name: the pod name less its last part.
export const replicaSetOf = (pod: string) => pod.slice(0, pod.lastIndexOf("-"))
const replicaSet = (owner: string) => replicaSetOf(firstPod(owner))
const evts: Array<Omit<KEvent, "id">> = [
  { type: "Warning", reason: "BackOff", kind: "Pod", object: firstPod("webhooks", "CrashLoopBackOff"), namespace: "payments", message: "Back-off restarting failed container webhooks in pod", count: 212, lastSeen: 1 },
  { type: "Warning", reason: "Unhealthy", kind: "Pod", object: firstPod("webhooks"), namespace: "payments", message: "Readiness probe failed: HTTP probe failed with statuscode: 503", count: 88, lastSeen: 2 },
  { type: "Warning", reason: "NodeNotReady", kind: "Node", object: nodes[7].name, namespace: "—", message: "Node worker-05 status is now: NodeNotReady (kubelet stopped posting node status)", count: 1, lastSeen: 14 },
  { type: "Warning", reason: "FailedScheduling", kind: "Pod", object: firstPod("ledger", "Pending"), namespace: "payments", message: "0/9 nodes are available: 1 node(s) were unschedulable, 1 node(s) had untolerated taint, 7 Insufficient memory.", count: 31, lastSeen: 3 },
  { type: "Normal", reason: "ScalingReplicaSet", kind: "Deployment", object: "cart", namespace: "storefront", message: `Scaled up replica set ${replicaSet("cart")} to 4`, count: 1, lastSeen: 9 },
  { type: "Normal", reason: "Pulling", kind: "Pod", object: firstPod("cart", "ContainerCreating"), namespace: "storefront", message: "Pulling image \"ghcr.io/northwind/cart:3.9.0\"", count: 1, lastSeen: 8 },
  { type: "Warning", reason: "BackoffLimitExceeded", kind: "Pod", object: pods.find((p) => p.status === "Error")!.name, namespace: "data", message: "Job has reached the specified backoff limit", count: 1, lastSeen: 47 },
  { type: "Normal", reason: "SuccessfulRescale", kind: "HorizontalPodAutoscaler", object: "storefront-web", namespace: "storefront", message: "New size: 8; reason: cpu resource utilization (percentage of request) above target", count: 3, lastSeen: 22 },
  { type: "Normal", reason: "NodeSchedulable", kind: "Node", object: nodes[8].name, namespace: "—", message: "Node worker-06 status is now: NodeSchedulable — cordoned for kernel patching", count: 1, lastSeen: 65 },
  { type: "Normal", reason: "EnsuredLoadBalancer", kind: "Service", object: "ingress-nginx", namespace: "ingress-nginx", message: "Ensured load balancer", count: 1, lastSeen: 180 },
  { type: "Normal", reason: "Started", kind: "Pod", object: firstPod("payments-api"), namespace: "payments", message: "Started container payments-api", count: 1, lastSeen: 240 },
  { type: "Normal", reason: "Killing", kind: "Pod", object: firstPod("search"), namespace: "storefront", message: "Stopping container search", count: 1, lastSeen: 320 },
  { type: "Warning", reason: "EvictionThresholdMet", kind: "Node", object: workers[2].name, namespace: "—", message: "Attempting to reclaim memory", count: 4, lastSeen: 410 },
  { type: "Normal", reason: "Created", kind: "Pod", object: firstPod("catalog"), namespace: "storefront", message: "Created container catalog", count: 1, lastSeen: 600 },
  { type: "Normal", reason: "SuccessfulCreate", kind: "Deployment", object: "fraud-scorer", namespace: "payments", message: `Created pod: ${firstPod("fraud-scorer")}`, count: 1, lastSeen: 720 },
  { type: "Warning", reason: "OOMKilling", kind: "Node", object: workers[1].name, namespace: "—", message: "Memory cgroup out of memory: Killed process 48211 (java) total-vm:6.1GB", count: 2, lastSeen: 840 },
  { type: "Normal", reason: "Pulled", kind: "Pod", object: firstPod("grafana"), namespace: "monitoring", message: "Container image \"grafana/grafana:11.3.1\" already present on machine", count: 1, lastSeen: 1020 },
  { type: "Normal", reason: "ScalingReplicaSet", kind: "Deployment", object: "storefront-web", namespace: "storefront", message: `Scaled up replica set ${replicaSet("storefront-web")} to 8`, count: 1, lastSeen: 1300 },
]
export const events: Array<KEvent> = evts.map((e, i) => ({ ...e, id: `ev-${i}` })).sort((a, b) => a.lastSeen - b.lastSeen)

// ---- Overview series ---------------------------------------------------------

// The last 24 hours, hour by hour: cluster CPU and memory use (% of allocatable).
export const usage = Array.from({ length: 24 }, (_, i) => {
  const hour = (i + 15) % 24
  const day = Math.sin(((hour - 6) / 24) * Math.PI * 2)
  return {
    time: `${String(hour).padStart(2, "0")}:00`,
    cpu: Math.round(48 + day * 16 + int(-4, 4)),
    memory: Math.round(63 + day * 7 + int(-2, 2)),
  }
})

export function podsByNamespace() {
  return namespaces.map((ns) => {
    const own = pods.filter((p) => p.namespace === ns)
    return {
      namespace: ns,
      running: own.filter((p) => p.status === "Running").length,
      other: own.filter((p) => p.status !== "Running").length,
    }
  })
}

export function eventsFor(kind: KEvent["kind"], name: string) {
  return events.filter((e) => e.kind === kind && e.object === name)
}

// A pod's recent log lines, made from its name so they stay the same.
export function logsFor(pod: Pod) {
  const r = mulberry32([...pod.name].reduce((n, c) => n * 31 + c.charCodeAt(0), 7))
  const paths = ["/healthz", "/api/v1/orders", "/api/v1/items", "/metrics", "/api/v1/session"]
  if (pod.status === "CrashLoopBackOff")
    return [
      `2026-12-06T14:13:58.102Z INFO  starting ${pod.owner} v3.0.2`,
      "2026-12-06T14:13:58.240Z INFO  loading config from /etc/webhooks/config.yaml",
      "2026-12-06T14:13:58.611Z ERROR failed to connect to postgres://ledger-db:5432: connection refused",
      "2026-12-06T14:13:58.612Z FATAL exiting with code 1",
    ]
  if (pod.status !== "Running") return [`2026-12-06T14:1${pod.age % 10}:00.000Z (no logs: container is ${pod.status})`]
  return Array.from({ length: 14 }, (_, i) => {
    const ms = Math.floor(r() * 900) + 4
    const code = r() < 0.06 ? 500 : r() < 0.1 ? 404 : 200
    const level = code === 500 ? "ERROR" : "INFO "
    return `2026-12-06T14:${String(i * 4).padStart(2, "0")}:${String(Math.floor(r() * 60)).padStart(2, "0")}.${String(ms).padStart(3, "0")}Z ${level} ${["GET", "POST"][Math.floor(r() * 2)]} ${paths[Math.floor(r() * paths.length)]} ${code} ${ms}ms`
  })
}

// A manifest in YAML, enough to read like `kubectl get -o yaml`.
export function toYaml(value: unknown, indent = 0): string {
  const pad = "  ".repeat(indent)
  if (Array.isArray(value))
    return value
      .map((v) => (typeof v === "object" && v !== null ? `${pad}- ${toYaml(v, indent + 1).trimStart()}` : `${pad}- ${scalar(v)}`))
      .join("\n")
  if (typeof value === "object" && value !== null)
    return Object.entries(value)
      .map(([k, v]) =>
        typeof v === "object" && v !== null
          ? `${pad}${k}:\n${toYaml(v, indent + 1)}`
          : `${pad}${k}: ${scalar(v)}`,
      )
      .join("\n")
  return `${pad}${scalar(value)}`
}
const scalar = (v: unknown) => (typeof v === "string" && /[:#{}[\],&*?|>'"%@`]|^\s|\s$|^$/.test(v) ? JSON.stringify(v) : String(v))
