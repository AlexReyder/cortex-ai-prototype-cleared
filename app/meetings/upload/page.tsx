import { Shell } from "@/components/cortex/shell"
import { MeetingUploadPage } from "@/components/cortex/meeting-upload-page"

export default function MeetingsUploadRoute() {
  return (
    <Shell showAIPanel={false}>
      <MeetingUploadPage />
    </Shell>
  )
}
