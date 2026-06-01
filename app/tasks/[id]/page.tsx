import { Shell } from "@/components/cortex/shell"
import { TaskDetailPage } from "@/components/cortex/task-detail-page"

export default async function TaskDetailRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <Shell showAIPanel={false}>
      <TaskDetailPage taskId={id} />
    </Shell>
  )
}
