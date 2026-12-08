// Fixed sample data, so server and browser render the same. Replace with your own.
import type { Tone } from "@/components/quadra-shadcn/blocks/dashboard-01/panel"

export type ServiceStatus = "Healthy" | "Deploying" | "Degraded" | "Down"
export const statusTone: Record<ServiceStatus, Tone> = { Healthy: "ok", Deploying: "info", Degraded: "warn", Down: "bad" }

export type Service = {
  name: string
  team: string
  status: ServiceStatus
  ready: number
  replicas: number
  cpu: number
  memory: number
  version: string
  deployed: string
}

export const services: Array<Service> = [
  { name: "api-gateway", team: "platform", status: "Healthy", ready: 6, replicas: 6, cpu: 58, memory: 61, version: "v4.18.2", deployed: "2h" },
  { name: "auth", team: "identity", status: "Healthy", ready: 4, replicas: 4, cpu: 41, memory: 47, version: "v2.9.0", deployed: "3d" },
  { name: "billing", team: "payments", status: "Degraded", ready: 2, replicas: 3, cpu: 83, memory: 72, version: "v7.3.1", deployed: "26m" },
  { name: "checkout", team: "payments", status: "Healthy", ready: 5, replicas: 5, cpu: 64, memory: 58, version: "v3.41.0", deployed: "5h" },
  { name: "invoices", team: "payments", status: "Healthy", ready: 2, replicas: 2, cpu: 22, memory: 38, version: "v1.12.4", deployed: "8d" },
  { name: "notifications", team: "growth", status: "Deploying", ready: 2, replicas: 4, cpu: 36, memory: 44, version: "v5.0.0", deployed: "4m" },
  { name: "search", team: "discovery", status: "Healthy", ready: 8, replicas: 8, cpu: 71, memory: 79, version: "v9.2.3", deployed: "1d" },
  { name: "recommendations", team: "discovery", status: "Healthy", ready: 3, replicas: 3, cpu: 49, memory: 66, version: "v2.2.0", deployed: "6d" },
  { name: "sessions", team: "identity", status: "Healthy", ready: 3, replicas: 3, cpu: 28, memory: 52, version: "v1.30.1", deployed: "12d" },
  { name: "webhooks", team: "platform", status: "Down", ready: 0, replicas: 2, cpu: 0, memory: 0, version: "v0.14.7", deployed: "41m" },
  { name: "scheduler", team: "platform", status: "Healthy", ready: 2, replicas: 2, cpu: 17, memory: 31, version: "v3.3.3", deployed: "20d" },
  { name: "exports", team: "growth", status: "Healthy", ready: 2, replicas: 2, cpu: 33, memory: 92, version: "v1.8.0", deployed: "2d" },
  { name: "media", team: "discovery", status: "Healthy", ready: 4, replicas: 4, cpu: 55, memory: 63, version: "v6.1.2", deployed: "9h" },
  { name: "ledger", team: "payments", status: "Healthy", ready: 3, replicas: 3, cpu: 46, memory: 57, version: "v2.0.9", deployed: "4d" },
]

// CPU and memory of the fleet, as a share of what is allocatable, by the hour.
const cpu = [38, 35, 33, 31, 30, 32, 37, 46, 55, 61, 64, 66, 63, 62, 65, 69, 72, 78, 74, 66, 58, 51, 45, 41]
const memory = [57, 56, 56, 55, 55, 55, 56, 58, 60, 62, 63, 64, 64, 64, 65, 66, 67, 68, 68, 66, 64, 62, 60, 58]
export const usage = cpu.map((value, hour) => ({ time: `${String(hour).padStart(2, "0")}:00`, cpu: value, memory: memory[hour] }))

export const deploys: Array<{ service: string; version: string; by: string; when: string; tone: Tone; note: string }> = [
  { service: "notifications", version: "v5.0.0", by: "mira", when: "4m", tone: "info", note: "rolling out, 2 of 4 ready" },
  { service: "billing", version: "v7.3.1", by: "tomas", when: "26m", tone: "warn", note: "1 replica failing its readiness probe" },
  { service: "webhooks", version: "v0.14.7", by: "deploy-bot", when: "41m", tone: "bad", note: "crash loop: missing SIGNING_KEY" },
  { service: "api-gateway", version: "v4.18.2", by: "priya", when: "2h", tone: "ok", note: "live" },
  { service: "checkout", version: "v3.41.0", by: "tomas", when: "5h", tone: "ok", note: "live" },
]
