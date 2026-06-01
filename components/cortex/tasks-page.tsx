"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Clock,
  Tag,
  Paperclip,
  MessageSquare,
  FileText,
  Video,
  Sparkles,
  X,
  CheckCircle2,
  Circle,
  AlertCircle,
  LayoutList,
  LayoutGrid,
  SlidersHorizontal,
  ArrowUpDown,
  Building2,
  Send,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Task data
interface Task {
  id: number
  title: string
  description: string
  status: "new" | "in_progress" | "waiting" | "approval" | "completed" | "overdue"
  priority: "high" | "medium" | "low"
  deadline: string
  deadlineDate: Date
  assignee: string
  tags: string[]
  source?: "meeting" | "ai" | "document"
  comments: number
  attachments: number
  linkedMeeting?: string
  linkedDocument?: string
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Подготовить КП для клиента",
    description: "Подготовить коммерческое предложение для ООО «Альфа» по итогам встречи. Включить расценки на базовый и расширенный пакеты.",
    status: "in_progress",
    priority: "high",
    deadline: "Сегодня, 18:00",
    deadlineDate: new Date(),
    assignee: "Алексей И.",
    tags: ["Продажи", "Клиент"],
    source: "meeting",
    comments: 3,
    attachments: 1,
    linkedMeeting: "Встреча с ООО «Альфа»",
  },
  {
    id: 2,
    title: "Согласовать договор",
    description: "Отправить договор юристам на финальное согласование. Проверить пункты 3.2 и 4.1.",
    status: "approval",
    priority: "high",
    deadline: "Сегодня, 17:00",
    deadlineDate: new Date(),
    assignee: "Алексей И.",
    tags: ["Юридические"],
    comments: 5,
    attachments: 2,
    linkedDocument: "Договор_v3.docx",
  },
  {
    id: 3,
    title: "Проверить задачи после встречи",
    description: "Проверить выполнение договоренностей с предыдущей встречи команды.",
    status: "new",
    priority: "medium",
    deadline: "Завтра",
    deadlineDate: new Date(Date.now() + 86400000),
    assignee: "Алексей И.",
    tags: ["Команда"],
    source: "ai",
    comments: 0,
    attachments: 0,
  },
  {
    id: 4,
    title: "Обновить план запуска",
    description: "Актуализировать план запуска нового продукта с учетом обратной связи от маркетинга.",
    status: "in_progress",
    priority: "medium",
    deadline: "Пт, 28 мар",
    deadlineDate: new Date(Date.now() + 3 * 86400000),
    assignee: "Алексей И.",
    tags: ["Продукт", "Запуск"],
    comments: 2,
    attachments: 1,
  },
  {
    id: 5,
    title: "Подготовить отчет по продажам",
    description: "Сформировать еженедельный отчет по продажам за текущую неделю.",
    status: "new",
    priority: "low",
    deadline: "Пн, 31 мар",
    deadlineDate: new Date(Date.now() + 6 * 86400000),
    assignee: "Алексей И.",
    tags: ["Отчеты", "Продажи"],
    comments: 0,
    attachments: 0,
  },
  {
    id: 6,
    title: "Отправить документы на согласование",
    description: "Подготовить пакет документов и отправить контрагенту.",
    status: "waiting",
    priority: "medium",
    deadline: "Чт, 27 мар",
    deadlineDate: new Date(Date.now() + 2 * 86400000),
    assignee: "Алексей И.",
    tags: ["Документы"],
    source: "document",
    comments: 1,
    attachments: 3,
  },
  {
    id: 7,
    title: "Проверить комментарии по проекту",
    description: "Просмотреть и ответить на комментарии команды в проектной документации.",
    status: "new",
    priority: "low",
    deadline: "Пт, 28 мар",
    deadlineDate: new Date(Date.now() + 3 * 86400000),
    assignee: "Алексей И.",
    tags: ["Проект"],
    comments: 7,
    attachments: 0,
  },
  {
    id: 8,
    title: "Подтвердить дедлайны по команде",
    description: "Провести сверку дедлайнов с командой и обновить статусы в системе.",
    status: "overdue",
    priority: "high",
    deadline: "Вчера",
    deadlineDate: new Date(Date.now() - 86400000),
    assignee: "Алексей И.",
    tags: ["Команда", "Срочно"],
    comments: 2,
    attachments: 0,
  },
]

const statusConfig = {
  new: { label: "Новая", color: "bg-muted text-muted-foreground border-muted", icon: Circle },
  in_progress: { label: "В работе", color: "bg-primary/15 text-primary border-primary/25", icon: Clock },
  waiting: { label: "Ожидает", color: "bg-warning/15 text-warning border-warning/25", icon: Clock },
  approval: { label: "На согласовании", color: "bg-ai/15 text-ai border-ai/25", icon: FileText },
  completed: { label: "Выполнена", color: "bg-success/15 text-success border-success/25", icon: CheckCircle2 },
  overdue: { label: "Просрочена", color: "bg-destructive/15 text-destructive border-destructive/25", icon: AlertCircle },
}

const priorityConfig = {
  high: { label: "Высокий", color: "bg-destructive/15 text-destructive border-destructive/20" },
  medium: { label: "Средний", color: "bg-warning/15 text-warning border-warning/25" },
  low: { label: "Низкий", color: "bg-muted text-muted-foreground border-muted" },
}

const sourceConfig = {
  meeting: { label: "из встречи", icon: Video, color: "text-success" },
  ai: { label: "из AI", icon: Sparkles, color: "text-ai" },
  document: { label: "из документа", icon: FileText, color: "text-primary" },
}

// AI Panel for Tasks
function TasksAIPanel() {
  const suggestedPrompts = [
    "Что просрочено?",
    "Какие задачи требуют внимания?",
    "Разбей задачу на шаги",
    "Summary по задачам за неделю",
  ]

  return (
    <aside className="hidden xl:flex w-80 flex-col bg-card/30 border-l border-border/50">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/15">
          <Sparkles className="h-4 w-4 text-ai" />
        </div>
        <div>
          <span className="text-sm font-semibold text-foreground">AI по задачам</span>
          <p className="text-[11px] text-muted-foreground/70">Контекстная помощь</p>
        </div>
      </div>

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
            <span className="text-xs font-semibold text-ai">Рекомендация AI</span>
          </div>
          <p className="text-[13px] text-foreground/80 leading-relaxed mb-4">
            У 3 задач высокий приоритет и срок сегодня. Предлагаю проверить дедлайны и ответственных.
          </p>
          <Button size="sm" className="w-full h-9 text-xs font-medium bg-ai/90 hover:bg-ai text-ai-foreground shadow-sm">
            Показать задачи
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1">Статистика</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-lg bg-secondary/30">
              <p className="text-xl font-semibold text-foreground">8</p>
              <p className="text-[11px] text-muted-foreground/70">Всего задач</p>
            </div>
            <div className="p-3 rounded-lg bg-destructive/10">
              <p className="text-xl font-semibold text-destructive">1</p>
              <p className="text-[11px] text-muted-foreground/70">Просрочено</p>
            </div>
            <div className="p-3 rounded-lg bg-warning/10">
              <p className="text-xl font-semibold text-warning">2</p>
              <p className="text-[11px] text-muted-foreground/70">Срочные</p>
            </div>
            <div className="p-3 rounded-lg bg-success/10">
              <p className="text-xl font-semibold text-success">0</p>
              <p className="text-[11px] text-muted-foreground/70">Выполнено</p>
            </div>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border/40 bg-card/50">
        <div className="relative">
          <Input
            placeholder="Спросите AI о задачах..."
            className="pr-11 h-10 bg-secondary/40 border-border/40 text-sm placeholder:text-muted-foreground/60 rounded-lg focus:border-ai/40 focus:ring-ai/20"
          />
          <Button
            size="icon"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 bg-ai/90 hover:bg-ai shadow-sm"
          >
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </aside>
  )
}

// Create Task Modal
function CreateTaskModal({ 
  open, 
  onClose 
}: { 
  open: boolean
  onClose: () => void 
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[520px] bg-card border-border/60">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Создать задачу</DialogTitle>
          <DialogDescription>
            Добавьте новую задачу в список для отслеживания
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-[13px]">Название задачи</Label>
            <Input 
              id="title" 
              placeholder="Введите название..." 
              className="h-10 bg-secondary/40 border-border/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[13px]">Описание</Label>
            <Textarea 
              id="description" 
              placeholder="Добавьте описание задачи..." 
              className="min-h-[80px] bg-secondary/40 border-border/40 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[13px]">Статус</Label>
              <Select defaultValue="new">
                <SelectTrigger className="h-10 bg-secondary/40 border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">Новая</SelectItem>
                  <SelectItem value="in_progress">В работе</SelectItem>
                  <SelectItem value="waiting">Ожидает</SelectItem>
                  <SelectItem value="approval">На согласовании</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">Приоритет</Label>
              <Select defaultValue="medium">
                <SelectTrigger className="h-10 bg-secondary/40 border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">Высокий</SelectItem>
                  <SelectItem value="medium">Средний</SelectItem>
                  <SelectItem value="low">Низкий</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[13px]">Срок</Label>
              <Input 
                type="date" 
                className="h-10 bg-secondary/40 border-border/40"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[13px]">Исполнитель</Label>
              <Select defaultValue="me">
                <SelectTrigger className="h-10 bg-secondary/40 border-border/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="me">Алексей И. (я)</SelectItem>
                  <SelectItem value="anna">Анна С.</SelectItem>
                  <SelectItem value="dmitry">Дмитрий П.</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[13px]">Теги</Label>
            <Input 
              placeholder="Введите теги через запятую..." 
              className="h-10 bg-secondary/40 border-border/40"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-[13px] text-foreground/80">Создать в Bitrix</span>
            </div>
            <Switch />
          </div>

          <Button variant="outline" className="w-full h-9 text-xs border-dashed border-border/60">
            <Paperclip className="h-3.5 w-3.5 mr-2" />
            Добавить вложение
          </Button>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="secondary" onClick={onClose} className="h-9 text-xs">
            Отмена
          </Button>
          <Button onClick={onClose} className="h-9 text-xs">
            Создать задачу
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Empty State
function EmptyState({ onCreateTask }: { onCreateTask: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/50 mb-4">
        <CheckCircle2 className="h-8 w-8 text-muted-foreground/50" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">Задач пока нет</h3>
      <p className="text-sm text-muted-foreground/70 text-center mb-6 max-w-xs">
        Создайте первую задачу или попросите AI помочь с постановкой
      </p>
      <div className="flex gap-3">
        <Button onClick={onCreateTask} className="h-9 text-xs">
          <Plus className="h-3.5 w-3.5 mr-2" />
          Создать задачу
        </Button>
        <Button variant="secondary" className="h-9 text-xs">
          <Sparkles className="h-3.5 w-3.5 mr-2" />
          Спросить AI
        </Button>
      </div>
    </div>
  )
}

// No Results State
function NoResultsState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/50 mb-4">
        <Search className="h-8 w-8 text-muted-foreground/50" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">По вашему запросу задачи не найдены</h3>
      <p className="text-sm text-muted-foreground/70 text-center max-w-xs">
        Попробуйте изменить фильтры или запрос
      </p>
    </div>
  )
}

// Main Tasks Page
export function TasksPage() {
  const [tasks] = useState<Task[]>(initialTasks)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("deadline")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks]

    // Search filter
    if (searchQuery) {
      result = result.filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((task) => task.status === statusFilter)
    }

    // Priority filter
    if (priorityFilter !== "all") {
      result = result.filter((task) => task.priority === priorityFilter)
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "deadline":
          return a.deadlineDate.getTime() - b.deadlineDate.getTime()
        case "priority":
          const priorityOrder = { high: 0, medium: 1, low: 2 }
          return priorityOrder[a.priority] - priorityOrder[b.priority]
        case "newest":
          return b.id - a.id
        default:
          return 0
      }
    })

    return result
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy])

  const hasActiveFilters = statusFilter !== "all" || priorityFilter !== "all" || searchQuery

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="space-y-1 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">Мои задачи</h1>
              <p className="text-sm text-muted-foreground/80 mt-1">
                Все ваши рабочие задачи, сроки и приоритеты в одном месте
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/tasks/company">
                <Button variant="outline" size="sm" className="h-9 text-xs border-border/60">
                  <Building2 className="h-3.5 w-3.5 mr-2" />
                  Задачи компании
                </Button>
              </Link>
              <Button onClick={() => setCreateModalOpen(true)} size="sm" className="h-9 text-xs">
                <Plus className="h-3.5 w-3.5 mr-2" />
                Создать задачу
              </Button>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              placeholder="Поиск по задачам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-secondary/40 border-border/40 text-sm placeholder:text-muted-foreground/50"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className={cn(
                  "h-9 text-xs border-border/60",
                  statusFilter !== "all" && "border-primary/40 text-primary"
                )}>
                  Статус
                  <ChevronDown className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>Все статусы</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setStatusFilter("new")}>Новая</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("in_progress")}>В работе</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("waiting")}>Ожидает</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("approval")}>На согласовании</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("completed")}>Выполнена</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("overdue")}>Просрочена</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className={cn(
                  "h-9 text-xs border-border/60",
                  priorityFilter !== "all" && "border-primary/40 text-primary"
                )}>
                  Приоритет
                  <ChevronDown className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setPriorityFilter("all")}>Все приоритеты</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setPriorityFilter("high")}>Высокий</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("medium")}>Средний</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("low")}>Низкий</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 text-xs border-border/60">
                  <ArrowUpDown className="h-3.5 w-3.5 mr-1.5" />
                  Сортировка
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setSortBy("deadline")}>Ближайший дедлайн</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("priority")}>По приоритету</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("newest")}>Новые сверху</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {hasActiveFilters && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-9 text-xs text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("all")
                  setPriorityFilter("all")
                }}
              >
                <X className="h-3.5 w-3.5 mr-1" />
                Сбросить
              </Button>
            )}
          </div>

          {/* View Toggle */}
          <div className="hidden sm:flex items-center gap-1 ml-auto border border-border/60 rounded-lg p-0.5">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("list")}
            >
              <LayoutList className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-auto">
          {filteredTasks.length === 0 && !hasActiveFilters ? (
            <EmptyState onCreateTask={() => setCreateModalOpen(true)} />
          ) : filteredTasks.length === 0 && hasActiveFilters ? (
            <NoResultsState />
          ) : (
            <div className={cn(
              viewMode === "list" ? "space-y-2" : "grid grid-cols-1 md:grid-cols-2 gap-3"
            )}>
              {filteredTasks.map((task) => {
                const StatusIcon = statusConfig[task.status].icon

                return (
                  <Link
                    key={task.id}
                    href={`/tasks/${task.id}`}
                    className={cn(
                      "block w-full text-left p-4 rounded-xl border transition-all duration-150 group",
                      "bg-card border-border/60 hover:border-border hover:bg-card/80"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        {/* Title */}
                        <h3 className="text-[14px] font-medium leading-snug mb-2 text-foreground/90 group-hover:text-foreground">
                          {task.title}
                        </h3>

                        {/* Status & Priority Badges */}
                        <div className="flex items-center gap-2 flex-wrap mb-2.5">
                          <Badge variant="outline" className={cn("text-[11px] px-2 py-0.5 font-medium border", statusConfig[task.status].color)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusConfig[task.status].label}
                          </Badge>
                          <Badge variant="outline" className={cn("text-[11px] px-2 py-0.5 font-medium border", priorityConfig[task.priority].color)}>
                            {priorityConfig[task.priority].label}
                          </Badge>
                          {task.source && (
                            <Badge variant="secondary" className="text-[11px] px-2 py-0.5 font-medium bg-secondary/50">
                              {(() => {
                                const SourceIcon = sourceConfig[task.source].icon
                                return <SourceIcon className={cn("h-3 w-3 mr-1", sourceConfig[task.source].color)} />
                              })()}
                              {sourceConfig[task.source].label}
                            </Badge>
                          )}
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-[12px] text-muted-foreground/70">
                          <span className={cn(
                            "flex items-center gap-1",
                            task.status === "overdue" && "text-destructive"
                          )}>
                            <Clock className="h-3 w-3" />
                            {task.deadline}
                          </span>
                          {task.tags.length > 0 && (
                            <span className="flex items-center gap-1">
                              <Tag className="h-3 w-3" />
                              {task.tags.slice(0, 2).join(", ")}
                              {task.tags.length > 2 && `+${task.tags.length - 2}`}
                            </span>
                          )}
                          {task.comments > 0 && (
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {task.comments}
                            </span>
                          )}
                          {task.attachments > 0 && (
                            <span className="flex items-center gap-1">
                              <Paperclip className="h-3 w-3" />
                              {task.attachments}
                            </span>
                          )}
                        </div>
                      </div>

                      <ChevronRight className="h-4 w-4 flex-shrink-0 transition-all text-muted-foreground/30 opacity-0 group-hover:opacity-100" />
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create Task Modal */}
      <CreateTaskModal 
        open={createModalOpen} 
        onClose={() => setCreateModalOpen(false)} 
      />
    </div>
  )
}

// Shell variant without default AI panel
export function TasksPageWithAIPanel() {
  return (
    <div className="flex h-[calc(100vh-3.5rem)] -m-5 lg:-m-8">
      <div className="flex-1 overflow-auto p-5 lg:p-8">
        <TasksPage />
      </div>
      <TasksAIPanel />
    </div>
  )
}
