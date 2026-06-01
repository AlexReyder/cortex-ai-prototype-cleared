import { Shell } from "@/components/cortex/shell"
import { MeetingBotPage } from "@/components/cortex/meeting-bot-page"

export default function MeetingsBotRoute() {
  return (
    <Shell showAIPanel={false}>
      <MeetingBotPage />
    </Shell>
  )
}
