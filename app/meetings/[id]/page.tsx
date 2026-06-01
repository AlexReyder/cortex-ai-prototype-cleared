import { Shell } from "@/components/cortex/shell"
import { PlaceholderPage } from "@/components/cortex/placeholder-page"

export default async function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <Shell>
      <PlaceholderPage title={`Встреча #${id}`} subtitle="Детали встречи, транскрипция и задачи" />
    </Shell>
  )
}
