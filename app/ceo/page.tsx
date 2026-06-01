import { Shell } from "@/components/cortex/shell"
import { CEODashboard } from "@/components/cortex/ceo-dashboard"

export default function CEOPage() {
  return (
    <Shell showAIPanel={false}>
      <CEODashboard />
    </Shell>
  )
}
