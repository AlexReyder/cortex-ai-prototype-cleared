import { Shell } from "@/components/cortex/shell"
import { MeetingCreatePage } from "@/components/cortex/meeting-create-page"

export default function MeetingCreateRoute() {
  return (
    <Shell showAIPanel={false}>
      <MeetingCreatePage />
    </Shell>
  )
}
