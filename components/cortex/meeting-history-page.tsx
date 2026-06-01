"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Search,
  Calendar,
  Users,
  Clock,
  Video,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Play,
  Download,
  Upload,
  Bot,
  MoreHorizontal,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Filter,
  Copy,
  Archive,
  Trash2,
  RefreshCw,
  FileDown,
  ListChecks,
  MessageSquare,
  Mic,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Types
type MeetingHistoryStatus = "processed" | "needs_summary" | "processing" | "no_tasks" | "has_tasks"

interface HistoryMeeting {
  id: string
  title: string
  date: string
  time: string
  duration: string
  participants: number
  source: "google_meet" | "zoom" | "upload" | "cortex_bot"
  status: MeetingHistoryStatus
  hasSummary: boolean
  hasTranscript: boolean
  taskCount: number
  summary?: string
  transcriptPreview?: string
  tasks?: { id: string; title: string }[]
}

// Mock data
const mockHistoryMeetings: HistoryMeeting[] = [
  {
    id: "1",
    title: "Встреча с клиентом — статус внедрения",
    date: "26 марта 2026",
    time: "14:00–14:45",
    duration: "45 мин",
    participants: 5,
    source: "google_meet",
    status: "processed",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 3,
    summary: "На встрече обсудили обновление коммерческого предложения, бюджетный сценарий и следующий шаг по пилоту. Зафиксированы 3 действия: обновить КП, согласовать бюджетный вариант, назначить follow-up встречу.",
    transcriptPreview: "[14:03] Алексей: Давайте зафиксируем следующий шаг по коммерческому предложению.\n[14:08] Клиент: Нам важно увидеть бюджетный сценарий отдельно.",
    tasks: [
      { id: "t1", title: "Подготовить обновленное КП" },
      { id: "t2", title: "Согласовать бюджетный сценарий" },
      { id: "t3", title: "Назначить follow-up встречу" },
    ],
  },
  {
    id: "2",
    title: "Операционный sync",
    date: "25 марта 2026",
    time: "09:00–09:30",
    duration: "30 мин",
    participants: 8,
    source: "google_meet",
    status: "processed",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 5,
    summary: "Обсудили статусы по текущим проектам, выявили блокеры у команды разработки и согласовали приоритеты на неделю.",
    transcriptPreview: "[09:02] Менеджер: Какой статус по интеграции?\n[09:05] Разработчик: Есть блокер по API, нужна помощь.",
    tasks: [
      { id: "t4", title: "Решить блокер по API" },
      { id: "t5", title: "Обновить статус в Bitrix" },
      { id: "t6", title: "Подготовить отчет за неделю" },
      { id: "t7", title: "Назначить встречу с заказчиком" },
      { id: "t8", title: "Проверить тестовый стенд" },
    ],
  },
  {
    id: "3",
    title: "Обсуждение приоритетов недели",
    date: "24 марта 2026",
    time: "10:00–11:00",
    duration: "1 ч",
    participants: 6,
    source: "zoom",
    status: "needs_summary",
    hasSummary: false,
    hasTranscript: true,
    taskCount: 0,
  },
  {
    id: "4",
    title: "Финансовый обзор Q1",
    date: "23 марта 2026",
    time: "15:00–16:30",
    duration: "1.5 ч",
    participants: 4,
    source: "cortex_bot",
    status: "processing",
    hasSummary: false,
    hasTranscript: false,
    taskCount: 0,
  },
  {
    id: "5",
    title: "Планирование запуска продукта",
    date: "22 марта 2026",
    time: "14:00–15:30",
    duration: "1.5 ч",
    participants: 7,
    source: "upload",
    status: "processed",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 8,
    summary: "Согласовали roadmap запуска, распределили ответственность по этапам и назначили контрольные точки.",
    tasks: [
      { id: "t9", title: "Финализировать landing page" },
      { id: "t10", title: "Подготовить пресс-релиз" },
    ],
  },
  {
    id: "6",
    title: "Ретроспектива спринта",
    date: "21 марта 2026",
    time: "16:00–17:00",
    duration: "1 ч",
    participants: 9,
    source: "google_meet",
    status: "processed",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 0,
    summary: "Провели ретроспективу спринта: обсудили что получилось хорошо и что можно улучшить.",
  },
  {
    id: "7",
    title: "Демо для инвестора",
    date: "20 марта 2026",
    time: "11:00–12:00",
    duration: "1 ч",
    participants: 3,
    source: "zoom",
    status: "processed",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 2,
    summary: "Показали демо продукта, получили положительную обратную связь. Инвестор запросил дополнительные материалы.",
    tasks: [
      { id: "t11", title: "Подготовить pitch deck" },
      { id: "t12", title: "Отправить финансовую модель" },
    ],
  },
  {
    id: "8",
    title: "Обсуждение партнерства",
    date: "19 марта 2026",
    time: "10:00–10:45",
    duration: "45 мин",
    participants: 4,
    source: "google_meet",
    status: "no_tasks",
    hasSummary: true,
    hasTranscript: true,
    taskCount: 0,
    summary: "Обсудили возможности партнерства. Решили вернуться к вопросу через месяц.",
  },
]

// Helper functions
function getSourceLabel(source: HistoryMeeting["source"]): string {
  switch (source) {
    case "google_meet": return "Google Meet"
    case "zoom": return "Zoom"
    case "upload": return "Загруженная запись"
    case "cortex_bot": return "Бот Cortex AI"
    default: return source
  }
}

function getSourceIcon(source: HistoryMeeting["source"]) {
  switch (source) {
    case "google_meet":
    case "zoom":
      return Video
    case "upload":
      return Upload
    case "cortex_bot":
      return Bot
    default:
      return Video
  }
}

function getStatusBadge(meeting: HistoryMeeting) {
  if (meeting.status === "processing") {
    return (
      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-[10px] px-1.5 py-0.5">
        <Loader2 className="h-2.5 w-2.5 mr-1 animate-spin" />
        В обработке
      </Badge>
    )
  }
  if (meeting.status === "needs_summary" || !meeting.hasSummary) {
    return (
      <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30 text-[10px] px-1.5 py-0.5">
        <AlertCircle className="h-2.5 w-2.5 mr-1" />
        Требует summary
      </Badge>
    )
  }
  if (meeting.taskCount > 0) {
    return (
      <Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px] px-1.5 py-0.5">
        <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
        Обработана
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="bg-muted text-muted-foreground border-border/50 text-[10px] px-1.5 py-0.5">
      <FileText className="h-2.5 w-2.5 mr-1" />
      Без задач
    </Badge>
  )
}

export function MeetingHistoryPage() {
  const [search, setSearch] = useState("")
  const [periodFilter, setPeriodFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sourceFilter, setSourceFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [selectedMeeting, setSelectedMeeting] = useState<HistoryMeeting | null>(null)

  // Filtered meetings
  const filteredMeetings = useMemo(() => {
    let result = [...mockHistoryMeetings]

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter((m) =>
        m.title.toLowerCase().includes(searchLower)
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((m) => {
        switch (statusFilter) {
          case "processed": return m.hasSummary && m.status === "processed"
          case "needs_summary": return !m.hasSummary || m.status === "needs_summary"
          case "has_tasks": return m.taskCount > 0
          case "no_tasks": return m.taskCount === 0 && m.hasSummary
          case "processing": return m.status === "processing"
          default: return true
        }
      })
    }

    // Source filter
    if (sourceFilter !== "all") {
      result = result.filter((m) => m.source === sourceFilter)
    }

    // Sorting
    if (sortBy === "oldest") {
      result.reverse()
    } else if (sortBy === "tasks") {
      result.sort((a, b) => b.taskCount - a.taskCount)
    }

    return result
  }, [search, periodFilter, statusFilter, sourceFilter, sortBy])

  // Stats
  const stats = useMemo(() => {
    return {
      total: mockHistoryMeetings.length,
      processed: mockHistoryMeetings.filter((m) => m.hasSummary).length,
      needsSummary: mockHistoryMeetings.filter((m) => !m.hasSummary && m.status !== "processing").length,
      withTasks: mockHistoryMeetings.filter((m) => m.taskCount > 0).length,
    }
  }, [])

  return (
    <div className="flex flex-1 gap-6 p-6 overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground/70 mb-1">
              <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
              <ChevronRight className="h-3 w-3" />
              <span>История встреч</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground/95">История встреч</h1>
            <p className="text-sm text-muted-foreground/70 mt-0.5">
              Архив встреч, summary, транскрипций и задач по итогам обсуждений
            </p>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Экспорт
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <FileDown className="h-4 w-4 mr-2" />
                  PDF
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText className="h-4 w-4 mr-2" />
                  DOCX
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <ListChecks className="h-4 w-4 mr-2" />
                  CSV / список задач
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
              <Link href="/meetings/upload">
                <Upload className="h-3.5 w-3.5 mr-1.5" />
                Загрузить запись
              </Link>
            </Button>
            <Button size="sm" className="h-8 text-xs" asChild>
              <Link href="/meetings/bot">
                <Bot className="h-3.5 w-3.5 mr-1.5" />
                Отправить бота
              </Link>
            </Button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4 px-4 py-3 rounded-xl bg-card border border-border/60">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
            <Input
              placeholder="Поиск встреч..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-8 text-sm bg-secondary/40 border-border/40"
            />
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="h-8 w-[130px] text-xs bg-secondary/40 border-border/40">
                <Calendar className="h-3.5 w-3.5 mr-1.5 text-muted-foreground/70" />
                <SelectValue placeholder="Период" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все время</SelectItem>
                <SelectItem value="today">Сегодня</SelectItem>
                <SelectItem value="week">Неделя</SelectItem>
                <SelectItem value="month">Месяц</SelectItem>
                <SelectItem value="quarter">Квартал</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-8 w-[150px] text-xs bg-secondary/40 border-border/40">
                <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground/70" />
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все</SelectItem>
                <SelectItem value="processed">Обработана</SelectItem>
                <SelectItem value="needs_summary">Требует summary</SelectItem>
                <SelectItem value="has_tasks">Есть задачи</SelectItem>
                <SelectItem value="no_tasks">Без задач</SelectItem>
                <SelectItem value="processing">В обработке</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="h-8 w-[160px] text-xs bg-secondary/40 border-border/40">
                <Video className="h-3.5 w-3.5 mr-1.5 text-muted-foreground/70" />
                <SelectValue placeholder="Источник" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все</SelectItem>
                <SelectItem value="google_meet">Google Meet</SelectItem>
                <SelectItem value="zoom">Zoom</SelectItem>
                <SelectItem value="upload">Загруженная запись</SelectItem>
                <SelectItem value="cortex_bot">Бот Cortex AI</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-8 w-[150px] text-xs bg-secondary/40 border-border/40">
                <SelectValue placeholder="Сортировка" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Сначала новые</SelectItem>
                <SelectItem value="oldest">По дате</SelectItem>
                <SelectItem value="tasks">По количеству задач</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Meeting List */}
        <div className="flex-1 overflow-y-auto rounded-xl bg-card border border-border/60">
          {filteredMeetings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center px-4">
              {search || statusFilter !== "all" || sourceFilter !== "all" ? (
                <>
                  <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">По вашему запросу встречи не найдены</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">Попробуйте изменить запрос или фильтры</p>
                  <Button variant="outline" size="sm" onClick={() => { setSearch(""); setStatusFilter("all"); setSourceFilter("all") }}>
                    Сбросить фильтры
                  </Button>
                </>
              ) : (
                <>
                  <Calendar className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">История встреч пока пуста</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">После записи, загрузки или обработки встреч они появятся здесь</p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/meetings/create">Создать встречу</Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/meetings/upload">Загрузить запись</Link>
                    </Button>
                    <Button size="sm" asChild>
                      <Link href="/meetings/bot">Отправить бота</Link>
                    </Button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              {filteredMeetings.map((meeting) => {
                const SourceIcon = getSourceIcon(meeting.source)
                const isSelected = selectedMeeting?.id === meeting.id

                return (
                  <div
                    key={meeting.id}
                    onClick={() => setSelectedMeeting(meeting)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter") setSelectedMeeting(meeting) }}
                    className={cn(
                      "flex items-center gap-4 p-4 hover:bg-secondary/40 transition-colors cursor-pointer select-none",
                      isSelected && "bg-secondary/60"
                    )}
                  >
                    {/* Icon */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/60 shrink-0">
                      <SourceIcon className="h-5 w-5 text-primary" />
                    </div>

                    {/* Meeting Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-[13px] font-medium text-foreground/90 truncate">
                          {meeting.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground/60">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {meeting.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {meeting.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {meeting.participants}
                        </span>
                        <span>{getSourceLabel(meeting.source)}</span>
                      </div>
                    </div>

                    {/* Status & Tasks */}
                    <div className="flex items-center gap-3 shrink-0">
                      {meeting.taskCount > 0 && (
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-[10px] px-1.5 py-0.5">
                          <ListChecks className="h-2.5 w-2.5 mr-1" />
                          {meeting.taskCount} {meeting.taskCount === 1 ? "задача" : meeting.taskCount < 5 ? "задачи" : "задач"}
                        </Badge>
                      )}
                      {getStatusBadge(meeting)}
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                        <Link href={`/meetings/result/${meeting.id}`}>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/meetings/result/${meeting.id}`}>
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Открыть результат
                            </Link>
                          </DropdownMenuItem>
                          {meeting.hasSummary && (
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              Показать summary
                            </DropdownMenuItem>
                          )}
                          {meeting.hasTranscript && (
                            <DropdownMenuItem>
                              <Mic className="h-4 w-4 mr-2" />
                              Показать транскрипцию
                            </DropdownMenuItem>
                          )}
                          {meeting.taskCount > 0 && (
                            <DropdownMenuItem>
                              <ListChecks className="h-4 w-4 mr-2" />
                              Открыть задачи
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Copy className="h-4 w-4 mr-2" />
                            Скопировать ссылку
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Повторно обработать
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Archive className="h-4 w-4 mr-2" />
                            Архивировать
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className="hidden xl:flex w-[340px] flex-col gap-4 shrink-0">
        {selectedMeeting ? (
          /* Meeting Detail Panel */
          <div className="flex-1 rounded-xl bg-card border border-border/60 p-5 overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground/90">Детали встречи</h3>
              <Button variant="ghost" size="icon" className="h-6 w-6 -mr-1 -mt-1" onClick={() => setSelectedMeeting(null)}>
                <span className="sr-only">Закрыть</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </Button>
            </div>

            {/* Basic Info */}
            <div className="mb-5">
              <p className="text-xs text-muted-foreground/60 mb-2">Основная информация</p>
              <h4 className="text-[13px] font-medium text-foreground/90 mb-2">{selectedMeeting.title}</h4>
              <div className="space-y-1.5 text-xs text-muted-foreground/70">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{selectedMeeting.date}, {selectedMeeting.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{selectedMeeting.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5" />
                  <span>{selectedMeeting.participants} участников</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="h-3.5 w-3.5" />
                  <span>{getSourceLabel(selectedMeeting.source)}</span>
                </div>
              </div>
              <div className="mt-3">
                {getStatusBadge(selectedMeeting)}
              </div>
            </div>

            {/* Summary */}
            {selectedMeeting.summary && (
              <div className="mb-5">
                <p className="text-xs text-muted-foreground/60 mb-2">Резюме встречи</p>
                <p className="text-xs text-foreground/80 leading-relaxed bg-secondary/30 rounded-lg p-3">
                  {selectedMeeting.summary}
                </p>
              </div>
            )}

            {/* Transcript Preview */}
            {selectedMeeting.transcriptPreview && (
              <div className="mb-5">
                <p className="text-xs text-muted-foreground/60 mb-2">Транскрипция</p>
                <pre className="text-[11px] text-foreground/70 leading-relaxed bg-secondary/30 rounded-lg p-3 whitespace-pre-wrap font-mono">
                  {selectedMeeting.transcriptPreview}
                </pre>
                <Button variant="link" size="sm" className="h-auto p-0 mt-2 text-xs text-primary">
                  Показать полную транскрипцию
                </Button>
              </div>
            )}

            {/* Extracted Tasks */}
            {selectedMeeting.tasks && selectedMeeting.tasks.length > 0 && (
              <div className="mb-5">
                <p className="text-xs text-muted-foreground/60 mb-2">Задачи по итогам</p>
                <div className="space-y-1.5">
                  {selectedMeeting.tasks.map((task) => (
                    <Link
                      key={task.id}
                      href={`/tasks/${task.id}`}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors text-xs text-foreground/80"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{task.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="pt-4 border-t border-border/40">
              <p className="text-xs text-muted-foreground/60 mb-3">Быстрые действия</p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs justify-start" asChild>
                  <Link href={`/meetings/result/${selectedMeeting.id}`}>
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Открыть результат
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs justify-start">
                  <ListChecks className="h-3.5 w-3.5 mr-1.5" />
                  Создать задачи
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs justify-start">
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Экспортировать
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs justify-start" asChild>
                  <Link href={`/meetings/${selectedMeeting.id}`}>
                    <Calendar className="h-3.5 w-3.5 mr-1.5" />
                    К встрече
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs justify-start col-span-2">
                  <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
                  Отправить summary
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Summary Panel */
          <>
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-medium text-foreground/90 mb-4">Сводка по истории</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/70">Всего встреч</span>
                  <span className="text-sm font-medium text-foreground/90">{stats.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/70">Обработано</span>
                  <span className="text-sm font-medium text-success">{stats.processed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/70">Требуют summary</span>
                  <span className="text-sm font-medium text-warning">{stats.needsSummary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/70">С извлеченными задачами</span>
                  <span className="text-sm font-medium text-foreground/90">{stats.withTasks}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-medium text-foreground/90 mb-3">Что требует внимания</h3>
              <div className="space-y-2">
                <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors text-left">
                  <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center shrink-0">
                    <AlertCircle className="h-4 w-4 text-warning" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground/80">Встречи без итоговых задач</p>
                    <p className="text-[10px] text-muted-foreground/60">2 встречи</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors text-left">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Loader2 className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground/80">Встречи в обработке</p>
                    <p className="text-[10px] text-muted-foreground/60">1 встреча</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors text-left">
                  <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                    <FileText className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground/80">Follow-up без подтверждения</p>
                    <p className="text-[10px] text-muted-foreground/60">3 встречи</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </button>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="rounded-xl bg-gradient-to-br from-primary/5 to-indigo-500/5 border border-primary/20 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-medium text-foreground/90">AI-рекомендации</h3>
              </div>
              <p className="text-xs text-muted-foreground/70 leading-relaxed mb-3">
                У вас есть 1 встреча требующая summary и 2 встречи без извлеченных задач. Рекомендую обработать их для полноты архива.
              </p>
              <Button size="sm" className="w-full h-8 text-xs">
                <ArrowRight className="h-3.5 w-3.5 mr-1.5" />
                Открыть рекомендации
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
