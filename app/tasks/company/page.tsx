import { Shell } from "@/components/cortex/shell"
import { CompanyTasksPage } from "@/components/cortex/company-tasks-page"

export default function CompanyTasksRoute() {
  return (
    <Shell showAIPanel={false}>
      <CompanyTasksPage />
    </Shell>
  )
}
