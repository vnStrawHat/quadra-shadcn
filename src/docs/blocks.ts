// The blocks, in seven categories: empty state, forgot password, login, register,
// sidebars, two factor authentication and verify email.
// `folder` is the block's folder under src/components/quadra-shadcn/blocks, which can
// differ from its registry name; `entry` is the module the preview renders; `files`
// are what the block installs. A file's `target` is where `shadcn add` writes it (its
// path without src/).
//
// A category with `listedUnder: "components"` (the sidebars) is listed with the
// components in the docs, at /docs/components/<name>, and not with the blocks. Its
// blocks stay blocks: same folders, previews and `shadcn add` names.

export type MasterCategory = {
  name: string
  title: string
  subtitle: string
}

export type BlockCategory = {
  name: string
  title: string
  description: string
  masterCategory: string
  listedUnder?: "components"
}

export type Block = {
  name: string
  folder: string
  entry: string
  title: string
  description: string
  category: string
  masterCategory: string
  iframeHeight?: string
  createdAt: string
  files: Array<{ path: string; target: string }>
}

export const masterCategories: Array<MasterCategory> = [
  {
    "name": "marketing",
    "title": "Marketing",
    "subtitle": "Marketing Blocks in Quadra shadcn are a collection of Shadcn UI blocks designed to help you build stunning, modern, and user-friendly marketing websites."
  },
  {
    "name": "dashboard-ui",
    "title": "Dashboard",
    "subtitle": "Dashboard Blocks in Quadra shadcn are a curated set of Shadcn UI blocks designed to help you build modern, intuitive, and user-friendly dashboards with ease."
  }
]

export const blockCategories: Array<BlockCategory> = [
  {
    "name": "sidebars",
    "title": "Sidebars",
    "description": "Shadcn UI sidebar component to add navigation to dashboards and applications. Build responsive sidebars with customizable layouts and controls.",
    "masterCategory": "dashboard-ui",
    "listedUnder": "components"
  },
  {
    "name": "login",
    "title": "Login",
    "description": "Shadcn UI login blocks for authentication flows in dashboards and applications. Use clean login forms with email and password fields, social sign-in options, and responsive layouts.",
    "masterCategory": "marketing"
  },
  {
    "name": "register",
    "title": "Register",
    "description": "Shadcn UI signup blocks for user registration and authentication. Use clean signup forms with email, password, and account creation flows for dashboards and applications.",
    "masterCategory": "marketing"
  },
  {
    "name": "two-factor-authentication",
    "title": "Two Factor authentication",
    "description": "Shadcn UI two-factor authentication blocks for secure login flows. Add OTP-based verification using email or authenticator apps with clear, step-by-step authentication flows.",
    "masterCategory": "marketing"
  },
  {
    "name": "forgot-password",
    "title": "Forgot Password",
    "description": "Shadcn UI forgot password blocks to help users reset access. Use simple reset forms with email input and password recovery flows for dashboards and applications.",
    "masterCategory": "marketing"
  },
  {
    "name": "verify-email",
    "title": "Verify Email",
    "description": "Shadcn UI verify email blocks for email verification flows. Use OTP-based verification with code input, resend options, and clear feedback for authentication and onboarding.",
    "masterCategory": "marketing"
  },
  {
    "name": "empty-state",
    "title": "Empty State",
    "description": "Explore Shadcn empty state blocks designed for no-data pages, empty search results, onboarding, error states, and first-time experiences. Guide users with clear messaging, helpful visuals, and meaningful actions.",
    "masterCategory": "dashboard-ui"
  }
]

export const blocks: Array<Block> = [
  {
    "name": "sidebar-01",
    "folder": "sidebar-01",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-01/page.tsx",
    "title": "Sidebar 01 - Admin Dashboard Sidebar",
    "description": "A collapsible sidebar navigation with grouped menus, icons, and upgrade CTA, perfect for admin dashboards to organize pages, widgets, and apps while keeping workflows fast and intuitive.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2025-12-12T18:53:10+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-01/page.tsx"
      },
      {
        "path": "src/assets/logo/logo.tsx",
        "target": "assets/logo/logo.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-01/nav-main.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-01/nav-main.tsx"
      }
    ]
  },
  {
    "name": "sidebar-floating",
    "folder": "sidebar-floating",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-floating/page.tsx",
    "title": "Sidebar Floating - Collapsible Icon Sidebar",
    "description": "A floating sidebar that collapses to icons with tooltips, a team switcher, nested groups that open in place and the user's menu at the foot.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-floating/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-floating/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-inset",
    "folder": "sidebar-inset",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-inset/page.tsx",
    "title": "Sidebar Inset - Issue Tracker Sidebar",
    "description": "An inset sidebar with the page as a rounded card beside it: search, counts on the inbox, projects with their own menu and a usage card.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-inset/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-inset/page.tsx"
      },
      {
        "path": "src/assets/logo/logo.tsx",
        "target": "assets/logo/logo.tsx"
      }
    ]
  },
  {
    "name": "sidebar-dual-panel",
    "folder": "sidebar-dual-panel",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-dual-panel/page.tsx",
    "title": "Sidebar Dual Panel - Icon Rail with List",
    "description": "An icon rail that picks the app and a panel that lists and filters its items. Collapsing it leaves the rail.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-dual-panel/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-dual-panel/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-file-tree",
    "folder": "sidebar-file-tree",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-file-tree/page.tsx",
    "title": "Sidebar File Tree - Docs Explorer",
    "description": "A file tree for docs or code with a version switcher, folders that open in place and a filter that opens every folder holding a match.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-file-tree/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-file-tree/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-sections",
    "folder": "sidebar-sections",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-sections/page.tsx",
    "title": "Sidebar Sections - Collapsible Dashboard Sidebar",
    "description": "A dashboard sidebar of sections that open on their own, with an icon on every item, counts and the active item in the primary colour, after the Collapsible 02 component.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-sections/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-sections/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-branches",
    "folder": "sidebar-branches",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-branches/page.tsx",
    "title": "Sidebar Branches - CRM Sidebar With Curved Branches",
    "description": "A CRM sidebar whose lists hang off their section on curved branches, with counts on the right and the active item on a muted background.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-06T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-branches/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-branches/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-projects",
    "folder": "sidebar-projects",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-projects/page.tsx",
    "title": "Sidebar Projects - Project Sidebar With Square Branches",
    "description": "A project sidebar of lettered tiles whose views hang off them on square branches, each view with an icon and a count.",
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-06T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-projects/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-projects/page.tsx"
      }
    ]
  },
  {
    "name": "forgot-password-01",
    "folder": "forgot-password-01",
    "entry": "src/components/quadra-shadcn/blocks/forgot-password-01/page.tsx",
    "title": "Forgot Password 01 - Forgot Your Password Page",
    "description": "A minimal password recovery page that lets users request a secure reset link via email, helping reduce friction and support issues in authentication flows.",
    "category": "forgot-password",
    "masterCategory": "marketing",
    "createdAt": "2025-12-24T17:42:25+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/forgot-password-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/forgot-password-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/forgot-password-01/forgot-password.tsx",
        "target": "components/quadra-shadcn/blocks/forgot-password-01/forgot-password.tsx"
      }
    ]
  },
  {
    "name": "login-01",
    "folder": "login-01",
    "entry": "src/components/quadra-shadcn/blocks/login-01/page.tsx",
    "title": "Login 01 - Developer-Friendly Login Page",
    "description": "A clean, secure login page with Google and GitHub authentication, remember-me support, and password recovery, built for modern SaaS products using shadcn UI.",
    "category": "login",
    "masterCategory": "marketing",
    "iframeHeight": "780px",
    "createdAt": "2025-12-27T17:42:25+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/login-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/login-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/login-01/login.tsx",
        "target": "components/quadra-shadcn/blocks/login-01/login.tsx"
      }
    ]
  },
  {
    "name": "register-01",
    "folder": "register-01",
    "entry": "src/components/quadra-shadcn/blocks/register-01/page.tsx",
    "title": "Register 01 - Simple & Secure Signup Page",
    "description": "A streamlined signup page with Google and GitHub authentication, clean form fields, and conversion-focused layout, perfect for SaaS onboarding built with shadcn UI.",
    "category": "register",
    "masterCategory": "marketing",
    "iframeHeight": "810px",
    "createdAt": "2025-12-29T17:42:25+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/register-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/register-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/register-01/register.tsx",
        "target": "components/quadra-shadcn/blocks/register-01/register.tsx"
      }
    ]
  },
  {
    "name": "two-factor-authentication-01",
    "folder": "two-factor-authentication-01",
    "entry": "src/components/quadra-shadcn/blocks/two-factor-authentication-01/page.tsx",
    "title": "Two Factor Authentication 01 - Two-Factor Authentication Page",
    "description": "A secure two-factor authentication screen with one-time code inputs and resend option, adding an extra protection layer to your SaaS login and user accounts.",
    "category": "two-factor-authentication",
    "masterCategory": "marketing",
    "iframeHeight": "555px",
    "createdAt": "2026-01-15T17:42:25+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/two-factor-authentication-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/two-factor-authentication-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/two-factor-authentication-01/two-factor-auth.tsx",
        "target": "components/quadra-shadcn/blocks/two-factor-authentication-01/two-factor-auth.tsx"
      }
    ]
  },
  {
    "name": "verify-email-01",
    "folder": "verify-email-01",
    "entry": "src/components/quadra-shadcn/blocks/verify-email-01/page.tsx",
    "title": "Verify Email 01 - Email Verification Page",
    "description": "A clean email verification screen that confirms account activation, guides users to check their inbox, and offers resend functionality for a smooth onboarding experience.",
    "category": "verify-email",
    "masterCategory": "marketing",
    "createdAt": "2026-01-15T17:42:25+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/verify-email-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/verify-email-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/verify-email-01/verify-email.tsx",
        "target": "components/quadra-shadcn/blocks/verify-email-01/verify-email.tsx"
      }
    ]
  },
  {
    "name": "empty-state-01",
    "folder": "empty-state-01",
    "entry": "src/components/quadra-shadcn/blocks/empty-state-01/page.tsx",
    "title": "Empty State 01 - No Projects Yet",
    "description": "A compact, bordered card empty state with a folder icon, heading, description, and a single primary call-to-action, ideal for project lists and dashboards before anything has been created.",
    "category": "empty-state",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "450px",
    "createdAt": "2026-07-21T00:00:00+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-01/empty-state.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-01/empty-state.tsx"
      }
    ]
  },
  {
    "name": "empty-state-02",
    "folder": "empty-state-02",
    "entry": "src/components/quadra-shadcn/blocks/empty-state-02/page.tsx",
    "title": "Empty State 02 - Invite Your Team",
    "description": "A centered empty state with a custom illustration, heading, description, and two calls-to-action for inviting teammates or copying a shareable invite link, complete with an animated copy confirmation.",
    "category": "empty-state",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "450px",
    "createdAt": "2026-07-21T00:00:00+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-02/page.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-02/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-02/empty-state.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-02/empty-state.tsx"
      }
    ]
  },
  {
    "name": "empty-state-03",
    "folder": "empty-state-03",
    "entry": "src/components/quadra-shadcn/blocks/empty-state-03/page.tsx",
    "title": "Empty State 03 - Chart Data Empty State",
    "description": "A simple card-based empty state with a chart-themed icon, title, description, and primary connection CTA button, perfect for dashboards before metric data sources are connected.",
    "category": "empty-state",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "430px",
    "createdAt": "2026-07-21T00:00:00+05:30",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-03/page.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-03/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/empty-state-03/empty-state.tsx",
        "target": "components/quadra-shadcn/blocks/empty-state-03/empty-state.tsx"
      }
    ]
  }
]

// The block categories the docs list as blocks, and those they list with the components.
export const listedBlockCategories = blockCategories.filter((c) => !c.listedUnder)
export const componentBlockCategories = blockCategories.filter((c) => c.listedUnder === "components")
