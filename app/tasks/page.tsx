import { Shell } from "@/components/cortex/shell"
import { TasksPageWithAIPanel } from "@/components/cortex/tasks-page"

export default function TasksPage() {
  return (
    <Shell showAIPanel={false}>
      <TasksPageWithAIPanel />
    </Shell>
  )
}
