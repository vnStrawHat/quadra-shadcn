import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import Settings from "@/components/quadra-shadcn/blocks/settings-01/settings"

// The settings page of settings-01 with its sections listed down the left instead of as
// tabs, in the dashboard-01 frame. In an app, <Settings layout="sidebar" /> goes on the
// frame's settings route; here the sidebar only marks where it is.
const Page = () => (
  <Frame active="Settings" onSelect={() => {}}>
    <Settings layout="sidebar" />
  </Frame>
)

export default Page
