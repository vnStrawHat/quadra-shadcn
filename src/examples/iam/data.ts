import { format, formatDistanceStrict } from "date-fns"
import { tz } from "@date-fns/tz"

// Mock data for the IAM example. Everything is derived from fixed lists and
// index arithmetic, so the server render and the client render agree.

export const ORG = "Northwind Labs"
export const NOW = new Date("2026-12-05T09:00:00Z")
export const TOASTER = { toasterId: "iam" }

const utc = tz("UTC")
const MINUTE = 60_000

export function minutesAgo(minutes: number) {
  return new Date(NOW.getTime() - minutes * MINUTE).toISOString()
}

export function formatDate(iso: string, pattern = "MMM d, yyyy") {
  return format(new Date(iso), pattern, { in: utc })
}

export function ago(iso: string) {
  return formatDistanceStrict(new Date(iso), NOW, { addSuffix: true })
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export const numberFormat = new Intl.NumberFormat("en-US")

// Roles and permissions

export const resources = [
  { id: "users", label: "Users", description: "People in the directory" },
  { id: "groups", label: "Groups", description: "Teams and their members" },
  { id: "roles", label: "Roles", description: "Role definitions and grants" },
  { id: "tokens", label: "API tokens", description: "Programmatic access" },
  { id: "audit", label: "Audit log", description: "Security event history" },
  { id: "billing", label: "Billing", description: "Invoices and plan" },
  { id: "projects", label: "Projects", description: "Workspaces and repos" },
] as const

export const actions = [
  { id: "read", label: "Read", description: "View and list" },
  { id: "create", label: "Create", description: "Add new records" },
  { id: "update", label: "Update", description: "Change existing records" },
  { id: "delete", label: "Delete", description: "Remove records for good" },
] as const

export type Permission = `${(typeof resources)[number]["id"]}:${(typeof actions)[number]["id"]}`

const all = (resource: string) =>
  actions.map((a) => `${resource}:${a.id}` as Permission)
const readOnly = (resource: string) => [`${resource}:read` as Permission]

export type Role = {
  id: string
  name: string
  description: string
  builtIn: boolean
  permissions: Array<Permission>
}

export const roles: Array<Role> = [
  {
    id: "owner",
    name: "Owner",
    description: "Full control of the organization, including billing.",
    builtIn: true,
    permissions: resources.flatMap((r) => all(r.id)),
  },
  {
    id: "admin",
    name: "Admin",
    description: "Manages people, groups and access. No billing.",
    builtIn: true,
    permissions: [
      ...all("users"),
      ...all("groups"),
      ...all("roles"),
      ...all("tokens"),
      ...readOnly("audit"),
      ...all("projects"),
    ],
  },
  {
    id: "auditor",
    name: "Security auditor",
    description: "Read-only access to everything, plus the audit log.",
    builtIn: true,
    permissions: resources.flatMap((r) => readOnly(r.id)),
  },
  {
    id: "developer",
    name: "Developer",
    description: "Works in projects and manages their own tokens.",
    builtIn: false,
    permissions: [
      ...readOnly("users"),
      ...readOnly("groups"),
      "tokens:read",
      "tokens:create",
      "tokens:delete",
      ...all("projects"),
    ],
  },
  {
    id: "billing",
    name: "Billing manager",
    description: "Pays the invoices. Sees nothing else.",
    builtIn: false,
    permissions: [...all("billing"), ...readOnly("users")],
  },
  {
    id: "viewer",
    name: "Viewer",
    description: "Can look around projects without changing anything.",
    builtIn: false,
    permissions: [...readOnly("projects"), ...readOnly("groups")],
  },
]

export const roleName = (id: string) =>
  roles.find((r) => r.id === id)?.name ?? id

export const roleItems = roles.map((r) => ({ value: r.id, label: r.name }))

// People

export const departments = [
  "Engineering",
  "Platform",
  "Security",
  "Finance",
  "Sales",
  "Support",
  "Design",
] as const

export type Department = (typeof departments)[number]
export type UserStatus = "active" | "invited" | "suspended"

export type User = {
  id: string
  name: string
  email: string
  title: string
  department: Department
  role: string
  status: UserStatus
  mfa: boolean
  groups: Array<string>
  location: string
  lastActive: string
  createdAt: string
}

const firstNames = [
  "Ava", "Liam", "Maya", "Noah", "Zoe", "Ethan", "Priya", "Lucas", "Hana",
  "Omar", "Elena", "Kenji", "Sofia", "Mateo", "Amara", "Jonas", "Leila",
  "Diego", "Nora", "Felix", "Ines", "Ravi", "Clara", "Theo", "Yara", "Marcus",
  "Freya", "Tomas", "Aisha", "Hugo", "Mina", "Samuel", "Ingrid", "Kofi",
  "Lena", "Arjun", "Chloe", "Pavel", "Rosa", "Emil", "Sana", "Victor",
]
const lastNames = [
  "Chen", "Okafor", "Lindqvist", "Patel", "Moreau", "Tanaka", "Silva",
  "Novak", "Haddad", "Becker", "Rossi", "Kim", "Andersen", "Nguyen",
  "García", "Kowalski", "Mensah", "Dubois", "Ivanova", "Sato", "Fischer",
]
const titles: Record<Department, Array<string>> = {
  Engineering: ["Software Engineer", "Senior Engineer", "Engineering Manager"],
  Platform: ["SRE", "Platform Engineer", "Infrastructure Lead"],
  Security: ["Security Engineer", "CISO", "GRC Analyst"],
  Finance: ["Controller", "Financial Analyst", "Head of Finance"],
  Sales: ["Account Executive", "Sales Engineer", "VP Sales"],
  Support: ["Support Engineer", "Support Lead", "Customer Success"],
  Design: ["Product Designer", "Design Lead", "UX Researcher"],
}
const locations = [
  "Berlin, DE", "Lisbon, PT", "Toronto, CA", "Austin, US", "Singapore, SG",
  "London, UK", "Remote",
]
const roleByDepartment: Record<Department, Array<string>> = {
  Engineering: ["developer", "developer", "admin"],
  Platform: ["developer", "admin", "admin"],
  Security: ["auditor", "owner", "auditor"],
  Finance: ["billing", "viewer", "billing"],
  Sales: ["viewer", "viewer", "viewer"],
  Support: ["viewer", "developer", "viewer"],
  Design: ["viewer", "developer", "viewer"],
}

export const users: Array<User> = firstNames.map((first, i) => {
  const last = lastNames[(i * 7) % lastNames.length]
  const department = departments[i % departments.length]
  const seniority = Math.floor(i / departments.length) % 3
  const status: UserStatus =
    i % 13 === 5 ? "suspended" : i % 9 === 7 ? "invited" : "active"
  const groups = [department.toLowerCase()]
  if (i % 4 === 0) groups.push("on-call")
  if (i % 11 === 3) groups.push("contractors")
  return {
    id: `usr_${(1040 + i * 17).toString(36)}`,
    name: `${first} ${last}`,
    email: `${first}.${last}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .concat("@northwind.dev"),
    title: titles[department][seniority],
    department,
    role: roleByDepartment[department][seniority],
    status,
    mfa: status === "active" && i % 5 !== 2,
    groups,
    location: locations[(i * 3) % locations.length],
    lastActive: minutesAgo(status === "invited" ? 0 : (i * 97) % 9000 + 4),
    createdAt: minutesAgo(60 * 24 * (30 + ((i * 53) % 700))),
  }
})

export const userById = (id: string) => users.find((u) => u.id === id)

// Groups

export type Group = {
  id: string
  name: string
  description: string
  managedBy: "manual" | "scim"
  members: Array<string>
}

const groupDescriptions: Record<string, string> = {
  engineering: "Product engineering across all squads.",
  platform: "Infrastructure, CI and production access.",
  security: "Security team with break-glass access.",
  finance: "Finance and accounting.",
  sales: "Sales and solutions engineering.",
  support: "Customer support with read access to tenants.",
  design: "Product design and research.",
  "on-call": "Rotating on-call engineers. Elevated prod access.",
  contractors: "External contractors. Access expires quarterly.",
}

export const groups: Array<Group> = Object.entries(groupDescriptions).map(
  ([id, description], i) => ({
    id,
    name: id === "on-call" ? "On-call" : id[0].toUpperCase() + id.slice(1),
    description,
    managedBy: i % 3 === 1 ? "scim" : "manual",
    members: users.filter((u) => u.groups.includes(id)).map((u) => u.id),
  })
)

// Sessions

export type Session = {
  id: string
  device: string
  browser: string
  ip: string
  location: string
  lastSeen: string
  current: boolean
}

const devices = [
  ["MacBook Pro", "Chrome 131"],
  ["iPhone 16", "Safari"],
  ["ThinkPad X1", "Firefox 133"],
  ["Pixel 9", "Chrome Mobile"],
] as const

export function sessionsFor(user: User): Array<Session> {
  const seed = parseInt(user.id.slice(4), 36)
  const count = user.status === "active" ? (seed % 3) + 2 : 0
  return Array.from({ length: count }, (_, i) => {
    const [device, browser] = devices[(seed + i) % devices.length]
    return {
      id: `ses_${user.id.slice(4)}${i}`,
      device,
      browser,
      ip: `203.0.${(seed + i * 31) % 255}.${(seed * 7 + i) % 255}`,
      location: i === 0 ? user.location : locations[(seed + i) % locations.length],
      lastSeen: minutesAgo(i * 600 + (seed % 50)),
      current: i === 0,
    }
  })
}

// API tokens

export type Token = {
  id: string
  name: string
  prefix: string
  owner: string
  scopes: Array<string>
  createdAt: string
  lastUsed: string | null
  expiresAt: string | null
}

export const tokenScopes = [
  { id: "users:read", label: "Read users" },
  { id: "users:write", label: "Write users" },
  { id: "groups:read", label: "Read groups" },
  { id: "groups:write", label: "Write groups" },
  { id: "audit:read", label: "Read audit log" },
  { id: "scim", label: "SCIM provisioning" },
]

export const tokens: Array<Token> = [
  { id: "tok_1", name: "Okta SCIM bridge", prefix: "nw_live_8fQ2", owner: users[2].id, scopes: ["scim", "users:write", "groups:write"], createdAt: minutesAgo(60 * 24 * 210), lastUsed: minutesAgo(3), expiresAt: null },
  { id: "tok_2", name: "SIEM export (Datadog)", prefix: "nw_live_k1Lx", owner: users[9].id, scopes: ["audit:read"], createdAt: minutesAgo(60 * 24 * 95), lastUsed: minutesAgo(14), expiresAt: minutesAgo(-60 * 24 * 270) },
  { id: "tok_3", name: "Terraform provider", prefix: "nw_live_Zr7c", owner: users[1].id, scopes: ["users:read", "groups:read", "groups:write"], createdAt: minutesAgo(60 * 24 * 40), lastUsed: minutesAgo(60 * 26), expiresAt: minutesAgo(-60 * 24 * 50) },
  { id: "tok_4", name: "HR sync (Workday)", prefix: "nw_live_q9Pe", owner: users[3].id, scopes: ["users:read", "users:write"], createdAt: minutesAgo(60 * 24 * 400), lastUsed: minutesAgo(60 * 24 * 61), expiresAt: minutesAgo(-60 * 24 * 6) },
  { id: "tok_5", name: "Local testing", prefix: "nw_test_a3Vb", owner: users[7].id, scopes: ["users:read"], createdAt: minutesAgo(60 * 24 * 3), lastUsed: null, expiresAt: minutesAgo(-60 * 24 * 27) },
]

// Audit log

export type AuditResult = "success" | "failure"
export type AuditEvent = {
  id: string
  actor: string
  action: string
  category: "auth" | "user" | "group" | "role" | "token" | "policy"
  target: string
  ip: string
  result: AuditResult
  at: string
}

const auditTemplates: Array<Omit<AuditEvent, "id" | "actor" | "ip" | "at" | "result"> & { failRate: number }> = [
  { action: "user.login", category: "auth", target: "Web console", failRate: 6 },
  { action: "user.login", category: "auth", target: "CLI", failRate: 9 },
  { action: "mfa.challenge", category: "auth", target: "TOTP", failRate: 7 },
  { action: "user.invite", category: "user", target: "new hire", failRate: 0 },
  { action: "user.suspend", category: "user", target: "directory", failRate: 0 },
  { action: "group.member_add", category: "group", target: "on-call", failRate: 0 },
  { action: "group.member_remove", category: "group", target: "contractors", failRate: 0 },
  { action: "role.update", category: "role", target: "Developer", failRate: 0 },
  { action: "token.create", category: "token", target: "Terraform provider", failRate: 0 },
  { action: "token.revoke", category: "token", target: "Local testing", failRate: 0 },
  { action: "policy.update", category: "policy", target: "Password policy", failRate: 0 },
  { action: "session.revoke", category: "auth", target: "iPhone 16", failRate: 0 },
]

export const auditEvents: Array<AuditEvent> = Array.from({ length: 140 }, (_, i) => {
  const template = auditTemplates[(i * 5 + (i % 3)) % auditTemplates.length]
  const actor = users[(i * 11) % users.length]
  const { failRate, ...rest } = template
  return {
    ...rest,
    id: `evt_${(90000 + i * 7).toString(36)}`,
    actor: actor.id,
    ip: `198.51.${(i * 13) % 255}.${(i * 29) % 255}`,
    result: failRate && i % failRate === 0 ? "failure" : "success",
    at: minutesAgo(i * 41 + (i % 7) * 3),
  }
})

export const auditActions = [...new Set(auditTemplates.map((t) => t.action))]

// Access reviews

export type ReviewDecision = "pending" | "approved" | "revoked"
export type ReviewItem = {
  id: string
  user: string
  access: string
  reason: string
  lastUsed: string
  decision: ReviewDecision
}
export type Review = {
  id: string
  name: string
  description: string
  due: string
  reviewer: string
  items: Array<ReviewItem>
}

const reviewAccess = [
  ["Production database (read/write)", "Granted via On-call"],
  ["Admin role", "Granted manually by Ava Chen"],
  ["Billing", "Granted at onboarding"],
  ["SCIM token owner", "Owns an active token"],
  ["Contractors group", "Contract renewal due"],
] as const

export const reviews: Array<Review> = [
  {
    id: "rev_q4_privileged",
    name: "Q4 privileged access",
    description: "Everyone holding Admin, Owner or production access.",
    due: "2026-12-15T00:00:00Z",
    reviewer: users[2].id,
    items: users.slice(0, 9).map((u, i) => ({
      id: `ri_a${i}`,
      user: u.id,
      access: reviewAccess[i % reviewAccess.length][0],
      reason: reviewAccess[i % reviewAccess.length][1],
      lastUsed: minutesAgo((i * 977) % 40000),
      decision: i < 3 ? "approved" : i === 3 ? "revoked" : "pending",
    })),
  },
  {
    id: "rev_contractors",
    name: "Contractor offboarding",
    description: "Quarterly check of every external account.",
    due: "2026-12-31T00:00:00Z",
    reviewer: users[9].id,
    items: users
      .filter((u) => u.groups.includes("contractors"))
      .map((u, i) => ({
        id: `ri_b${i}`,
        user: u.id,
        access: "Contractors group",
        reason: "Contract renewal due",
        lastUsed: minutesAgo((i * 4111) % 60000),
        decision: "pending",
      })),
  },
]

// Charts

export const signIns = Array.from({ length: 30 }, (_, i) => {
  const day = new Date(NOW.getTime() - (29 - i) * 24 * 60 * MINUTE)
  const weekend = [0, 6].includes(day.getUTCDay())
  const base = weekend ? 180 : 620
  return {
    date: day.toISOString(),
    success: Math.round(base + 90 * Math.sin(i / 2.3) + i * 4),
    failed: Math.round((weekend ? 8 : 24) + 10 * Math.abs(Math.cos(i * 1.7))),
  }
})

export const mfaByDepartment = departments.map((department) => {
  const people = users.filter((u) => u.department === department)
  const enrolled = people.filter((u) => u.mfa).length
  return { department, enrolled, missing: people.length - enrolled }
})

export const authMethods = [
  { method: "passkey", count: 412, fill: "var(--color-passkey)" },
  { method: "totp", count: 268, fill: "var(--color-totp)" },
  { method: "sms", count: 61, fill: "var(--color-sms)" },
  { method: "none", count: 38, fill: "var(--color-none)" },
]
