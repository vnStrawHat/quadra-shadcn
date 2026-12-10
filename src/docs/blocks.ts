// The blocks, in ten categories: dashboard, empty state, forgot password, login, page
// parts, register, settings, sidebars, two factor authentication and verify email.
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
  // What it holds, one to a bullet under the description.
  points?: Array<string>
  masterCategory: string
  listedUnder?: "components"
}

export type Block = {
  name: string
  folder: string
  entry: string
  title: string
  // One sentence; what the block shows goes in `points`, one to a bullet.
  description: string
  points?: Array<string>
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
    "name": "dashboard",
    "title": "Dashboard",
    "description": "The frame for apps and dashboards, with one page of each kind in it.",
    "points": [
      "A bordered sidebar of sections that fold away and collapse to a rail of icons",
      "A header with the breadcrumb",
      "Pages that run edge to edge, as a card panel of ruled cells or a list of one-line rows"
    ],
    "masterCategory": "dashboard-ui"
  },
  {
    "name": "page-parts",
    "title": "Page Parts",
    "description": "The parts every screen of the default layout is built from, each alone on a page in the dashboard-01 frame.",
    "points": [
      "The card panel, the list, and the list with a reading pane",
      "Tabs on a page and in a sheet",
      "The form sheet and the confirmation",
      "A part carries its own sizes: use it as it is"
    ],
    "masterCategory": "dashboard-ui"
  },
  {
    "name": "settings",
    "title": "Settings",
    "description": "Settings pages in the default layout.",
    "points": [
      "One section of settings to a page, listed as tabs or down the left",
      "A section's groups in one card, in a centred column",
      "A search over every section"
    ],
    "masterCategory": "dashboard-ui"
  },
  {
    "name": "sidebars",
    "title": "Sidebars",
    "description": "Shadcn UI sidebar blocks that add navigation to dashboards and applications.",
    "points": [
      "Inset and bordered variants that collapse to a rail of icons",
      "Sections that fold away, counts and the user's menu",
      "Lists that hang off their section on branches",
      "Responsive: a sheet on a phone"
    ],
    "masterCategory": "dashboard-ui",
    "listedUnder": "components"
  },
  {
    "name": "login",
    "title": "Login",
    "description": "Shadcn UI login blocks for authentication flows in dashboards and applications.",
    "points": [
      "Clean login forms with email and password fields",
      "Social sign-in options",
      "Responsive layouts"
    ],
    "masterCategory": "marketing"
  },
  {
    "name": "register",
    "title": "Register",
    "description": "Shadcn UI signup blocks for user registration and authentication.",
    "points": [
      "Clean signup forms with email and password fields",
      "Account creation flows for dashboards and applications"
    ],
    "masterCategory": "marketing"
  },
  {
    "name": "two-factor-authentication",
    "title": "Two Factor authentication",
    "description": "Shadcn UI two-factor authentication blocks for secure login flows.",
    "points": [
      "OTP-based verification by email or an authenticator app",
      "Clear, step-by-step authentication flows"
    ],
    "masterCategory": "marketing"
  },
  {
    "name": "forgot-password",
    "title": "Forgot Password",
    "description": "Shadcn UI forgot password blocks that help users reset access.",
    "points": [
      "Simple reset forms with an email input",
      "Password recovery flows for dashboards and applications"
    ],
    "masterCategory": "marketing"
  },
  {
    "name": "verify-email",
    "title": "Verify Email",
    "description": "Shadcn UI verify email blocks for email verification flows.",
    "points": [
      "OTP-based verification with a code input",
      "Resend options and clear feedback",
      "For authentication and onboarding"
    ],
    "masterCategory": "marketing"
  },
  {
    "name": "empty-state",
    "title": "Empty State",
    "description": "Shadcn empty state blocks for pages with nothing to show yet.",
    "points": [
      "No-data pages, empty search results, onboarding, error states and first-time experiences",
      "Clear messaging, helpful visuals and meaningful actions"
    ],
    "masterCategory": "dashboard-ui"
  }
]

export const blocks: Array<Block> = [
  {
    "name": "dashboard-01",
    "folder": "dashboard-01",
    "entry": "src/components/quadra-shadcn/blocks/dashboard-01/page.tsx",
    "title": "Dashboard 01 - App Frame With Panels, Lists And Sheets",
    "description": "The default layout for an app or a dashboard: the frame, the page parts, and one page of each kind on sample data.",
    "points": [
      "Frame: a bordered sidebar of sections that fold away and collapse to a rail of icons, and a header with the breadcrumb",
      "Overview: one card panel split into ruled cells, with statistics, a usage chart with thresholds and ranked lists",
      "List: as tall as the window, with search, a filter, a Columns menu and the list's action in its toolbar, one-line rows that sort, row actions as icon buttons, and a foot with the count and the pager",
      "Record: created and edited in a sheet from the right, opened in a wider sheet with tabs, deleted after a confirmation that asks for its name",
      "Every state has its colour, from one tone map"
    ],
    "category": "dashboard",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-08T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/dashboard-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/frame.tsx",
        "target": "components/quadra-shadcn/blocks/dashboard-01/frame.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/panel.tsx",
        "target": "components/quadra-shadcn/blocks/dashboard-01/panel.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/resource-table.tsx",
        "target": "components/quadra-shadcn/blocks/dashboard-01/resource-table.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/sheets.tsx",
        "target": "components/quadra-shadcn/blocks/dashboard-01/sheets.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/dashboard-01/data.ts",
        "target": "components/quadra-shadcn/blocks/dashboard-01/data.ts"
      }
    ]
  },
  {
    "name": "panel-01",
    "folder": "panel-01",
    "entry": "src/components/quadra-shadcn/blocks/panel-01/page.tsx",
    "title": "Panel 01 - Card Panel Of Statistics, Facts And A Table",
    "description": "The card panel, the body of every screen that is not a list.",
    "points": [
      "One card that runs to the page's edges, split into rows of cells by hairlines, with no gap between them",
      "A notice as its first row, then a row of statistics",
      "After that one cell to a row, each under a head with its title, a note and one action",
      "Facts as label and value pairs; a table that runs to the cell's edges",
      "The last row grows to the end of the page"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/panel-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/panel-01/page.tsx"
      }
    ]
  },
  {
    "name": "resource-table-01",
    "folder": "resource-table-01",
    "entry": "src/components/quadra-shadcn/blocks/resource-table-01/page.tsx",
    "title": "Resource Table 01 - List Page With Search, Filter And Row Actions",
    "description": "A page whose content is one list, as tall as the window.",
    "points": [
      "The search, a filter, the Columns menu and the list's one action in its toolbar",
      "One-line rows that sort, a status as a tinted badge",
      "A row's actions as icon buttons at its end",
      "A foot with the count, in place while the rows scroll"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/resource-table-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/resource-table-01/page.tsx"
      }
    ]
  },
  {
    "name": "page-tabs-01",
    "folder": "page-tabs-01",
    "entry": "src/components/quadra-shadcn/blocks/page-tabs-01/page.tsx",
    "title": "Page Tabs 01 - Page In Sections With PageTabs",
    "description": "A page in sections: PageTabs under the title.",
    "points": [
      "A tab that is a list has its toolbar right under the strip",
      "Any other tab starts with its head: the tab's label and one line that says what it holds",
      "Then one card panel that fills the page"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/page-tabs-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/page-tabs-01/page.tsx"
      }
    ]
  },
  {
    "name": "sheet-tabs-01",
    "folder": "sheet-tabs-01",
    "entry": "src/components/quadra-shadcn/blocks/sheet-tabs-01/page.tsx",
    "title": "Sheet Tabs 01 - Record In A Sheet With SheetTabs",
    "description": "A record opened in a sheet over its list, with SheetTabs.",
    "points": [
      "Its name, then one row with its facts and status at the left and its actions at the right",
      "Each tab starts with its head",
      "A tab holds a card panel of one column that runs to the sheet's edges, or a plain table"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sheet-tabs-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/sheet-tabs-01/page.tsx"
      }
    ]
  },
  {
    "name": "form-sheet-01",
    "folder": "form-sheet-01",
    "entry": "src/components/quadra-shadcn/blocks/form-sheet-01/page.tsx",
    "title": "Form Sheet 01 - Create Form In A Sheet From The Right",
    "description": "A form that creates or edits a record, in a sheet from the right.",
    "points": [
      "One column of fields, the label above the control and one line under it",
      "Two short fields side by side in a FieldRow; a switch beside its label, last",
      "Validation on submit",
      "A foot with Cancel and a submit button named after what it does"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/form-sheet-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/form-sheet-01/page.tsx"
      }
    ]
  },
  {
    "name": "reading-pane-01",
    "folder": "reading-pane-01",
    "entry": "src/components/quadra-shadcn/blocks/reading-pane-01/page.tsx",
    "title": "Reading Pane 01 - List With The Picked Entry Beside It",
    "description": "A list read entry by entry, such as a log or an audit trail.",
    "points": [
      "A click picks a row, which is marked",
      "The entry shows in a pane at the right of the list, under it on a narrow window, as facts and a snippet",
      "The list stays in place while entries are read"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/reading-pane-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/reading-pane-01/page.tsx"
      }
    ]
  },
  {
    "name": "confirm-dialog-01",
    "folder": "confirm-dialog-01",
    "entry": "src/components/quadra-shadcn/blocks/confirm-dialog-01/page.tsx",
    "title": "Confirm Dialog 01 - Destructive Confirmation With Type To Confirm",
    "description": "A destructive step asks first, in a centred dialog.",
    "points": [
      "The title is the question, the description what is lost",
      "Cancel is outline; the action is destructive and named after what it does",
      "Deleting what others depend on asks for the record's name before the button works"
    ],
    "category": "page-parts",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "900px",
    "createdAt": "2026-12-10T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/confirm-dialog-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/confirm-dialog-01/page.tsx"
      }
    ]
  },
  {
    "name": "settings-01",
    "folder": "settings-01",
    "entry": "src/components/quadra-shadcn/blocks/settings-01/page.tsx",
    "title": "Settings 01 - Workspace Settings In Tabs With Search",
    "description": "A settings page in the default layout, shown in the dashboard-01 frame, its sections as tabs under the title.",
    "points": [
      "The title runs the width of the page and holds the one Save, live while a value differs from what was saved",
      "One section to a page, under its own title and description, in a centred column",
      "A section's groups of settings in one card in the panel's style, each group under a head with its name",
      "One setting to a line, its control at the right",
      "Members and API keys as tables in the data table's style",
      "Deleting the workspace as Workspace's last group, asking for its name",
      "A search that lists what matches from every section"
    ],
    "category": "settings",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "780px",
    "createdAt": "2026-12-08T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/settings-01/page.tsx",
        "target": "components/quadra-shadcn/blocks/settings-01/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/settings-01/settings.tsx",
        "target": "components/quadra-shadcn/blocks/settings-01/settings.tsx"
      }
    ]
  },
  {
    "name": "settings-02",
    "folder": "settings-02",
    "entry": "src/components/quadra-shadcn/blocks/settings-02/page.tsx",
    "title": "Settings 02 - Workspace Settings With A Side List And Search",
    "description": "The settings page of settings-01 with its sections listed down the left, as the app's sidebar lists its pages.",
    "points": [
      "The search above the list of sections; on a narrow page the list is a row that scrolls",
      "The title runs the width of the page and holds the one Save, live while a value differs from what was saved",
      "One section to a page, under its own title and description, in a centred column",
      "A section's groups of settings in one card in the panel's style, each group under a head with its name",
      "One setting to a line, its control at the right",
      "Members and API keys as tables in the data table's style",
      "Deleting the workspace as Workspace's last group, asking for its name",
      "A search that lists what matches from every section"
    ],
    "category": "settings",
    "masterCategory": "dashboard-ui",
    "iframeHeight": "780px",
    "createdAt": "2026-12-08T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/settings-02/page.tsx",
        "target": "components/quadra-shadcn/blocks/settings-02/page.tsx"
      },
      {
        "path": "src/components/quadra-shadcn/blocks/settings-01/settings.tsx",
        "target": "components/quadra-shadcn/blocks/settings-01/settings.tsx"
      }
    ]
  },
  {
    "name": "sidebar-inset",
    "folder": "sidebar-inset",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-inset/page.tsx",
    "title": "Sidebar Inset - CRM Sidebar",
    "description": "An inset sidebar with the page as a rounded card beside it.",
    "points": [
      "A workspace switcher, search and counts",
      "Sections that fold away, and the user's menu",
      "A skeleton page beside it",
      "Collapses to a rail of icons"
    ],
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-05T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-inset/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-inset/page.tsx"
      }
    ]
  },
  {
    "name": "sidebar-bordered",
    "folder": "sidebar-bordered",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-bordered/page.tsx",
    "title": "Sidebar Bordered - CRM Sidebar With Logo",
    "description": "A sidebar set off from the page by a border.",
    "points": [
      "The Quadra shadcn logo with the toggle at the top, above a full-width separator",
      "Counts, and sections that fold away",
      "The user's menu at the foot, opening beside the sidebar",
      "A skeleton page next to it",
      "Collapses to a rail of icons"
    ],
    "category": "sidebars",
    "masterCategory": "dashboard-ui",
    "createdAt": "2026-12-07T00:00:00+07:00",
    "files": [
      {
        "path": "src/components/quadra-shadcn/blocks/sidebar-bordered/page.tsx",
        "target": "components/quadra-shadcn/blocks/sidebar-bordered/page.tsx"
      },
      {
        "path": "src/assets/logo/logo.tsx",
        "target": "assets/logo/logo.tsx"
      }
    ]
  },
  {
    "name": "sidebar-sections",
    "folder": "sidebar-sections",
    "entry": "src/components/quadra-shadcn/blocks/sidebar-sections/page.tsx",
    "title": "Sidebar Sections - Collapsible Dashboard Sidebar",
    "description": "A dashboard sidebar of sections that open on their own, with an icon on every item, counts and the active item in the primary colour.",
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
    "description": "A minimal password recovery page.",
    "points": [
      "Users request a secure reset link by email",
      "Less friction and fewer support issues in authentication flows"
    ],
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
    "description": "A clean, secure login page for SaaS products.",
    "points": [
      "Google and GitHub authentication",
      "Remember-me support",
      "Password recovery"
    ],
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
    "description": "A streamlined signup page for SaaS onboarding.",
    "points": [
      "Google and GitHub authentication",
      "Clean form fields",
      "A layout built for conversion"
    ],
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
    "description": "A secure two-factor authentication screen.",
    "points": [
      "One-time code inputs and a resend option",
      "An extra layer of protection for a SaaS login and its user accounts"
    ],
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
    "description": "A clean email verification screen for a smooth onboarding.",
    "points": [
      "Confirms that the account is activated",
      "Guides users to check their inbox",
      "Offers to send the email again"
    ],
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
    "description": "A compact, bordered card empty state.",
    "points": [
      "A folder icon, a heading and a description",
      "A single primary call-to-action",
      "For project lists and dashboards before anything has been created"
    ],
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
    "description": "A centered empty state with a custom illustration.",
    "points": [
      "A heading and a description",
      "Two calls-to-action: invite teammates, or copy a shareable invite link",
      "An animated confirmation of the copy"
    ],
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
    "description": "A simple card-based empty state.",
    "points": [
      "A chart-themed icon, a title and a description",
      "A primary button that connects a source",
      "For dashboards before metric data sources are connected"
    ],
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
