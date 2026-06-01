import { Shell } from "@/components/cortex/shell"
import { MessagesPage } from "@/components/cortex/messages-page"

export default function MessagesRoute() {
  return (
    <Shell showAIPanel={false}>
      <MessagesPage />
    </Shell>
  )
}
