"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Edit3,
  CheckCircle2,
  MoreHorizontal,
  Sparkles,
  Play,
  Info,
  ChevronDown,
  ChevronRight,
  Plus,
  GripVertical,
  Circle,
  Clock,
  AlertTriangle,
  Link2,
  MessageSquare,
  History,
  Send,
  Bold,
  Italic,
  List,
  LinkIcon,
  Code,
  User,
  Calendar,
  Briefcase,
  Video,
  Timer,
  Eye,
  Upload,
  FileText,
  FileSpreadsheet,
  File,
  X,
  Check,
  Loader2,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Status configuration
const statusConfig = {
  new: { label: "Новая", color: "bg-secondary text-secondary-foreground border-secondary" },
  in_progress: { label: "В работе", color: "bg-primary/15 text-primary border-primary/30" },
  waiting: { label: "Ожидание", color: "bg-warning/15 text-warning border-warning/30" },
  approval: { label: "На согласовании", color: "bg-ai/15 text-ai border-ai/30" },
  completed: { label: "Завершена", color: "bg-success/15 text-success border-success/30" },
  overdue: { label: "Просрочена", color: "bg-destructive/15 text-destructive border-destructive/30" },
}

const priorityConfig = {
  high: { label: "Высокий", color: "bg-destructive/10 text-destructive border-destructive/20" },
  medium: { label: "Средний", color: "bg-warning/10 text-warning border-warning/20" },
  low: { label: "Низкий", color: "bg-muted text-muted-foreground border-border" },
}

// Mock task data
const mockTask = {
  id: 410,
  title: "Подготовить КП для клиента",
  status: "in_progress" as const,
  priority: "high" as const,
  tags: ["Продажи", "Клиент", "из встречи"],
  description: "Подготовить коммерческое предложение для ООО «Альфа» по итогам встречи. Включить расценки на базовый и расширенный пакеты, условия внедрения, сроки запуска пилота и следующий шаг по согласованию.",
  assignee: { name: "Алексей И.", role: "Руководитель проекта", email: "alexey@company.ru" },
  reporter: { name: "Мария П.", role: "Sales Lead", email: "maria@company.ru" },
  dueDate: "Сегодня, 18:00",
  plannedTime: "3 ч",
  project: "Продажи / Клиент Альфа",
  linkedMeeting: "Встреча с ООО «Альфа» — статус внедрения",
  createdAt: "Сегодня, 10:42",
  updatedAt: "Сегодня, 14:32",
  source: {
    type: "meeting",
    meeting: "Встреча с ООО «Альфа» — статус внедрения",
    date: "26 марта 2026",
    participants: ["Алексей И.", "Мария П.", "Ирина В.", "Дмитрий К."],
    quote: "Нужно подготовить обновлённое коммерческое предложение и отдельно согласовать бюджетный сценарий.",
    speaker: "Мария П.",
    timestamp: "14:18",
  },
}

const subtasks = [
  { id: 1, title: "Собрать вводные по бюджету", status: "in_progress", assignee: "Мария П." },
  { id: 2, title: "Подготовить обновленное КП", status: "in_progress", assignee: "Алексей И." },
  { id: 3, title: "Проверить юридические условия", status: "approval", assignee: "Ирина В." },
  { id: 4, title: "Назначить follow-up встречу", status: "new", assignee: "Дмитрий К." },
]

const relatedTasks = [
  { id: 411, title: "Согласовать бюджетный сценарий", relation: "blocks", priority: "high" },
  { id: 412, title: "Подготовить презентацию для клиента", relation: "related", priority: "medium" },
]

const aiReports = [
  { action: "ИИ выполнил анализ задачи", status: "success", time: "сегодня, 14:32", result: "успешно" },
  { action: "Созданы 4 подзадачи", status: "success", time: "сегодня, 14:34", result: "успешно" },
  { action: "Проверка рисков", status: "warning", time: "сегодня, 14:36", result: "найдено 2 риска" },
]

const comments = [
  { 
    id: 1, 
    author: "Мария П.", 
    text: "Добавила вводные по бюджету в общую папку. Нужно учесть два сценария — базовый и расширенный.", 
    time: "сегодня, 12:15" 
  },
  { 
    id: 2, 
    author: "Алексей И.", 
    text: "Принял, спасибо! Посмотрю и включу в КП.", 
    time: "сегодня, 12:48" 
  },
]

const timeEntries = [
  { description: "анализ встречи", duration: "40 мин" },
  { description: "подготовка КП", duration: "40 мин" },
]

const attachments = [
  { name: "Коммерческое_предложение.docx", type: "DOCX", size: "240 KB" },
  { name: "Расчет_стоимости.xlsx", type: "XLSX", size: "180 KB" },
  { name: "Бриф_клиента.pdf", type: "PDF", size: "520 KB" },
]

const watchers = ["Алексей И.", "Мария П.", "Ирина В."]

// AI Actions Component
function AIActionsBlock({ onShowSource }: { onShowSource: () => void }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingAction, setProcessingAction] = useState<string | null>(null)

  const aiActions = [
    { id: "analyze", label: "Анализ задачи", icon: Sparkles },
    { id: "subtasks", label: "Разбить на подзадачи", icon: List },
    { id: "improve", label: "Улучшить описание", icon: Edit3 },
    { id: "risks", label: "Найти риски", icon: AlertTriangle },
    { id: "summary", label: "Сформировать summary", icon: FileText },
    { id: "report", label: "Подготовить отчёт", icon: FileSpreadsheet },
  ]

  const handleAction = (actionId: string) => {
    setIsProcessing(true)
    setProcessingAction(actionId)
    setTimeout(() => {
      setIsProcessing(false)
      setProcessingAction(null)
    }, 2000)
  }

  return (
    <div className="rounded-xl border border-ai/20 bg-gradient-to-br from-ai/5 to-transparent p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ai/15">
            <Sparkles className="h-4.5 w-4.5 text-ai" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">AI-помощь по задаче</h3>
            <p className="text-xs text-muted-foreground mt-0.5">ИИ помогает анализировать, находить риски и ускорять выполнение</p>
          </div>
        </div>
      </div>

      {isProcessing && (
        <div className="mb-4 p-3 rounded-lg bg-ai/10 border border-ai/20 flex items-center gap-3">
          <Loader2 className="h-4 w-4 text-ai animate-spin" />
          <span className="text-sm text-ai">ИИ анализирует задачу…</span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
        {aiActions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleAction(action.id)}
            disabled={isProcessing}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-lg text-left transition-all",
              "bg-background/50 hover:bg-ai/10 border border-border/50 hover:border-ai/30",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              processingAction === action.id && "bg-ai/15 border-ai/30"
            )}
          >
            <action.icon className="h-3.5 w-3.5 text-ai/80" />
            <span className="text-xs font-medium text-foreground/80">{action.label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-ai/10">
        <Button size="sm" className="h-8 text-xs bg-ai hover:bg-ai/90 text-ai-foreground">
          <Play className="h-3.5 w-3.5 mr-1.5" />
          Запустить AI-команды
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 text-xs text-ai hover:text-ai hover:bg-ai/10"
          onClick={onShowSource}
        >
          <Info className="h-3.5 w-3.5 mr-1.5" />
          Подробнее
        </Button>
      </div>
    </div>
  )
}

// Source Details Panel
function SourceDetailsPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-foreground">Источник задачи</h4>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            <Video className="h-3 w-3 mr-1" />
            Создано из встречи
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Video className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">{mockTask.source.meeting}</p>
              <p className="text-xs text-muted-foreground">{mockTask.source.date}</p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider">Участники</p>
          <div className="flex flex-wrap gap-1.5">
            {mockTask.source.participants.map((p) => (
              <Badge key={p} variant="secondary" className="text-xs px-2 py-0.5">
                {p}
              </Badge>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-secondary/30 border-l-2 border-primary/50">
          <p className="text-sm text-foreground/90 italic mb-2">&ldquo;{mockTask.source.quote}&rdquo;</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium">{mockTask.source.speaker}</span>
            <span>•</span>
            <span>{mockTask.source.timestamp}</span>
          </div>
        </div>

        <Button variant="outline" size="sm" className="w-full h-8 text-xs">
          <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
          Открыть транскрибацию
        </Button>
      </div>
    </div>
  )
}

// Subtasks Block
function SubtasksBlock() {
  const [newSubtask, setNewSubtask] = useState("")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in_progress": return <Circle className="h-4 w-4 text-primary fill-primary/20" />
      case "approval": return <Clock className="h-4 w-4 text-ai" />
      case "completed": return <CheckCircle2 className="h-4 w-4 text-success" />
      default: return <Circle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in_progress": return "В работе"
      case "approval": return "На проверке"
      case "completed": return "Готово"
      default: return "К выполнению"
    }
  }

  return (
    <div className="rounded-xl border border-border/60 bg-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
        <h3 className="text-sm font-semibold text-foreground">Подзадачи</h3>
        <Badge variant="secondary" className="text-xs">{subtasks.length}</Badge>
      </div>

      <div className="divide-y divide-border/30">
        {subtasks.map((subtask) => (
          <div 
            key={subtask.id} 
            className="flex items-center gap-3 px-5 py-3 hover:bg-secondary/20 transition-colors group"
          >
            <GripVertical className="h-4 w-4 text-muted-foreground/30 opacity-0 group-hover:opacity-100 cursor-grab" />
            <button className="flex-shrink-0">
              {getStatusIcon(subtask.status)}
            </button>
            <span className="flex-1 text-sm text-foreground/90">{subtask.title}</span>
            <Badge variant="outline" className="text-[10px] px-1.5 py-0.5 text-muted-foreground">
              {getStatusLabel(subtask.status)}
            </Badge>
            <span className="text-xs text-muted-foreground">{subtask.assignee}</span>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border/30">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Добавить подзадачу..."
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            className="h-8 text-sm bg-transparent border-0 focus-visible:ring-0 px-0 placeholder:text-muted-foreground/50"
          />
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Related Tasks Block
function RelatedTasksBlock() {
  return (
    <div className="rounded-xl border border-border/60 bg-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
        <h3 className="text-sm font-semibold text-foreground">Связанные задачи</h3>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground hover:text-foreground">
          <Plus className="h-3.5 w-3.5 mr-1" />
          Добавить
        </Button>
      </div>

      <div className="divide-y divide-border/30">
        {relatedTasks.map((task) => (
          <div key={task.id} className="flex items-center gap-3 px-5 py-3 hover:bg-secondary/20 transition-colors">
            <Link2 className="h-4 w-4 text-muted-foreground/50" />
            <span className="flex-1 text-sm text-foreground/90">{task.title}</span>
            <Badge variant="outline" className={cn(
              "text-[10px] px-1.5 py-0.5",
              task.relation === "blocks" ? "text-destructive border-destructive/30" : "text-muted-foreground"
            )}>
              {task.relation === "blocks" ? "Блокирует" : "Связана"}
            </Badge>
            <Badge variant="outline" className={cn(
              "text-[10px] px-1.5 py-0.5",
              priorityConfig[task.priority as keyof typeof priorityConfig].color
            )}>
              {priorityConfig[task.priority as keyof typeof priorityConfig].label}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}

// AI Reports Block
function AIReportsBlock() {
  return (
    <div className="rounded-xl border border-border/60 bg-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
        <h3 className="text-sm font-semibold text-foreground">AI-отчёты и история запусков</h3>
      </div>

      <div className="divide-y divide-border/30">
        {aiReports.map((report, idx) => (
          <div key={idx} className="flex items-center gap-3 px-5 py-3">
            <div className={cn(
              "h-2 w-2 rounded-full",
              report.status === "success" ? "bg-success" : "bg-warning"
            )} />
            <span className="flex-1 text-sm text-foreground/80">{report.action}</span>
            <Badge variant="outline" className={cn(
              "text-[10px] px-1.5 py-0.5",
              report.status === "success" ? "text-success border-success/30" : "text-warning border-warning/30"
            )}>
              {report.result}
            </Badge>
            <span className="text-xs text-muted-foreground">{report.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Comments Block
function CommentsBlock() {
  const [activeTab, setActiveTab] = useState<"comments" | "history">("comments")
  const [newComment, setNewComment] = useState("")

  return (
    <div className="rounded-xl border border-border/60 bg-card">
      <div className="flex items-center gap-1 px-5 py-3 border-b border-border/50">
        <button
          onClick={() => setActiveTab("comments")}
          className={cn(
            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
            activeTab === "comments" 
              ? "bg-secondary text-foreground" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <MessageSquare className="h-3.5 w-3.5 inline mr-1.5" />
          Комментарии
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={cn(
            "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
            activeTab === "history" 
              ? "bg-secondary text-foreground" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <History className="h-3.5 w-3.5 inline mr-1.5" />
          История
        </button>
      </div>

      {activeTab === "comments" ? (
        <div className="p-5 space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-medium">{comment.author.split(" ").map(n => n[0]).join("")}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{comment.author}</span>
                  <span className="text-xs text-muted-foreground">{comment.time}</span>
                </div>
                <p className="text-sm text-foreground/80">{comment.text}</p>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-border/30">
            <div className="rounded-lg border border-border/50 bg-background/50 focus-within:border-primary/50 transition-colors">
              <Textarea
                placeholder="Напишите комментарий…"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px] border-0 resize-none focus-visible:ring-0 text-sm"
              />
              <div className="flex items-center justify-between px-3 py-2 border-t border-border/30">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                    <Bold className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                    <Italic className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                    <List className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                    <LinkIcon className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                    <Code className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">Ctrl+Enter</span>
                  <Button 
                    size="sm" 
                    className="h-7 text-xs"
                    disabled={!newComment.trim()}
                  >
                    <Send className="h-3.5 w-3.5 mr-1" />
                    Отправить
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 space-y-3">
          {[
            { action: "Статус изменён на «В работе»", user: "Алексей И.", time: "сегодня, 11:20" },
            { action: "Добавлен исполнитель: Алексей И.", user: "Мария П.", time: "сегодня, 10:45" },
            { action: "AI создал 4 подзадачи", user: "Система", time: "сегодня, 14:34" },
            { action: "Добавлено вложение: Бриф_клиента.pdf", user: "Мария П.", time: "сегодня, 12:10" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 text-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40 mt-2" />
              <div className="flex-1">
                <span className="text-foreground/80">{item.action}</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-muted-foreground">{item.user}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Details Card (Right Column)
function DetailsCard() {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Детали</h3>

      <div className="space-y-3.5">
        <div className="flex items-start justify-between">
          <span className="text-xs text-muted-foreground">Исполнитель</span>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{mockTask.assignee.name}</p>
            <p className="text-xs text-muted-foreground">{mockTask.assignee.role}</p>
          </div>
        </div>

        <div className="flex items-start justify-between">
          <span className="text-xs text-muted-foreground">Постановщик</span>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{mockTask.reporter.name}</p>
            <p className="text-xs text-muted-foreground">{mockTask.reporter.role}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Срок</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-destructive" />
            <span className="text-sm font-medium text-destructive">{mockTask.dueDate}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Плановое время</span>
          <span className="text-sm text-foreground">{mockTask.plannedTime}</span>
        </div>

        <div className="flex items-start justify-between">
          <span className="text-xs text-muted-foreground">Проект</span>
          <span className="text-sm text-foreground text-right">{mockTask.project}</span>
        </div>

        <div className="flex items-start justify-between">
          <span className="text-xs text-muted-foreground">Встреча</span>
          <Link href="/meetings" className="text-sm text-primary hover:underline text-right max-w-[180px]">
            {mockTask.linkedMeeting}
          </Link>
        </div>

        <div className="pt-3 border-t border-border/30 space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Создано</span>
            <span>{mockTask.createdAt}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Обновлено</span>
            <span>{mockTask.updatedAt}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Time Tracking Card
function TimeTrackingCard() {
  const loggedMinutes = 80
  const plannedMinutes = 180
  const progress = (loggedMinutes / plannedMinutes) * 100

  return (
    <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Учёт времени</h3>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-semibold text-foreground">1 ч 20 мин</span>
          <span className="text-sm text-muted-foreground">из {mockTask.plannedTime}</span>
        </div>

        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="flex gap-2">
          <Button size="sm" className="flex-1 h-8 text-xs">
            <Timer className="h-3.5 w-3.5 mr-1.5" />
            Запустить таймер
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            <Plus className="h-3.5 w-3.5 mr-1" />
            Добавить
          </Button>
        </div>

        <div className="pt-3 border-t border-border/30 space-y-2">
          {timeEntries.map((entry, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{entry.description}</span>
              <span className="text-foreground">{entry.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Watchers Card
function WatchersCard() {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Наблюдатели</h3>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground hover:text-foreground">
          <Plus className="h-3.5 w-3.5 mr-1" />
          Добавить
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex -space-x-2">
          {watchers.map((watcher, idx) => (
            <div 
              key={idx}
              className="h-8 w-8 rounded-full bg-secondary border-2 border-card flex items-center justify-center"
              title={watcher}
            >
              <span className="text-[10px] font-medium">{watcher.split(" ").map(n => n[0]).join("")}</span>
            </div>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">{watchers.length} человека</span>
      </div>
    </div>
  )
}

// Attachments Card
function AttachmentsCard() {
  const getFileIcon = (type: string) => {
    switch (type) {
      case "DOCX": return <FileText className="h-4 w-4 text-primary" />
      case "XLSX": return <FileSpreadsheet className="h-4 w-4 text-success" />
      case "PDF": return <File className="h-4 w-4 text-destructive" />
      default: return <File className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Вложения</h3>

      <div className="border-2 border-dashed border-border/60 rounded-lg p-4 text-center hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-pointer">
        <Upload className="h-5 w-5 mx-auto text-muted-foreground mb-2" />
        <p className="text-xs text-muted-foreground">Перетащите файлы сюда или загрузите</p>
      </div>

      <div className="space-y-2">
        {attachments.map((file, idx) => (
          <div key={idx} className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
            {getFileIcon(file.type)}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{file.name}</p>
              <p className="text-[10px] text-muted-foreground">{file.type} • {file.size}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-muted-foreground text-center">Максимальный размер файла — 5 МБ</p>
    </div>
  )
}

// Main Component
export function TaskDetailPage({ taskId }: { taskId: string }) {
  const [showSource, setShowSource] = useState(false)

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/30">
        <div className="px-6 py-4">
          {/* Back Link */}
          <Link 
            href="/tasks" 
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            К задачам
          </Link>

          {/* Title Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-muted-foreground">#{mockTask.id}</span>
                <Badge variant="outline" className={cn("text-xs font-medium", statusConfig[mockTask.status].color)}>
                  {statusConfig[mockTask.status].label}
                </Badge>
                <Badge variant="outline" className={cn("text-xs font-medium", priorityConfig[mockTask.priority].color)}>
                  {priorityConfig[mockTask.priority].label}
                </Badge>
              </div>
              <h1 className="text-xl font-semibold text-foreground mb-3">{mockTask.title}</h1>
              <div className="flex flex-wrap gap-1.5">
                {mockTask.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs px-2 py-0.5 bg-secondary/60">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button variant="outline" size="sm" className="h-9 text-xs">
                <Edit3 className="h-3.5 w-3.5 mr-1.5" />
                Редактировать
              </Button>
              <Button size="sm" className="h-9 text-xs bg-success hover:bg-success/90 text-success-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                Завершить
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Дублировать</DropdownMenuItem>
                  <DropdownMenuItem>Архивировать</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Удалить</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex gap-6">
          {/* Main Column */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Description */}
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Описание</h3>
              <div className="prose prose-sm max-w-none text-foreground/80">
                <p className="leading-relaxed">{mockTask.description}</p>
              </div>
            </div>

            {/* AI Actions */}
            <AIActionsBlock onShowSource={() => setShowSource(true)} />

            {/* Source Details (conditional) */}
            {showSource && <SourceDetailsPanel onClose={() => setShowSource(false)} />}

            {/* Subtasks */}
            <SubtasksBlock />

            {/* Related Tasks */}
            <RelatedTasksBlock />

            {/* AI Reports */}
            <AIReportsBlock />

            {/* Comments */}
            <CommentsBlock />
          </div>

          {/* Right Column */}
          <div className="w-[320px] flex-shrink-0 space-y-5 hidden lg:block">
            <DetailsCard />
            <TimeTrackingCard />
            <WatchersCard />
            <AttachmentsCard />
          </div>
        </div>

        {/* Mobile Right Column */}
        <div className="mt-6 space-y-5 lg:hidden">
          <DetailsCard />
          <TimeTrackingCard />
          <WatchersCard />
          <AttachmentsCard />
        </div>
      </div>
    </div>
  )
}
