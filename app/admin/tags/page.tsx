import { Shell } from "@/components/cortex/shell"
import { TagManagementPage } from "@/components/cortex/tag-management-page"

export default function AdminTagsRoute() {
  return (
    <Shell showAIPanel={false}>
      <TagManagementPage />
    </Shell>
  )
}
