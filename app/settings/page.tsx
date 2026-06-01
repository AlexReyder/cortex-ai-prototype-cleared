import { Shell } from "@/components/cortex/shell"
import { SettingsPage } from "@/components/cortex/settings-page"

export default function SettingsRoute() {
  return (
    <Shell showAIPanel={false}>
      <SettingsPage />
    </Shell>
  )
}
