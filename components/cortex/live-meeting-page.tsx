"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Radio,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Users,
  Clock,
  FileText,
  MessageSquare,
  ListChecks,
  Lightbulb,
  Sparkles,
  Square,
  Pause,
  Play,
  Settings,
  Volume2,
  ChevronRight,
  History,
  Upload,
  Bot,
  Copy,
  ExternalLink,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Types
type MeetingState = "waiting" | "recording" | "paused" | "ended"

// Mock meeting data
const meetingData = {
  title: "Еженедельная планёрка отдела продаж",
  startTime: "14:00",
  participants: ["Алексей Петров", "Мария Иванова", "Дмитрий Козлов", "Анна Сидорова"],
  meetingLink: "https://meet.google.com/abc-defg-hij",
  source: "Google Meet",
}

// Live transcript entries (mock)
const transcriptEntries = [
  { id: 1, speaker: "Алексей Петров", time: "14:02", text: "Давайте начнём с обзора результатов прошлой недели. У нас было 15 новых лидов." },
  { id: 2, speaker: "Мария Иванова", time: "14:03", text: "Да, из них 8 квалифицированных. Три уже на стадии переговоров." },
  { id: 3, speaker: "Дмитрий Козлов", time: "14:04", text: "По моему направлению закрыли две сделки на общую сумму 450 тысяч." },
  { id: 4, speaker: "Анна Сидорова", time: "14:05", text: "Хочу обсудить проблему с CRM — дубликаты контактов мешают работе." },
  { id: 5, speaker: "Алексей Петров", time: "14:06", text: "Хорошо, добавлю задачу на чистку базы. Кто возьмёт на себя?" },
]

// AI-detected highlights
const aiHighlights = [
  { type: "task", text: "Чистка базы CRM от дубликатов", assignee: "Не назначен" },
  { type: "metric", text: "15 новых лидов, 8 квалифицированных" },
  { type: "result", text: "2 закрытые сделки на 450K" },
]

export function LiveMeetingPage() {
  const [meetingState, setMeetingState] = useState<MeetingState>("recording")
  const [duration, setDuration] = useState(367) // seconds
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)

  // Timer effect
  useEffect(() => {
    if (meetingState === "recording") {
      const interval = setInterval(() => {
        setDuration((d) => d + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [meetingState])

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
    }
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  const handlePauseResume = () => {
    setMeetingState(meetingState === "recording" ? "paused" : "recording")
  }

  const handleStop = () => {
    setMeetingState("ended")
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-5 border-b border-border/50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Link 
              href="/meetings" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Встречи
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
            <span className="text-sm font-medium text-foreground">Запись встречи</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/meetings/history">
              <History className="h-4 w-4 mr-1.5" />
              История
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/meetings/upload">
              <Upload className="h-4 w-4 mr-1.5" />
              Загрузить
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-6 overflow-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Meeting Info & Controls */}
          <div className="lg:col-span-2 space-y-5">
            {/* Meeting Header Card */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-lg font-semibold text-foreground mb-1">{meetingData.title}</h1>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Начало: {meetingData.startTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {meetingData.participants.length} участников
                    </span>
                    <Badge variant="outline" className="text-[10px]">{meetingData.source}</Badge>
                  </div>
                </div>
                
                {/* Recording Status */}
                <div className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
                  meetingState === "recording" && "bg-destructive/10 text-destructive",
                  meetingState === "paused" && "bg-warning/10 text-warning",
                  meetingState === "ended" && "bg-muted text-muted-foreground"
                )}>
                  {meetingState === "recording" && (
                    <>
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-destructive" />
                      </span>
                      Запись
                    </>
                  )}
                  {meetingState === "paused" && (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      Пауза
                    </>
                  )}
                  {meetingState === "ended" && (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Завершено
                    </>
                  )}
                </div>
              </div>

              {/* Duration & Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-border/30">
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-mono font-semibold text-foreground">
                    {formatDuration(duration)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <MicOff className="h-4 w-4 text-destructive" /> : <Mic className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                    >
                      {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4 text-destructive" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {meetingState !== "ended" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePauseResume}
                      >
                        {meetingState === "recording" ? (
                          <>
                            <Pause className="h-4 w-4 mr-1.5" />
                            Пауза
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-1.5" />
                            Продолжить
                          </>
                        )}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleStop}
                      >
                        <Square className="h-4 w-4 mr-1.5" />
                        Завершить
                      </Button>
                    </>
                  )}
                  {meetingState === "ended" && (
                    <Button size="sm" asChild>
                      <Link href="/meetings/history">
                        Перейти к результатам
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Live Transcript */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  Транскрипция в реальном времени
                </h2>
                {meetingState === "recording" && (
                  <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">
                    <span className="relative flex h-1.5 w-1.5 mr-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                    </span>
                    Live
                  </Badge>
                )}
              </div>
              
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {transcriptEntries.map((entry) => (
                  <div key={entry.id} className="flex gap-3">
                    <div className="w-16 text-[11px] text-muted-foreground/60 pt-0.5 flex-shrink-0">
                      {entry.time}
                    </div>
                    <div className="flex-1">
                      <div className="text-[12px] font-medium text-primary/80 mb-0.5">
                        {entry.speaker}
                      </div>
                      <div className="text-[13px] text-foreground/80 leading-relaxed">
                        {entry.text}
                      </div>
                    </div>
                  </div>
                ))}
                {meetingState === "recording" && (
                  <div className="flex gap-3 animate-pulse">
                    <div className="w-16 text-[11px] text-muted-foreground/60 pt-0.5 flex-shrink-0">
                      ...
                    </div>
                    <div className="flex-1">
                      <div className="h-3 w-20 bg-muted rounded mb-1.5" />
                      <div className="h-4 w-48 bg-muted rounded" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Participants */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h2 className="text-[15px] font-semibold text-foreground mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Участники ({meetingData.participants.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {meetingData.participants.map((participant, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/40 text-sm"
                  >
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-medium text-primary">
                      {participant.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-foreground/80">{participant}</span>
                    {idx === 0 && (
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0">Ведущий</Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - AI Highlights */}
          <div className="space-y-5">
            {/* AI Analysis Card */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h2 className="text-[15px] font-semibold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI-анализ в реальном времени
              </h2>
              
              <div className="space-y-3">
                {aiHighlights.map((highlight, idx) => (
                  <div 
                    key={idx}
                    className={cn(
                      "p-3 rounded-lg text-[13px]",
                      highlight.type === "task" && "bg-primary/5 border border-primary/15",
                      highlight.type === "metric" && "bg-success/5 border border-success/15",
                      highlight.type === "result" && "bg-warning/5 border border-warning/15"
                    )}
                  >
                    <div className={cn(
                      "text-[10px] font-medium uppercase tracking-wide mb-1",
                      highlight.type === "task" && "text-primary",
                      highlight.type === "metric" && "text-success",
                      highlight.type === "result" && "text-warning"
                    )}>
                      {highlight.type === "task" && "Задача"}
                      {highlight.type === "metric" && "Метрика"}
                      {highlight.type === "result" && "Результат"}
                    </div>
                    <div className="text-foreground/80">{highlight.text}</div>
                    {highlight.assignee && (
                      <div className="text-[11px] text-muted-foreground mt-1">
                        Ответственный: {highlight.assignee}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h2 className="text-[15px] font-semibold text-foreground mb-4">Быстрые действия</h2>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <ListChecks className="h-4 w-4 mr-2" />
                  Создать задачу вручную
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Добавить заметку
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Copy className="h-4 w-4 mr-2" />
                  Скопировать ссылку
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Открыть встречу
                </Button>
              </div>
            </div>

            {/* Processing Options */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h2 className="text-[15px] font-semibold text-foreground mb-4">После завершения</h2>
              <div className="space-y-2.5 text-[13px]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-foreground/80">Подготовить транскрипцию</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-foreground/80">Сформировать summary</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-foreground/80">Извлечь задачи</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-foreground/80">Добавить в историю</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
