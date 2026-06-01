import { Shell } from "@/components/cortex/shell"
import { NotificationsPage } from "@/components/cortex/notifications-page"

export default function NotificationsRoute() {
  return (
    <Shell showAIPanel={false}>
      <NotificationsPage />
    </Shell>
  )
}
