import { Shell } from "@/components/cortex/shell"
import { PlaceholderPage } from "@/components/cortex/placeholder-page"

export default function NotificationSettingsRoute() {
  return (
    <Shell showAIPanel={false}>
      <PlaceholderPage 
        title="Настройки уведомлений" 
        subtitle="Управление каналами и типами уведомлений" 
      />
    </Shell>
  )
}
