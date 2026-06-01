import { Shell } from "@/components/cortex/shell"
import { LiveMeetingPage } from "@/components/cortex/live-meeting-page"

export default function MeetingsLiveRoute() {
  return (
    <Shell showAIPanel={false}>
      <LiveMeetingPage />
    </Shell>
  )
}
