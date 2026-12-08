import { Frame } from "@/components/quadra-shadcn/blocks/dashboard-01/frame"
import Settings from "@/components/quadra-shadcn/blocks/settings-01/settings"

// The settings page in the dashboard-01 frame. In an app, <Settings /> goes on the
// frame's settings route; here the sidebar only marks where it is.
const Page = () => (
  <Frame active="Settings" onSelect={() => {}}>
    <Settings />
  </Frame>
)

export default Page
