import { Shell } from "@/components/cortex/shell"
import { TeamPage } from "@/components/cortex/team-page"

export default function TeamRoute() {
  return (
    <Shell showAIPanel={false}>
      <TeamPage />
    </Shell>
  )
}
