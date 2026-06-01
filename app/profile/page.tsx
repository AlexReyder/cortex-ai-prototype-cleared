import { Shell } from "@/components/cortex/shell"
import { ProfilePage } from "@/components/cortex/profile-page"

export default function ProfileRoute() {
  return (
    <Shell showAIPanel={false}>
      <ProfilePage />
    </Shell>
  )
}
