"use client"

import Link from "next/link"
import { 
  CheckSquare, 
  Calendar, 
  Bell, 
  FileText, 
  Plus, 
  Upload, 
  Bot, 
  AlertCircle,
  Clock,
  ArrowRight,
  ChevronRight,
  Users
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// KPI Cards
const kpiData = [
  { 
    label: "Мои задачи", 
    value: "12", 
    subtext: "3 требуют внимания", 
    icon: CheckSquare, 
    href: "/tasks",
    accent: "text-primary"
  },
  { 
    label: "Встречи сегодня", 
    value: "4", 
    subtext: "1 через 20 мин", 
    icon: Calendar, 
    href: "/meetings",
    accent: "text-success"
  },
  { 
    label: "Уведомления", 
    value: "7", 
    subtext: "2 важных", 
    icon: Bell, 
    href: "/messages",
    accent: "text-warning"
  },
  { 
    label: "Документы", 
    value: "5", 
    subtext: "1 на согласовании", 
    icon: FileText, 
    href: "/documents",
    accent: "text-muted-foreground"
  },
]

// Tasks
const tasks = [
  { id: 1, title: "Подготовить КП для клиента", priority: "high", deadline: "Сегодня" },
  { id: 2, title: "Согласовать договор", priority: "high", deadline: "Сегодня" },
  { id: 3, title: "Проверить задачи после встречи", priority: "medium", deadline: "Завтра" },
  { id: 4, title: "План рекламной кампании", priority: "low", deadline: "Пт, 28 мар" },
]

// Meetings
const meetings = [
  { id: 1, title: "Операционный sync", time: "10:00", participants: 5 },
  { id: 2, title: "Встреча с клиентом", time: "14:00", participants: 3 },
  { id: 3, title: "Обсуждение приоритетов", time: "16:30", participants: 4 },
]

// Quick Actions
const quickActions = [
  { label: "Создать задачу", icon: Plus, href: "#/create-task" },
  { label: "Создать встречу", icon: Calendar, href: "#/create-meeting" },
  { label: "Загрузить запись", icon: Upload, href: "#/upload-recording" },
  { label: "Отправить бота", icon: Bot, href: "#/send-bot" },
]

// Alerts
const alerts = [
  { id: 1, text: "2 задачи просрочены", type: "warning" },
  { id: 2, text: "Встреча без итогового summary", type: "info" },
  { id: 3, text: "Документ ожидает согласования 2+ дня", type: "warning" },
]

function getPriorityColor(priority: string) {
  switch (priority) {
    case "high": return "bg-destructive/15 text-destructive border-destructive/20"
    case "medium": return "bg-warning/15 text-warning border-warning/30"
    default: return "bg-muted text-muted-foreground border-muted"
  }
}

function getPriorityLabel(priority: string) {
  switch (priority) {
    case "high": return "Высокий"
    case "medium": return "Средний"
    default: return "Низкий"
  }
}

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Главная</h1>
        <p className="text-sm text-muted-foreground/80">
          Ваши задачи, встречи и действия на сегодня
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group flex flex-col p-5 rounded-xl bg-card border border-border/60 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", 
                item.accent === "text-primary" && "bg-primary/10",
                item.accent === "text-success" && "bg-success/10",
                item.accent === "text-warning" && "bg-warning/10",
                item.accent === "text-muted-foreground" && "bg-muted"
              )}>
                <item.icon className={cn("h-[18px] w-[18px]", item.accent)} />
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground/50 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-3xl font-semibold tracking-tight text-foreground">{item.value}</span>
            <span className="text-sm font-medium text-foreground/90 mt-1">{item.label}</span>
            <span className="text-xs text-muted-foreground/80 mt-1.5">{item.subtext}</span>
          </Link>
        ))}
      </div>

      {/* Quick Actions - moved higher for easy access */}
      <div className="rounded-xl bg-card border border-border/60 p-5">
        <h2 className="text-[15px] font-semibold text-foreground mb-4">Быстрые действия</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center justify-center p-4 rounded-lg bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-primary/30 transition-all duration-150 text-center group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2.5 group-hover:bg-primary/15 transition-colors">
                <action.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-foreground/90">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Tasks */}
        <div className="rounded-xl bg-card border border-border/60 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold text-foreground">Задачи на сегодня</h2>
            <Link href="/tasks" className="text-xs text-primary/90 hover:text-primary flex items-center gap-1.5 transition-colors">
              Все задачи
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <Link
                key={task.id}
                href={`/tasks/${task.id}`}
                className="flex items-center justify-between p-3.5 rounded-lg bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-border/40 transition-all duration-150 group"
              >
                <div className="flex-1 min-w-0 mr-3">
                  <p className="text-[13px] font-medium text-foreground/90 truncate group-hover:text-foreground transition-colors">
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2.5 mt-2">
                    <Badge variant="outline" className={cn("text-[11px] px-2 py-0.5 font-medium border", getPriorityColor(task.priority))}>
                      {getPriorityLabel(task.priority)}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground/80 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {task.deadline}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground/40 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Meetings */}
        <div className="rounded-xl bg-card border border-border/60 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold text-foreground">Встречи</h2>
            <Link href="/meetings" className="text-xs text-primary/90 hover:text-primary flex items-center gap-1.5 transition-colors">
              Все встречи
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {meetings.map((meeting) => (
              <Link
                key={meeting.id}
                href={`/meetings/${meeting.id}`}
                className="flex items-center justify-between p-3.5 rounded-lg bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-border/40 transition-all duration-150 group"
              >
                <div className="flex-1 min-w-0 mr-3">
                  <p className="text-[13px] font-medium text-foreground/90 truncate group-hover:text-foreground transition-colors">
                    {meeting.title}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-medium text-success">{meeting.time}</span>
                    <span className="text-[11px] text-muted-foreground/70 flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {meeting.participants} участников
                    </span>
                  </div>
                </div>
                <span className="text-xs text-primary/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  Открыть
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-xl bg-card border border-border/60 p-5">
        <h2 className="text-[15px] font-semibold text-foreground mb-4">Требует внимания</h2>
        <div className="space-y-2.5">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg text-[13px]",
                alert.type === "warning" ? "bg-warning/8 border border-warning/15" : "bg-secondary/40"
              )}
            >
              <AlertCircle className={cn(
                "h-4 w-4 mt-0.5 flex-shrink-0",
                alert.type === "warning" ? "text-warning" : "text-muted-foreground/70"
              )} />
              <span className="text-foreground/80 leading-relaxed">{alert.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Company Tasks */}
      <Link
        href="/tasks/company"
        className="flex items-center justify-between p-5 rounded-xl bg-card border border-border/60 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 group"
      >
        <div>
          <h3 className="text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">Задачи компании</h3>
          <p className="text-sm text-muted-foreground/80 mt-1">Общий список задач и приоритетов по команде</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-primary/80 group-hover:text-primary transition-colors">
          <span>Открыть</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </Link>
    </div>
  )
}
