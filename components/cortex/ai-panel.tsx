"use client"

import { Sparkles, Send, ArrowRight, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const suggestedPrompts = [
  "Что важно сегодня?",
  "Покажи просроченные задачи",
  "Summary последней встречи",
]

export function AIPanel() {
  return (
    <aside className="flex w-80 h-full flex-col bg-card/30 border-l border-border/50">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/15">
          <Sparkles className="h-4 w-4 text-ai" />
        </div>
        <div>
          <span className="text-sm font-semibold text-foreground">AI-ассистент</span>
          <p className="text-[11px] text-muted-foreground/70">Готов помочь</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-5">
        {/* Quick Prompts */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1">Быстрые запросы</p>
          <div className="space-y-1.5">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                className="w-full text-left px-3.5 py-2.5 text-[13px] text-foreground/80 bg-secondary/30 hover:bg-secondary/60 rounded-lg border border-transparent hover:border-border/40 transition-all duration-150"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="p-4 rounded-xl bg-ai/8 border border-ai/15">
          <div className="flex items-center gap-2 mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-ai" />
            <span className="text-xs font-semibold text-ai">Рекомендация</span>
          </div>
          <p className="text-[13px] text-foreground/80 leading-relaxed mb-4">
            После встречи с клиентом не созданы задачи по 2 договоренностям.
          </p>
          <Button size="sm" className="w-full h-9 text-xs font-medium bg-ai/90 hover:bg-ai text-ai-foreground shadow-sm">
            Создать задачи
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1">Недавние запросы</p>
          <div className="space-y-2">
            {["Подготовить отчет за неделю", "Список встреч на завтра"].map((query, i) => (
              <div key={i} className="flex items-center gap-2.5 px-1">
                <MessageSquare className="h-3.5 w-3.5 text-muted-foreground/50 flex-shrink-0" />
                <p className="text-[13px] text-muted-foreground/70 truncate">{query}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border/40 bg-card/50">
        <div className="relative">
          <Input
            placeholder="Спросите AI..."
            className="pr-11 h-10 bg-secondary/40 border-border/40 text-sm placeholder:text-muted-foreground/60 rounded-lg focus:border-ai/40 focus:ring-ai/20"
          />
          <Button
            size="icon"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 bg-ai/90 hover:bg-ai shadow-sm"
          >
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
        <Link
          href="/ai"
          className="flex items-center justify-center gap-1.5 mt-3 py-1.5 text-xs font-medium text-primary/80 hover:text-primary transition-colors"
        >
          <span>Открыть полный интерфейс</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </aside>
  )
}
