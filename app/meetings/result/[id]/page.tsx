import { Shell } from "@/components/cortex/shell"
import { MeetingResultPage } from "@/components/cortex/meeting-result-page"

export default async function MeetingResultRoute({ params }: { params: Promise<{ id: string }> }) {
  await params
  return (
    <Shell showAIPanel={false}>
      <MeetingResultPage />
    </Shell>
  )
}
