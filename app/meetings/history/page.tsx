import { Shell } from "@/components/cortex/shell"
import { MeetingHistoryPage } from "@/components/cortex/meeting-history-page"

export default function MeetingsHistoryRoute() {
  return (
    <Shell showAIPanel={false}>
      <MeetingHistoryPage />
    </Shell>
  )
}
