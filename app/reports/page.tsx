import { Shell } from "@/components/cortex/shell"
import { ManagerReportsPage } from "@/components/cortex/manager-reports-page"

export default function ReportsRoute() {
  return (
    <Shell showAIPanel={false}>
      <ManagerReportsPage />
    </Shell>
  )
}
