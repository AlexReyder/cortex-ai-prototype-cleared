"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Play,
  Download,
  MoreHorizontal,
  ChevronRight,
  Users,
  Clock,
  Calendar,
  Video,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  FileText,
  MessageSquare,
  ExternalLink,
  Copy,
  Send,
  Archive,
  RefreshCw,
  Trash2,
  Search,
  ChevronDown,
  ChevronUp,
  User,
  Check,
  Edit3,
  CalendarPlus,
  ArrowRight,
  Mail,
  ListTodo,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// Types
interface ExtractedTask {
  id: string
  title: string
  assignee: string
  deadline: string
  priority: "high" | "medium" | "low"
  confirmed: boolean
}

interface TranscriptLine {
  time: string
  speaker: string
  text: string
}

interface LinkedMaterial {
  id: string
  title: string
  type: "document" | "task" | "meeting" | "comment"
  status?: string
}

// Mock data
const meetingData = {
  id: "1",
  title: "Встреча с клиентом — статус внедрения",
  date: "26 марта 2026",
  time: "14:00–14:45",
  participants: 5,
  organizer: "Алексей И.",
  source: "Google Meet",
  format: "Онлайн",
  duration: "45 минут",
  status: "processed" as const,
}

const summary = `На встрече обсудили текущее состояние внедрения, согласовали следующий этап работ, уточнили сроки подготовки коммерческого предложения и договорились отдельно проверить бюджетный сценарий. Клиент подтвердил интерес к запуску пилота при условии получения обновленного расчета и финального перечня работ до конца недели.

Также рассмотрели вопрос о расширении команды проекта со стороны клиента и обсудили требования к интеграции с существующими системами. Достигнута договоренность о проведении технической сессии на следующей неделе.`

const keyDecisions = [
  "Подготовить обновленное КП до пятницы",
  "Отдельно согласовать бюджетный сценарий",
  "Назначить follow-up встречу на следующую неделю",
  "Проверить финальный перечень работ",
  "Зафиксировать ответственных со стороны клиента",
]

const transcriptLines: TranscriptLine[] = [
  { time: "14:03", speaker: "Алексей", text: "Давайте зафиксируем следующий шаг по коммерческому предложению." },
  { time: "14:05", speaker: "Клиент", text: "Да, нам важно понимать финальную стоимость до конца недели." },
  { time: "14:08", speaker: "Клиент", text: "Нам важно увидеть бюджетный сценарий отдельно." },
  { time: "14:12", speaker: "Мария", text: "Я могу подготовить два варианта — базовый и расширенный." },
  { time: "14:17", speaker: "Алексей", text: "Тогда до пятницы отправим обновленную версию." },
  { time: "14:22", speaker: "Клиент", text: "Хорошо. Также хотелось бы обсудить сроки пилота." },
  { time: "14:28", speaker: "Алексей", text: "Предлагаю запланировать отдельную техническую сессию." },
  { time: "14:31", speaker: "Клиент", text: "После получения КП можем перейти к пилоту." },
  { time: "14:35", speaker: "Мария", text: "Я создам задачи по итогам и пришлю список ответственных." },
  { time: "14:40", speaker: "Алексей", text: "Отлично. Тогда фиксируем план и завершаем встречу." },
]

const extractedTasks: ExtractedTask[] = [
  { id: "1", title: "Подготовить обновленное КП", assignee: "Алексей И.", deadline: "Пт, 28 марта", priority: "high", confirmed: true },
  { id: "2", title: "Уточнить бюджетный сценарий", assignee: "Мария П.", deadline: "Чт, 27 марта", priority: "medium", confirmed: true },
  { id: "3", title: "Назначить follow-up встречу", assignee: "Ирина В.", deadline: "Пт, 28 марта", priority: "medium", confirmed: false },
  { id: "4", title: "Подготовить техническую презентацию", assignee: "Дмитрий К.", deadline: "Пн, 31 марта", priority: "low", confirmed: false },
]

const linkedMaterials: LinkedMaterial[] = [
  { id: "1", title: "Коммерческое предложение", type: "document", status: "черновик" },
  { id: "2", title: "Подготовить КП для клиента", type: "task" },
  { id: "3", title: "Follow-up встреча", type: "meeting", status: "черновик" },
  { id: "4", title: "Комментарии команды", type: "comment" },
]

const processingStatus = [
  { label: "Запись обработана", completed: true },
  { label: "Summary создано", completed: true },
  { label: "3 задачи извлечены", completed: true },
  { label: "1 follow-up рекомендован", completed: true },
]

// Priority helpers
function getPriorityColor(priority: ExtractedTask["priority"]) {
  switch (priority) {
    case "high": return "text-destructive border-destructive/30 bg-destructive/10"
    case "medium": return "text-warning border-warning/30 bg-warning/10"
    case "low": return "text-muted-foreground border-border bg-secondary/50"
  }
}

function getPriorityLabel(priority: ExtractedTask["priority"]) {
  switch (priority) {
    case "high": return "Высокий"
    case "medium": return "Средний"
    case "low": return "Низкий"
  }
}

function getMaterialIcon(type: LinkedMaterial["type"]) {
  switch (type) {
    case "document": return FileText
    case "task": return ListTodo
    case "meeting": return Calendar
    case "comment": return MessageSquare
  }
}

export function MeetingResultPage() {
  const [transcriptExpanded, setTranscriptExpanded] = useState(false)
  const [transcriptSearch, setTranscriptSearch] = useState("")
  const [showFullTranscript, setShowFullTranscript] = useState(false)
  const [tasks, setTasks] = useState(extractedTasks)

  const filteredTranscript = transcriptSearch
    ? transcriptLines.filter(line => 
        line.text.toLowerCase().includes(transcriptSearch.toLowerCase()) ||
        line.speaker.toLowerCase().includes(transcriptSearch.toLowerCase())
      )
    : transcriptLines

  const confirmedTasksCount = tasks.filter(t => t.confirmed).length

  const toggleTaskConfirm = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, confirmed: !t.confirmed } : t
    ))
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Header */}
      <div className="space-y-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/meetings" className="text-muted-foreground hover:text-foreground transition-colors">
            Встречи
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
          <span className="text-foreground">Результат встречи</span>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {meetingData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {meetingData.date}
              </span>
              <span className="text-muted-foreground/40">·</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {meetingData.time}
              </span>
              <span className="text-muted-foreground/40">·</span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                {meetingData.participants} участников
              </span>
              <span className="text-muted-foreground/40">·</span>
              <Badge variant="outline" className="text-success border-success/30 bg-success/10 font-medium">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Обработано AI
              </Badge>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Play className="h-4 w-4" />
              Открыть запись
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-2">
                  <Download className="h-4 w-4" />
                  Экспорт
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <FileText className="h-4 w-4" />
                  PDF
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <FileText className="h-4 w-4" />
                  DOCX
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <Mail className="h-4 w-4" />
                  Отправить на email
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <Copy className="h-4 w-4" />
                  Скопировать ссылку
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <Send className="h-4 w-4" />
                  Отправить в чат
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <Archive className="h-4 w-4" />
                  Архивировать
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 cursor-pointer">
                  <RefreshCw className="h-4 w-4" />
                  Повторно обработать
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 cursor-pointer text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Удалить
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Summary Block */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ai" />
              Резюме встречи
            </h2>
            <p className="text-[14px] text-foreground/85 leading-relaxed whitespace-pre-line">
              {summary}
            </p>
          </section>

          {/* Key Decisions */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">
              Ключевые договоренности
            </h2>
            <div className="space-y-2.5">
              {keyDecisions.map((decision, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 border border-transparent hover:border-border/40 transition-colors"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-semibold flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <span className="text-[13px] text-foreground/90 leading-relaxed">{decision}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Transcript Preview */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[15px] font-semibold text-foreground">
                Транскрипция
              </h2>
              <div className="relative w-48">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
                <Input
                  placeholder="Поиск..."
                  value={transcriptSearch}
                  onChange={(e) => setTranscriptSearch(e.target.value)}
                  className="h-8 pl-9 text-xs bg-secondary/50 border-border/40"
                />
              </div>
            </div>

            <div className="space-y-1">
              {(transcriptExpanded ? filteredTranscript : filteredTranscript.slice(0, 5)).map((line, index) => (
                <div
                  key={index}
                  className="flex gap-3 py-2 px-3 rounded-md hover:bg-secondary/40 transition-colors group"
                >
                  <span className="text-xs text-muted-foreground/60 font-mono w-12 flex-shrink-0 pt-0.5">
                    [{line.time}]
                  </span>
                  <span className="text-[13px] text-primary/90 font-medium w-20 flex-shrink-0 pt-0.5">
                    {line.speaker}:
                  </span>
                  <span className="text-[13px] text-foreground/80 leading-relaxed">
                    {line.text}
                  </span>
                </div>
              ))}
            </div>

            {filteredTranscript.length > 5 && (
              <div className="mt-4 pt-4 border-t border-border/40">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFullTranscript(true)}
                  className="text-primary hover:text-primary/80 gap-2"
                >
                  Показать полную транскрипцию
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            )}
          </section>

          {/* Meeting Details */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">
              Детали встречи
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: "Организатор", value: meetingData.organizer },
                { label: "Участники", value: `${meetingData.participants} человек` },
                { label: "Источник", value: meetingData.source },
                { label: "Формат", value: meetingData.format },
                { label: "Длительность", value: meetingData.duration },
                { label: "Статус", value: "Обработано", highlight: true },
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <p className="text-xs text-muted-foreground/70">{item.label}</p>
                  <p className={cn(
                    "text-[13px] font-medium",
                    item.highlight ? "text-success" : "text-foreground/90"
                  )}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Linked Materials */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">
              Связанные материалы
            </h2>
            <div className="space-y-2">
              {linkedMaterials.map((material) => {
                const Icon = getMaterialIcon(material.type)
                return (
                  <Link
                    key={material.id}
                    href={`/${material.type === "task" ? "tasks" : material.type === "meeting" ? "meetings" : "documents"}/${material.id}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-border/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-foreground/90 group-hover:text-foreground">
                          {material.title}
                        </p>
                        {material.status && (
                          <p className="text-xs text-muted-foreground/70">{material.status}</p>
                        )}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                )
              })}
            </div>
          </section>
        </div>

        {/* Right Column - Actions & Tasks */}
        <div className="space-y-5">
          {/* Extracted Tasks */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[15px] font-semibold text-foreground">
                Задачи по итогам встречи
              </h2>
              <Badge variant="outline" className="text-xs bg-ai/10 text-ai border-ai/20">
                <Sparkles className="h-3 w-3 mr-1" />
                {confirmedTasksCount}/{tasks.length}
              </Badge>
            </div>

            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "p-3.5 rounded-lg border transition-all",
                    task.confirmed 
                      ? "bg-secondary/40 border-border/40" 
                      : "bg-warning/5 border-warning/20"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={task.confirmed}
                      onCheckedChange={() => toggleTaskConfirm(task.id)}
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-[13px] font-medium leading-snug",
                        task.confirmed ? "text-foreground/80" : "text-foreground"
                      )}>
                        {task.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 bg-primary/5 text-primary/80 border-primary/20">
                          из встречи
                        </Badge>
                        <span className="text-xs text-muted-foreground/70 flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {task.assignee}
                        </span>
                        <span className="text-xs text-muted-foreground/70">
                          {task.deadline}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-border/30">
                    <Badge variant="outline" className={cn("text-[10px] font-medium", getPriorityColor(task.priority))}>
                      {getPriorityLabel(task.priority)}
                    </Badge>
                    <div className="flex-1" />
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground hover:text-foreground" asChild>
                      <Link href={`/tasks/${task.id}`}>
                        Открыть
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                      <Edit3 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {tasks.some(t => !t.confirmed) && (
              <p className="text-xs text-warning mt-4 flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5" />
                {tasks.filter(t => !t.confirmed).length} задач ожидают подтверждения
              </p>
            )}
          </section>

          {/* AI Recommendation */}
          <section className="rounded-xl bg-ai/8 border border-ai/15 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-ai" />
              <h2 className="text-sm font-semibold text-ai">Рекомендация AI</h2>
            </div>
            <p className="text-[13px] text-foreground/80 leading-relaxed mb-4">
              По итогам встречи есть риск задержки по коммерческому предложению: бюджетный сценарий не закреплен как отдельная задача. Рекомендую добавить подзадачу и поставить напоминание на завтра.
            </p>
            <Button size="sm" className="w-full h-9 bg-ai/90 hover:bg-ai text-ai-foreground">
              <Zap className="h-4 w-4 mr-2" />
              Создать подзадачу
            </Button>
          </section>

          {/* Follow-up Actions */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">
              Следующие действия
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: ListTodo, label: "Создать задачи", href: "/tasks" },
                { icon: CalendarPlus, label: "Назначить встречу", href: "/meetings" },
                { icon: Send, label: "Отправить summary", href: "#" },
                { icon: ExternalLink, label: "Перенести в Bitrix", href: "#" },
              ].map((action, index) => (
                <Link
                  key={index}
                  href={action.href}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-primary/30 transition-all text-center group"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 mb-2 group-hover:bg-primary/15 transition-colors">
                    <action.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-xs font-medium text-foreground/90">{action.label}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Processing Status */}
          <section className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">
              Статус обработки
            </h2>
            <div className="space-y-2.5">
              {processingStatus.map((status, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full",
                    status.completed ? "bg-success/15" : "bg-muted"
                  )}>
                    {status.completed ? (
                      <Check className="h-3 w-3 text-success" />
                    ) : (
                      <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                    )}
                  </div>
                  <span className={cn(
                    "text-[13px]",
                    status.completed ? "text-foreground/80" : "text-muted-foreground"
                  )}>
                    {status.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Full Transcript Modal */}
      <Dialog open={showFullTranscript} onOpenChange={setShowFullTranscript}>
        <DialogContent className="max-w-3xl max-h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Полная транскрипция</DialogTitle>
            <DialogDescription>
              {meetingData.title} · {meetingData.date}
            </DialogDescription>
          </DialogHeader>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              placeholder="Поиск по транскрипции..."
              value={transcriptSearch}
              onChange={(e) => setTranscriptSearch(e.target.value)}
              className="pl-10 bg-secondary/50 border-border/40"
            />
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 pr-2">
            {filteredTranscript.map((line, index) => (
              <div
                key={index}
                className="flex gap-3 py-2.5 px-3 rounded-md hover:bg-secondary/40 transition-colors"
              >
                <span className="text-xs text-muted-foreground/60 font-mono w-14 flex-shrink-0 pt-0.5">
                  [{line.time}]
                </span>
                <span className="text-sm text-primary/90 font-medium w-24 flex-shrink-0 pt-0.5">
                  {line.speaker}:
                </span>
                <span className="text-sm text-foreground/80 leading-relaxed">
                  {line.text}
                </span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Empty state for meetings with no extracted tasks
export function MeetingResultEmptyTasks() {
  return (
    <section className="rounded-xl bg-card border border-border/60 p-5">
      <h2 className="text-[15px] font-semibold text-foreground mb-4">
        Задачи по итогам встречи
      </h2>
      <div className="text-center py-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mx-auto mb-3">
          <ListTodo className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-foreground mb-1">Задачи еще не подтверждены</p>
        <p className="text-xs text-muted-foreground mb-4">
          Проверьте результаты обработки или создайте задачи вручную
        </p>
        <Button size="sm" className="gap-2">
          <ListTodo className="h-4 w-4" />
          Создать задачи
        </Button>
      </div>
    </section>
  )
}

// Wrapper with Shell
export function MeetingResultPageWrapper() {
  return <MeetingResultPage />
}
