import { Shell } from "@/components/cortex/shell"
import { MeetingsPageWithAIPanel } from "@/components/cortex/meetings-page"

export default function MeetingsPage() {
  return (
    <Shell showAIPanel={false}>
      <MeetingsPageWithAIPanel />
    </Shell>
  )
}
