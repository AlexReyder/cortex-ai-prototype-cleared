import { Shell } from "@/components/cortex/shell"
import { AIAssistantPage } from "@/components/cortex/ai-assistant-page"

export default function AIPage() {
  return (
    <Shell showAIPanel={false}>
      <AIAssistantPage />
    </Shell>
  )
}
