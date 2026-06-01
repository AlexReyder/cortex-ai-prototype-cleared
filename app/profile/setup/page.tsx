import { Shell } from "@/components/cortex/shell"
import { ProfileSetupPage } from "@/components/cortex/profile-setup-page"

export default function ProfileSetupRoute() {
  return (
    <Shell showAIPanel={false}>
      <ProfileSetupPage />
    </Shell>
  )
}
