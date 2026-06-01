import { Shell } from "@/components/cortex/shell"
import { MessagesPage } from "@/components/cortex/messages-page"

export default async function ChatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await params
  return (
    <Shell showAIPanel={false}>
      <MessagesPage />
    </Shell>
  )
}
