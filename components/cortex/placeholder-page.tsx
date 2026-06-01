"use client"

import { Shell } from "./shell"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface PlaceholderPageProps {
  title: string
  subtitle?: string
  showAIPanel?: boolean
}

export function PlaceholderPage({ title, subtitle, showAIPanel = true }: PlaceholderPageProps) {
  return (
    <Shell showAIPanel={showAIPanel}>
      <div className="space-y-4">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2 text-muted-foreground hover:text-foreground">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              Назад
            </Link>
          </Button>
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        
        <div className="flex items-center justify-center h-64 rounded-lg border border-dashed border-border bg-card/50">
          <div className="text-center">
            <p className="text-muted-foreground">Раздел в разработке</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Скоро здесь появится контент</p>
          </div>
        </div>
      </div>
    </Shell>
  )
}
