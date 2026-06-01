"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  Clock,
  Calendar,
  User,
  Tag,
  Paperclip,
  MessageSquare,
  FileText,
  Video,
  Sparkles,
  X,
  ArrowRight,
  CheckCircle2,
  Circle,
  AlertCircle,
  ArrowUpDown,
  Building2,
  Download,
  Filter,
  Users,
  MoreHorizontal,
  ExternalLink,
  ListTodo,
  AlertTriangle,
  Loader2,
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
interface CompanyTask {
  id: number
  title: string
  description: string
  status: "new" | "in_progress" | "waiting" | "approval" | "completed" | "overdue"
  priority: "high" | "medium" | "low"
  deadline: string
  deadlineDate: Date
  assignee: string
  team: string
  tags: string[]
  source?: "meeting" | "ai" | "document"
  comments: number
  attachments: number
  linkedMeeting?: string
  linkedDocument?: string
}

const companyTasks: CompanyTask[] = [
  {
    id: 1,
    title: "Подготовить КП для клиента Альфа",
    description: "Подготовить коммерческое предложение для ООО «Альфа» по итогам встречи. Включить расценки на базовый и расширенный пакеты.",
    status: "in_progress",
    priority: "high",
    deadline: "Сегодня, 18:00",
    deadlineDate: new Date(),
    assignee: "Алексей И.",
    team: "Продажи",
    tags: ["Клиент", "Срочное"],
    source: "meeting",
    comments: 3,
    attachments: 1,
    linkedMeeting: "Встреча с ООО «Альфа»",
  },
  {
    id: 2,
    title: "Согласовать договор на внедрение",
    description: "Отправить договор юристам на финальное согласование. Проверить пункты 3.2 и 4.1.",
    status: "approval",
    priority: "high",
    deadline: "Сегодня, 17:00",
    deadlineDate: new Date(),
    assignee: "Мария С.",
    team: "Операции",
    tags: ["Юридические", "Внедрение"],
    comments: 5,
    attachments: 2,
    linkedDocument: "Договор_v3.docx",
  },
  {
    id: 3,
    title: "Проверить бюджетный сценарий",
    description: "Проверить бюджетный сценарий на Q2 с учётом новых вводных от финансового отдела.",
    status: "overdue",
    priority: "high",
    deadline: "Вчера",
    deadlineDate: new Date(Date.now() - 86400000),
    assignee: "Дмитрий К.",
    team: "Финансы",
    tags: ["Бюджет", "Q2"],
    comments: 2,
    attachments: 1,
  },
  {
    id: 4,
    title: "Отправить документ на согласование",
    description: "Финальный документ по проекту внедрения отправить на подпись клиенту.",
    status: "waiting",
    priority: "medium",
    deadline: "Завтра",
    deadlineDate: new Date(Date.now() + 86400000),
    assignee: "Елена П.",
    team: "Внедрение",
    tags: ["Документ", "Клиент"],
    source: "document",
    comments: 1,
    attachments: 3,
    linkedDocument: "Акт_внедрения.pdf",
  },
  {
    id: 5,
    title: "Назначить follow-up встречу",
    description: "Запланировать follow-up встречу с командой клиента по итогам презентации.",
    status: "new",
    priority: "medium",
    deadline: "Пт, 28 мар",
    deadlineDate: new Date(Date.now() + 3 * 86400000),
    assignee: "Алексей И.",
    team: "Продажи",
    tags: ["Встреча", "Клиент"],
    source: "ai",
    comments: 0,
    attachments: 0,
  },
  {
    id: 6,
    title: "Подготовить отчет по продажам",
    description: "Сформировать еженедельный отчет по продажам за текущую неделю.",
    status: "new",
    priority: "low",
    deadline: "Пн, 31 мар",
    deadlineDate: new Date(Date.now() + 6 * 86400000),
    assignee: "Ольга В.",
    team: "Продажи",
    tags: ["Отчеты"],
    comments: 0,
    attachments: 0,
  },
  {
    id: 7,
    title: "Обновить план запуска",
    description: "Актуализировать план запуска нового продукта с учетом обратной связи от маркетинга.",
    status: "in_progress",
    priority: "medium",
    deadline: "Ср, 26 мар",
    deadlineDate: new Date(Date.now() + 2 * 86400000),
    assignee: "Игорь М.",
    team: "Маркетинг",
    tags: ["Продукт", "Запуск"],
    comments: 4,
    attachments: 2,
  },
  {
    id: 8,
    title: "Проверить итоговые задачи после встречи",
    description: "Проверить выполнение договоренностей с предыдущей встречи команды внедрения.",
    status: "completed",
    priority: "low",
    deadline: "Вчера",
    deadlineDate: new Date(Date.now() - 86400000),
    assignee: "Сергей Н.",
    team: "Внедрение",
    tags: ["Команда"],
    source: "meeting",
    comments: 2,
    attachments: 0,
    linkedMeeting: "Статус-митинг внедрения",
  },
  {
    id: 9,
    title: "Подготовить презентацию для партнёров",
    description: "Создать презентацию продукта для демонстрации потенциальным партнёрам.",
    status: "in_progress",
    priority: "high",
    deadline: "Чт, 27 мар",
    deadlineDate: new Date(Date.now() + 1 * 86400000),
    assignee: "Анна Р.",
    team: "Маркетинг",
    tags: ["Презентация", "Партнёры"],
    comments: 6,
    attachments: 4,
  },
  {
    id: 10,
    title: "Настроить интеграцию с CRM",
    description: "Завершить настройку интеграции с Bitrix24 для автоматической синхронизации данных.",
    status: "waiting",
    priority: "medium",
    deadline: "Пт, 28 мар",
    deadlineDate: new Date(Date.now() + 3 * 86400000),
    assignee: "Павел Т.",
    team: "Операции",
    tags: ["Интеграция", "CRM"],
    comments: 3,
    attachments: 1,
  },
]

// Status config
const STATUS_CONFIG: Record<string, { label: string; color: string; icon: typeof Circle }> = {
  new: { label: "Новая", color: "bg-slate-500/20 text-slate-400 border-slate-500/30", icon: Circle },
  in_progress: { label: "В работе", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: Loader2 },
  waiting: { label: "Ожидает", color: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: Clock },
  approval: { label: "На согласовании", color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: Send },
  completed: { label: "Выполнена", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", icon: CheckCircle2 },
  overdue: { label: "Просрочена", color: "bg-red-500/20 text-red-400 border-red-500/30", icon: AlertCircle },
}

// Priority config
const PRIORITY_CONFIG: Record<string, { label: string; color: string }> = {
  high: { label: "Высокий", color: "bg-red-500/15 text-red-400 border-red-500/30" },
  medium: { label: "Средний", color: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  low: { label: "Низкий", color: "bg-slate-500/15 text-slate-400 border-slate-500/30" },
}

// Team colors
const TEAM_COLORS: Record<string, string> = {
  "Продажи": "bg-blue-500/15 text-blue-400",
  "Операции": "bg-teal-500/15 text-teal-400",
  "Внедрение": "bg-purple-500/15 text-purple-400",
  "Маркетинг": "bg-pink-500/15 text-pink-400",
  "Финансы": "bg-emerald-500/15 text-emerald-400",
}

type TabType = "all" | "attention" | "overdue" | "unassigned"

export function CompanyTasksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [teamFilter, setTeamFilter] = useState<string>("all")
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("urgent")
  const [activeTab, setActiveTab] = useState<TabType>("all")
  const [selectedTask, setSelectedTask] = useState<CompanyTask | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // Create task form state
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "new",
    priority: "medium",
    assignee: "",
    team: "",
    deadline: "",
    tags: "",
    linkedDocument: "",
    linkedMeeting: "",
    syncToBitrix: false,
  })

  // Get unique assignees and teams
  const assignees = useMemo(() => [...new Set(companyTasks.map(t => t.assignee))], [])
  const teams = useMemo(() => [...new Set(companyTasks.map(t => t.team))], [])

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let result = [...companyTasks]

    // Tab filter
    if (activeTab === "attention") {
      result = result.filter(t => t.priority === "high" || t.status === "overdue" || t.status === "approval")
    } else if (activeTab === "overdue") {
      result = result.filter(t => t.status === "overdue")
    } else if (activeTab === "unassigned") {
      result = result.filter(t => !t.assignee || t.assignee === "")
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(t => 
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.assignee.toLowerCase().includes(query) ||
        t.team.toLowerCase().includes(query)
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter(t => t.status === statusFilter)
    }

    // Priority filter
    if (priorityFilter !== "all") {
      result = result.filter(t => t.priority === priorityFilter)
    }

    // Team filter
    if (teamFilter !== "all") {
      result = result.filter(t => t.team === teamFilter)
    }

    // Assignee filter
    if (assigneeFilter !== "all") {
      result = result.filter(t => t.assignee === assigneeFilter)
    }

    // Sort
    switch (sortBy) {
      case "urgent":
        result.sort((a, b) => {
          const priorityOrder = { high: 0, medium: 1, low: 2 }
          const statusOrder = { overdue: 0, approval: 1, in_progress: 2, waiting: 3, new: 4, completed: 5 }
          if (statusOrder[a.status] !== statusOrder[b.status]) {
            return statusOrder[a.status] - statusOrder[b.status]
          }
          return priorityOrder[a.priority] - priorityOrder[b.priority]
        })
        break
      case "deadline":
        result.sort((a, b) => a.deadlineDate.getTime() - b.deadlineDate.getTime())
        break
      case "newest":
        result.sort((a, b) => b.id - a.id)
        break
      case "assignee":
        result.sort((a, b) => a.assignee.localeCompare(b.assignee))
        break
      case "priority":
        result.sort((a, b) => {
          const order = { high: 0, medium: 1, low: 2 }
          return order[a.priority] - order[b.priority]
        })
        break
    }

    return result
  }, [searchQuery, statusFilter, priorityFilter, teamFilter, assigneeFilter, sortBy, activeTab])

  // Stats
  const stats = useMemo(() => ({
    total: companyTasks.length,
    attention: companyTasks.filter(t => t.priority === "high" || t.status === "overdue" || t.status === "approval").length,
    overdue: companyTasks.filter(t => t.status === "overdue").length,
    unassigned: companyTasks.filter(t => !t.assignee || t.assignee === "").length,
  }), [])

  const handleCreateTask = () => {
    // In real app, would create task
    setShowCreateModal(false)
    setNewTask({
      title: "",
      description: "",
      status: "new",
      priority: "medium",
      assignee: "",
      team: "",
      deadline: "",
      tags: "",
      linkedDocument: "",
      linkedMeeting: "",
      syncToBitrix: false,
    })
  }

  const getStatusBadge = (status: string) => {
    const config = STATUS_CONFIG[status]
    if (!config) return null
    const Icon = config.icon
    return (
      <Badge variant="outline" className={cn("text-[10px] font-medium border gap-1", config.color)}>
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    )
  }

  const getPriorityBadge = (priority: string) => {
    const config = PRIORITY_CONFIG[priority]
    if (!config) return null
    return (
      <Badge variant="outline" className={cn("text-[10px] font-medium border", config.color)}>
        {config.label}
      </Badge>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Page Header */}
      <div className="px-6 py-5 border-b border-border/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-2">
              <Link href="/tasks" className="hover:text-foreground transition-colors">Задачи</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground/80">Задачи компании</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground mb-1">Задачи компании</h1>
            <p className="text-sm text-muted-foreground/70">
              Общий список задач по командам, сотрудникам и рабочим процессам компании
            </p>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-2">
                  <Filter className="h-4 w-4" />
                  Быстрые фильтры
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => { setStatusFilter("overdue"); setActiveTab("all") }}>
                  <AlertCircle className="h-4 w-4 mr-2 text-red-400" />
                  Просроченные
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => { setPriorityFilter("high"); setActiveTab("all") }}>
                  <AlertTriangle className="h-4 w-4 mr-2 text-amber-400" />
                  Высокий приоритет
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => { setStatusFilter("approval"); setActiveTab("all") }}>
                  <Send className="h-4 w-4 mr-2 text-purple-400" />
                  На согласовании
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => { 
                  setStatusFilter("all"); 
                  setPriorityFilter("all"); 
                  setTeamFilter("all");
                  setAssigneeFilter("all");
                  setActiveTab("all");
                }}>
                  Сбросить фильтры
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Download className="h-4 w-4" />
              Экспорт
            </Button>
            <Button size="sm" className="h-9 gap-2" onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4" />
              Создать задачу
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-3 border-b border-border/30 bg-secondary/20">
        <div className="flex items-center gap-1">
          {[
            { key: "all" as TabType, label: "Все задачи", count: stats.total },
            { key: "attention" as TabType, label: "Требуют внимания", count: stats.attention },
            { key: "overdue" as TabType, label: "Просроченные", count: stats.overdue },
            { key: "unassigned" as TabType, label: "Без исполнителя", count: stats.unassigned },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                activeTab === tab.key
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              )}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={cn(
                  "ml-1.5 text-xs",
                  activeTab === tab.key ? "text-primary/70" : "text-muted-foreground/60"
                )}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-border/30">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
            <Input
              placeholder="Поиск задач..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-secondary/40 border-border/50"
            />
          </div>

          {/* Filters */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] h-9 bg-secondary/40 border-border/50">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="new">Новая</SelectItem>
              <SelectItem value="in_progress">В работе</SelectItem>
              <SelectItem value="waiting">Ожидает</SelectItem>
              <SelectItem value="approval">На согласовании</SelectItem>
              <SelectItem value="completed">Выполнена</SelectItem>
              <SelectItem value="overdue">Просрочена</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[130px] h-9 bg-secondary/40 border-border/50">
              <SelectValue placeholder="Приоритет" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="high">Высокий</SelectItem>
              <SelectItem value="medium">Средний</SelectItem>
              <SelectItem value="low">Низкий</SelectItem>
            </SelectContent>
          </Select>

          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger className="w-[130px] h-9 bg-secondary/40 border-border/50">
              <SelectValue placeholder="Команда" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все команды</SelectItem>
              {teams.map(team => (
                <SelectItem key={team} value={team}>{team}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="w-[140px] h-9 bg-secondary/40 border-border/50">
              <SelectValue placeholder="Исполнитель" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              {assignees.map(assignee => (
                <SelectItem key={assignee} value={assignee}>{assignee}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex-1" />

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[170px] h-9 bg-secondary/40 border-border/50">
              <ArrowUpDown className="h-3.5 w-3.5 mr-2 text-muted-foreground/60" />
              <SelectValue placeholder="Сортировка" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="urgent">Сначала срочные</SelectItem>
              <SelectItem value="deadline">Ближайший дедлайн</SelectItem>
              <SelectItem value="newest">Новые сверху</SelectItem>
              <SelectItem value="assignee">По исполнителю</SelectItem>
              <SelectItem value="priority">По приоритету</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0">
        {/* Task List */}
        <div className="flex-1 overflow-auto">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              {searchQuery || statusFilter !== "all" || priorityFilter !== "all" || teamFilter !== "all" || assigneeFilter !== "all" ? (
                <>
                  <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">По вашему запросу задачи не найдены</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">Попробуйте изменить фильтры или поисковый запрос</p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setSearchQuery("")
                      setStatusFilter("all")
                      setPriorityFilter("all")
                      setTeamFilter("all")
                      setAssigneeFilter("all")
                    }}
                  >
                    Сбросить фильтры
                  </Button>
                </>
              ) : (
                <>
                  <ListTodo className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-sm font-medium text-foreground/80 mb-1">Задач компании пока нет</p>
                  <p className="text-xs text-muted-foreground/60 mb-4">
                    Создайте первую задачу или используйте AI для постановки задач из встреч и документов
                  </p>
                  <Button size="sm" onClick={() => setShowCreateModal(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Создать задачу
                  </Button>
                </>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border/30">
              {/* Table Header */}
              <div className="grid grid-cols-[1fr_120px_100px_120px_100px_100px_150px_50px] gap-4 px-6 py-2.5 bg-secondary/30 text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider sticky top-0 z-10">
                <div>Задача</div>
                <div>Статус</div>
                <div>Приоритет</div>
                <div>Исполнитель</div>
                <div>Команда</div>
                <div>Срок</div>
                <div>Теги</div>
                <div></div>
              </div>

              {/* Task Rows */}
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={cn(
                    "grid grid-cols-[1fr_120px_100px_120px_100px_100px_150px_50px] gap-4 px-6 py-3.5 cursor-pointer transition-colors",
                    "hover:bg-secondary/40",
                    selectedTask?.id === task.id && "bg-secondary/60",
                    task.status === "overdue" && "bg-red-500/[0.03]"
                  )}
                >
                  {/* Task Title */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-[13px] font-medium text-foreground/90 truncate">
                          {task.title}
                        </p>
                        {task.source === "meeting" && (
                          <Video className="h-3.5 w-3.5 text-blue-400 flex-shrink-0" />
                        )}
                        {task.source === "ai" && (
                          <Sparkles className="h-3.5 w-3.5 text-purple-400 flex-shrink-0" />
                        )}
                        {task.source === "document" && (
                          <FileText className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                        )}
                      </div>
                      {(task.comments > 0 || task.attachments > 0) && (
                        <div className="flex items-center gap-3 text-[10px] text-muted-foreground/50">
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
                      )}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center">
                    {getStatusBadge(task.status)}
                  </div>

                  {/* Priority */}
                  <div className="flex items-center">
                    {getPriorityBadge(task.priority)}
                  </div>

                  {/* Assignee */}
                  <div className="flex items-center">
                    <span className="text-xs text-foreground/70 truncate">{task.assignee}</span>
                  </div>

                  {/* Team */}
                  <div className="flex items-center">
                    <Badge variant="secondary" className={cn("text-[10px] font-medium", TEAM_COLORS[task.team] || "bg-slate-500/15 text-slate-400")}>
                      {task.team}
                    </Badge>
                  </div>

                  {/* Deadline */}
                  <div className="flex items-center">
                    <span className={cn(
                      "text-xs",
                      task.status === "overdue" ? "text-red-400" : "text-muted-foreground/70"
                    )}>
                      {task.deadline}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex items-center gap-1 overflow-hidden">
                    {task.tags.slice(0, 2).map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-[10px] bg-secondary/60 border-border/40 text-muted-foreground/70">
                        {tag}
                      </Badge>
                    ))}
                    {task.tags.length > 2 && (
                      <span className="text-[10px] text-muted-foreground/50">+{task.tags.length - 2}</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end">
                    <ChevronRight className="h-4 w-4 text-muted-foreground/40" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selectedTask && (
          <div className="w-[380px] border-l border-border/50 bg-card/50 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-border/40 flex items-start justify-between">
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{selectedTask.title}</h3>
                <div className="flex items-center gap-2">
                  {getStatusBadge(selectedTask.status)}
                  {getPriorityBadge(selectedTask.priority)}
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2" onClick={() => setSelectedTask(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-auto">
              {/* Basic Info */}
              <div className="p-4 border-b border-border/30">
                <h4 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-3">
                  Основная информация
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground/60">Исполнитель</span>
                    <span className="text-xs text-foreground/80">{selectedTask.assignee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground/60">Команда</span>
                    <Badge variant="secondary" className={cn("text-[10px]", TEAM_COLORS[selectedTask.team])}>
                      {selectedTask.team}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground/60">Срок</span>
                    <span className={cn("text-xs", selectedTask.status === "overdue" ? "text-red-400" : "text-foreground/80")}>
                      {selectedTask.deadline}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs text-muted-foreground/60">Теги</span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {selectedTask.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] bg-secondary/60">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground/70 mt-4 leading-relaxed">
                  {selectedTask.description}
                </p>
              </div>

              {/* Linked Materials */}
              {(selectedTask.linkedMeeting || selectedTask.linkedDocument) && (
                <div className="p-4 border-b border-border/30">
                  <h4 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-3">
                    Связанные материалы
                  </h4>
                  <div className="space-y-2">
                    {selectedTask.linkedMeeting && (
                      <Link
                        href="/meetings"
                        className="flex items-center gap-2 p-2 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors"
                      >
                        <Video className="h-4 w-4 text-blue-400" />
                        <span className="text-xs text-foreground/80 flex-1">{selectedTask.linkedMeeting}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/50" />
                      </Link>
                    )}
                    {selectedTask.linkedDocument && (
                      <Link
                        href="/documents"
                        className="flex items-center gap-2 p-2 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors"
                      >
                        <FileText className="h-4 w-4 text-emerald-400" />
                        <span className="text-xs text-foreground/80 flex-1">{selectedTask.linkedDocument}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/50" />
                      </Link>
                    )}
                  </div>
                </div>
              )}

              {/* AI Help */}
              <div className="p-4 border-b border-border/30">
                <h4 className="text-xs font-medium text-purple-400/80 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI-помощь по задаче
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Сформировать summary", icon: FileText },
                    { label: "Разбить на подзадачи", icon: ListTodo },
                    { label: "Найти риски", icon: AlertTriangle },
                    { label: "Подготовить черновик", icon: FileText },
                  ].map((action, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      className="h-auto py-2 px-2.5 text-[11px] justify-start gap-1.5 bg-purple-500/5 border-purple-500/20 text-purple-300 hover:bg-purple-500/10"
                    >
                      <action.icon className="h-3.5 w-3.5" />
                      {action.label}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-2 h-8 text-[11px] gap-1.5 bg-secondary/40 border-border/50"
                >
                  <Send className="h-3.5 w-3.5" />
                  Перенести в Bitrix
                </Button>
              </div>

              {/* AI Recommendation */}
              {selectedTask.priority === "high" && selectedTask.status !== "completed" && (
                <div className="p-4">
                  <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                      <span className="text-xs font-medium text-purple-300">Рекомендация AI</span>
                    </div>
                    <p className="text-[11px] text-purple-200/70 leading-relaxed mb-3">
                      Задача с высоким приоритетом и сроком сегодня пока не имеет подтвержденного результата. Рекомендуется проверить исполнителя и при необходимости переназначить срок.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-[11px] bg-purple-500/10 border-purple-500/30 text-purple-300 hover:bg-purple-500/20"
                    >
                      Открыть детали
                    </Button>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="p-4">
                <h4 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-3">
                  Быстрые действия
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    Изменить статус
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    Переназначить
                  </Button>
                  <Link href={`/tasks/${selectedTask.id}`}>
                    <Button variant="default" size="sm" className="h-8 text-xs gap-1.5">
                      Открыть карточку
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Task Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Создать задачу</DialogTitle>
            <DialogDescription>
              Добавьте новую задачу в общий список компании
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Название задачи</Label>
              <Input
                id="title"
                placeholder="Введите название задачи"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Описание</Label>
              <Textarea
                id="description"
                placeholder="Опишите задачу подробнее..."
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Статус</Label>
                <Select value={newTask.status} onValueChange={(v) => setNewTask({ ...newTask, status: v })}>
                  <SelectTrigger>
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
                <Label>Приоритет</Label>
                <Select value={newTask.priority} onValueChange={(v) => setNewTask({ ...newTask, priority: v })}>
                  <SelectTrigger>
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
                <Label>Исполнитель</Label>
                <Select value={newTask.assignee} onValueChange={(v) => setNewTask({ ...newTask, assignee: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    {assignees.map(a => (
                      <SelectItem key={a} value={a}>{a}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Команда</Label>
                <Select value={newTask.team} onValueChange={(v) => setNewTask({ ...newTask, team: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deadline">Срок</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Теги</Label>
                <Input
                  id="tags"
                  placeholder="Через запятую"
                  value={newTask.tags}
                  onChange={(e) => setNewTask({ ...newTask, tags: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Связать с документом</Label>
                <Select value={newTask.linkedDocument} onValueChange={(v) => setNewTask({ ...newTask, linkedDocument: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Нет</SelectItem>
                    <SelectItem value="doc1">Договор_v3.docx</SelectItem>
                    <SelectItem value="doc2">Акт_внедрения.pdf</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Связать со встречей</Label>
                <Select value={newTask.linkedMeeting} onValueChange={(v) => setNewTask({ ...newTask, linkedMeeting: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Нет</SelectItem>
                    <SelectItem value="meet1">Встреча с ООО «Альфа»</SelectItem>
                    <SelectItem value="meet2">Статус-митинг внедрения</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border/30">
              <div className="flex items-center gap-2">
                <Switch
                  id="bitrix"
                  checked={newTask.syncToBitrix}
                  onCheckedChange={(v) => setNewTask({ ...newTask, syncToBitrix: v })}
                />
                <Label htmlFor="bitrix" className="text-sm font-normal">Создать в Bitrix</Label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Отмена
            </Button>
            <Button onClick={handleCreateTask} disabled={!newTask.title}>
              Создать
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
