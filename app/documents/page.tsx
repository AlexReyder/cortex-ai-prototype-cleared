import { Shell } from "@/components/cortex/shell"
import { DocumentsPage } from "@/components/cortex/documents-page"

export default function DocumentsRoute() {
  return (
    <Shell showAIPanel={false}>
      <DocumentsPage />
    </Shell>
  )
}
