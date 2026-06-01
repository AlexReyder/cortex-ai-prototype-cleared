import { Shell } from "@/components/cortex/shell"
import { UserManagementPage } from "@/components/cortex/user-management-page"

export default function AdminPage() {
  return (
    <Shell showAIPanel={false}>
      <UserManagementPage />
    </Shell>
  )
}
