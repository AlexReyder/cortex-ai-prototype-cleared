"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Bell,
  CheckSquare,
  Calendar,
  FileText,
  MessageSquare,
  Sparkles,
  AlertTriangle,
  Clock,
  ChevronDown,
  Check,
  MoreHorizontal,
  ArrowRight,
  Settings,
  CheckCheck,
  X,
  Eye,
  EyeOff,
  ExternalLink,
  Zap,
  Users,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Types
type NotificationType = "task" | "meeting" | "document" | "message" | "ai" | "approval" | "system"
type NotificationStatus = "unread" | "read" | "action_required"
type NotificationPriority = "normal" | "important" | "critical"

interface Notification {
  id: string
  type: NotificationType
  status: NotificationStatus
  priority: NotificationPriority
  title: string
  text: string
  timestamp: string
  source?: string
  sourceLink?: string
  actions?: { label: string; href?: string; primary?: boolean }[]
}

// Mock data
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "task",
    status: "unread",
    priority: "critical",
    title: "Просрочена задача",
    text: "\"Подготовить КП для клиента\" не завершена в срок. Дедлайн был сегодня в 18:00.",
    timestamp: "15 мин назад",
    source: "Задачи",
    sourceLink: "/tasks",
    actions: [
      { label: "Открыть задачу", href: "/tasks/1", primary: true },
      { label: "Перенести срок" },
    ],
  },
  {
    id: "2",
    type: "meeting",
    status: "action_required",
    priority: "important",
    title: "Встреча требует результата",
    text: "После встречи \"Встреча с клиентом — статус внедрения\" еще не подтверждены итоговые задачи.",
    timestamp: "1 час назад",
    source: "Встречи",
    sourceLink: "/meetings",
    actions: [
      { label: "Открыть результат", href: "/meetings/result/1", primary: true },
      { label: "Создать задачи" },
    ],
  },
  {
    id: "3",
    type: "document",
    status: "action_required",
    priority: "important",
    title: "Документ ожидает согласования",
    text: "\"Договор на внедрение — Клиент Бета\" находится на согласовании более 2 дней.",
    timestamp: "2 часа назад",
    source: "Документы",
    sourceLink: "/documents",
    actions: [
      { label: "Открыть документ", href: "/documents/1", primary: true },
      { label: "Напомнить" },
    ],
  },
  {
    id: "4",
    type: "ai",
    status: "unread",
    priority: "important",
    title: "Рекомендация AI",
    text: "В команде есть 3 срочные задачи с риском срыва срока. Рекомендуется перераспределить нагрузку.",
    timestamp: "3 часа назад",
    source: "AI-ассистент",
    sourceLink: "/ai",
    actions: [
      { label: "Посмотреть задачи", href: "/tasks?filter=risk", primary: true },
      { label: "Открыть рекомендации", href: "/ai" },
    ],
  },
  {
    id: "5",
    type: "message",
    status: "unread",
    priority: "normal",
    title: "AI выделил договоренности в переписке",
    text: "В чате \"Команда продаж\" найдены 2 потенциальные задачи по обсуждению коммерческого предложения.",
    timestamp: "4 часа назад",
    source: "Сообщения",
    sourceLink: "/messages",
    actions: [
      { label: "Открыть чат", href: "/messages/chat/1", primary: true },
      { label: "Создать задачи" },
    ],
  },
  {
    id: "6",
    type: "task",
    status: "unread",
    priority: "normal",
    title: "Дедлайн не подтвержден",
    text: "Пользователь Мария П. не подтвердила дедлайн по задаче \"Обновить презентацию продукта\".",
    timestamp: "5 часов назад",
    source: "Задачи",
    sourceLink: "/tasks",
    actions: [
      { label: "Открыть задачу", href: "/tasks/2", primary: true },
      { label: "Напомнить" },
    ],
  },
  {
    id: "7",
    type: "approval",
    status: "action_required",
    priority: "important",
    title: "Требуется ваше согласование",
    text: "Документ \"Бюджет Q2\" ожидает вашего согласования. Отправитель: Алексей И.",
    timestamp: "Вчера, 18:30",
    source: "Документы",
    sourceLink: "/documents",
    actions: [
      { label: "Согласовать", primary: true },
      { label: "Отклонить" },
      { label: "Открыть документ", href: "/documents/2" },
    ],
  },
  {
    id: "8",
    type: "meeting",
    status: "read",
    priority: "normal",
    title: "Напоминание о встрече",
    text: "Через 30 минут начнется встреча \"Еженедельный sync команды\".",
    timestamp: "Вчера, 14:00",
    source: "Встречи",
    sourceLink: "/meetings",
    actions: [
      { label: "Присоединиться", primary: true },
      { label: "Открыть встречу", href: "/meetings/3" },
    ],
  },
  {
    id: "9",
    type: "ai",
    status: "read",
    priority: "normal",
    title: "Сводка по встрече готова",
    text: "AI подготовил summary встречи \"Обсуждение roadmap\". Выделено 4 ключевых решения.",
    timestamp: "Вчера, 11:15",
    source: "AI-ассистент",
    sourceLink: "/ai",
    actions: [
      { label: "Посмотреть summary", href: "/meetings/result/2", primary: true },
    ],
  },
  {
    id: "10",
    type: "system",
    status: "read",
    priority: "normal",
    title: "Обновление системы",
    text: "Cortex AI обновлен до версии 2.4. Добавлены новые функции анализа встреч.",
    timestamp: "2 дня назад",
    source: "Система",
    actions: [
      { label: "Что нового", primary: true },
    ],
  },
]

// Helper functions
const getTypeIcon = (type: NotificationType) => {
  switch (type) {
    case "task":
      return CheckSquare
    case "meeting":
      return Calendar
    case "document":
      return FileText
    case "message":
      return MessageSquare
    case "ai":
      return Sparkles
    case "approval":
      return CheckCheck
    case "system":
      return Bell
    default:
      return Bell
  }
}

const getTypeColor = (type: NotificationType) => {
  switch (type) {
    case "task":
      return "text-blue-400 bg-blue-500/10"
    case "meeting":
      return "text-teal-400 bg-teal-500/10"
    case "document":
      return "text-amber-400 bg-amber-500/10"
    case "message":
      return "text-purple-400 bg-purple-500/10"
    case "ai":
      return "text-indigo-400 bg-indigo-500/10"
    case "approval":
      return "text-green-400 bg-green-500/10"
    case "system":
      return "text-slate-400 bg-slate-500/10"
    default:
      return "text-slate-400 bg-slate-500/10"
  }
}

const getPriorityBadge = (priority: NotificationPriority) => {
  switch (priority) {
    case "critical":
      return (
        <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 border-destructive/50 text-destructive bg-destructive/10">
          Критичное
        </Badge>
      )
    case "important":
      return (
        <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 border-amber-500/50 text-amber-400 bg-amber-500/10">
          Важное
        </Badge>
      )
    default:
      return null
  }
}

const getStatusIndicator = (status: NotificationStatus) => {
  switch (status) {
    case "unread":
      return <div className="h-2 w-2 rounded-full bg-primary" />
    case "action_required":
      return <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
    default:
      return null
  }
}

const TYPE_LABELS: Record<string, string> = {
  all: "Все",
  task: "Задачи",
  meeting: "Встречи",
  document: "Документы",
  message: "Сообщения",
  ai: "AI",
  approval: "Согласование",
}

const STATUS_LABELS: Record<string, string> = {
  all: "Все",
  unread: "Непрочитанные",
  read: "Прочитанные",
  action_required: "Требуют действия",
}

const PRIORITY_LABELS: Record<string, string> = {
  all: "Все",
  critical: "Критичные",
  important: "Важные",
  normal: "Обычные",
}

const SORT_LABELS: Record<string, string> = {
  newest: "Сначала новые",
  important: "Сначала важные",
  type: "По типу",
}

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  // Filter notifications
  const filteredNotifications = notifications.filter((n) => {
    const matchesSearch =
      searchQuery === "" ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.text.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || n.type === typeFilter
    const matchesStatus = statusFilter === "all" || n.status === statusFilter
    const matchesPriority = priorityFilter === "all" || n.priority === priorityFilter
    return matchesSearch && matchesType && matchesStatus && matchesPriority
  })

  // Sort notifications
  const sortedNotifications = [...filteredNotifications].sort((a, b) => {
    if (sortBy === "important") {
      const priorityOrder = { critical: 0, important: 1, normal: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    if (sortBy === "type") {
      return a.type.localeCompare(b.type)
    }
    return 0 // newest - keep original order
  })

  // Group by date
  const todayNotifications = sortedNotifications.filter((n) => 
    !n.timestamp.includes("Вчера") && !n.timestamp.includes("дня") && !n.timestamp.includes("дней")
  )
  const yesterdayNotifications = sortedNotifications.filter((n) => 
    n.timestamp.includes("Вчера")
  )
  const olderNotifications = sortedNotifications.filter((n) => 
    n.timestamp.includes("дня") || n.timestamp.includes("дней")
  )

  // Stats
  const unreadCount = notifications.filter((n) => n.status === "unread").length
  const actionRequiredCount = notifications.filter((n) => n.status === "action_required").length
  const importantCount = notifications.filter((n) => n.priority === "important").length
  const criticalCount = notifications.filter((n) => n.priority === "critical").length

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, status: "read" as NotificationStatus })))
  }

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => 
      n.id === id ? { ...n, status: "read" as NotificationStatus } : n
    ))
  }

  const hideNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const renderNotificationCard = (notification: Notification) => {
    const Icon = getTypeIcon(notification.type)
    const isUnread = notification.status === "unread" || notification.status === "action_required"

    return (
      <div
        key={notification.id}
        className={cn(
          "p-4 border-b border-border/40 hover:bg-secondary/30 transition-colors",
          isUnread && "bg-primary/[0.02]"
        )}
      >
        <div className="flex gap-4">
          {/* Icon */}
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg shrink-0", getTypeColor(notification.type))}>
            <Icon className="h-5 w-5" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                {getStatusIndicator(notification.status)}
                <h4 className={cn(
                  "text-[13px] font-medium truncate",
                  isUnread ? "text-foreground" : "text-foreground/70"
                )}>
                  {notification.title}
                </h4>
                {getPriorityBadge(notification.priority)}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-muted-foreground/60">{notification.timestamp}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {isUnread && (
                      <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                        <Eye className="h-4 w-4 mr-2" />
                        <span>Отметить как прочитанное</span>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => hideNotification(notification.id)}>
                      <EyeOff className="h-4 w-4 mr-2" />
                      <span>Скрыть</span>
                    </DropdownMenuItem>
                    {notification.sourceLink && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={notification.sourceLink}>
                            <ExternalLink className="h-4 w-4 mr-2" />
                            <span>Открыть источник</span>
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <p className="text-[12px] text-muted-foreground/80 leading-relaxed mb-3">
              {notification.text}
            </p>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {notification.actions?.map((action, i) => (
                  action.href ? (
                    <Button
                      key={i}
                      variant={action.primary ? "default" : "outline"}
                      size="sm"
                      className="h-7 text-[11px] px-3"
                      asChild
                    >
                      <Link href={action.href}>{action.label}</Link>
                    </Button>
                  ) : (
                    <Button
                      key={i}
                      variant={action.primary ? "default" : "outline"}
                      size="sm"
                      className="h-7 text-[11px] px-3"
                    >
                      {action.label}
                    </Button>
                  )
                ))}
              </div>
              {notification.source && (
                <span className="text-[10px] text-muted-foreground/50">{notification.source}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderNotificationGroup = (title: string, items: Notification[]) => {
    if (items.length === 0) return null
    return (
      <div>
        <div className="px-4 py-2 bg-secondary/30 border-b border-border/40">
          <h3 className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider">
            {title}
          </h3>
        </div>
        {items.map(renderNotificationCard)}
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground/60 mb-2">
            <Link href="/" className="hover:text-foreground transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-foreground/80">Уведомления</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground mb-1">Уведомления</h1>
          <p className="text-[13px] text-muted-foreground/70">
            Важные сигналы по задачам, встречам, документам и рекомендациям AI
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs"
            onClick={markAllAsRead}
          >
            <CheckCheck className="h-4 w-4 mr-2" />
            Отметить все как прочитанные
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
            <Link href="/settings/notifications">
              <Settings className="h-4 w-4 mr-2" />
              Настроить уведомления
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 min-h-0">
        {/* Notifications Feed */}
        <div className="flex flex-col min-h-0 rounded-xl bg-card border border-border/60 overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 border-b border-border/50 bg-secondary/20">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
              <Input
                placeholder="Поиск уведомлений..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 text-[13px] bg-background/50"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="h-8 w-[120px] text-[12px]">
                  <SelectValue placeholder="Тип" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TYPE_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value} className="text-[12px]">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-8 w-[140px] text-[12px]">
                  <SelectValue placeholder="Статус" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value} className="text-[12px]">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="h-8 w-[120px] text-[12px]">
                  <SelectValue placeholder="Приоритет" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value} className="text-[12px]">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-8 w-[150px] text-[12px]">
                  <SelectValue placeholder="Сортировка" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SORT_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value} className="text-[12px]">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {sortedNotifications.length === 0 ? (
              searchQuery || typeFilter !== "all" || statusFilter !== "all" || priorityFilter !== "all" ? (
                /* No Search Results */
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/60 mb-4">
                    <Search className="h-7 w-7 text-muted-foreground/50" />
                  </div>
                  <p className="text-sm font-medium text-foreground/80 mb-1">
                    По вашему запросу уведомления не найдены
                  </p>
                  <p className="text-[12px] text-muted-foreground/60 mb-4">
                    Попробуйте изменить запрос или фильтры
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery("")
                      setTypeFilter("all")
                      setStatusFilter("all")
                      setPriorityFilter("all")
                    }}
                  >
                    Сбросить фильтры
                  </Button>
                </div>
              ) : (
                /* Empty State */
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/60 mb-4">
                    <Bell className="h-7 w-7 text-muted-foreground/50" />
                  </div>
                  <p className="text-sm font-medium text-foreground/80 mb-1">
                    Уведомлений пока нет
                  </p>
                  <p className="text-[12px] text-muted-foreground/60 mb-4 max-w-sm">
                    Когда появятся новые задачи, сигналы, согласования или рекомендации AI, они будут показаны здесь
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/">Вернуться на главную</Link>
                  </Button>
                </div>
              )
            ) : (
              <>
                {renderNotificationGroup("Сегодня", todayNotifications)}
                {renderNotificationGroup("Вчера", yesterdayNotifications)}
                {renderNotificationGroup("Ранее", olderNotifications)}
              </>
            )}
          </div>
        </div>

        {/* Right Context Panel */}
        <div className="flex flex-col gap-4">
          {/* Summary Card */}
          <div className="rounded-xl bg-card border border-border/60 p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">Сводка уведомлений</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-secondary/40 p-3">
                <p className="text-[11px] text-muted-foreground/70 mb-1">Непрочитанные</p>
                <p className="text-lg font-semibold text-foreground">{unreadCount}</p>
              </div>
              <div className="rounded-lg bg-secondary/40 p-3">
                <p className="text-[11px] text-muted-foreground/70 mb-1">Требуют действия</p>
                <p className="text-lg font-semibold text-amber-400">{actionRequiredCount}</p>
              </div>
              <div className="rounded-lg bg-secondary/40 p-3">
                <p className="text-[11px] text-muted-foreground/70 mb-1">Важные</p>
                <p className="text-lg font-semibold text-foreground">{importantCount}</p>
              </div>
              <div className="rounded-lg bg-secondary/40 p-3">
                <p className="text-[11px] text-muted-foreground/70 mb-1">Критичные</p>
                <p className="text-lg font-semibold text-destructive">{criticalCount}</p>
              </div>
            </div>
          </div>

          {/* Attention Block */}
          <div className="rounded-xl bg-card border border-border/60 p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-3">Что требует внимания</h3>
            <div className="space-y-2">
              <Link
                href="/tasks?filter=overdue"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-foreground/90">Просрочки по задачам</p>
                  <p className="text-[11px] text-muted-foreground/60">2 задачи</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
              </Link>
              <Link
                href="/meetings?filter=no_result"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                  <Calendar className="h-4 w-4 text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-foreground/90">Встречи без итогов</p>
                  <p className="text-[11px] text-muted-foreground/60">1 встреча</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
              </Link>
              <Link
                href="/documents?filter=pending"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                  <FileText className="h-4 w-4 text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-foreground/90">Документы на согласовании</p>
                  <p className="text-[11px] text-muted-foreground/60">2 документа</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
              </Link>
              <Link
                href="/ai"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-foreground/90">AI-рекомендации</p>
                  <p className="text-[11px] text-muted-foreground/60">3 рекомендации</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
              </Link>
            </div>
          </div>

          {/* Settings Link */}
          <Link
            href="/settings/notifications"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors text-[12px] text-muted-foreground hover:text-foreground"
          >
            <Settings className="h-4 w-4" />
            <span>Открыть настройки уведомлений</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
