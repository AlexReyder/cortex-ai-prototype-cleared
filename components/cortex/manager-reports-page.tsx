"use client"

import Link from "next/link"
import { 
  CheckSquare, 
  Calendar, 
  FileText, 
  Users,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  ArrowRight,
  ChevronRight,
  RefreshCw,
  Download,
  CalendarDays,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Target,
  Activity,
  BarChart3,
  MessageSquare,
  Filter,
  ChevronDown,
  ExternalLink,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Period options
const periods = [
  { value: "today", label: "Сегодня" },
  { value: "week", label: "Неделя" },
  { value: "month", label: "Месяц" },
  { value: "quarter", label: "Квартал" },
]

// Team options
const teams = [
  { value: "my", label: "Моя команда" },
  { value: "sales", label: "Продажи" },
  { value: "operations", label: "Операции" },
  { value: "implementation", label: "Внедрение" },
  { value: "marketing", label: "Маркетинг" },
]

// KPI cards data
const kpiCards = [
  { 
    label: "Выполненные задачи", 
    value: "38", 
    subtext: "12 за последние 3 дня", 
    icon: CheckSquare, 
    href: "/tasks?filter=completed",
    trend: "up",
    accentColor: "text-success",
    bgColor: "bg-success/10"
  },
  { 
    label: "В работе", 
    value: "21", 
    subtext: "5 требуют внимания", 
    icon: Target, 
    href: "/tasks?filter=in-progress",
    trend: "stable",
    accentColor: "text-primary",
    bgColor: "bg-primary/10"
  },
  { 
    label: "Встречи за период", 
    value: "14", 
    subtext: "3 без итоговых задач", 
    icon: Calendar, 
    href: "/meetings",
    trend: "stable",
    accentColor: "text-primary",
    bgColor: "bg-primary/10"
  },
  { 
    label: "Просрочки", 
    value: "4", 
    subtext: "2 критичных", 
    icon: AlertTriangle, 
    href: "/tasks?filter=overdue",
    trend: "warning",
    accentColor: "text-destructive",
    bgColor: "bg-destructive/10"
  },
  { 
    label: "Статус команды", 
    value: "Стабильно", 
    subtext: "2 зоны риска", 
    icon: Activity, 
    href: "/team",
    trend: "stable",
    accentColor: "text-success",
    bgColor: "bg-success/10"
  },
]

// Tasks requiring attention
const attentionTasks = [
  { id: 1, title: "Подготовить обновленное КП", priority: "high", assignee: "Алексей И.", daysOverdue: 2 },
  { id: 2, title: "Согласовать договор с клиентом", priority: "high", assignee: "Мария П.", daysOverdue: 1 },
  { id: 3, title: "Проверить бюджетный сценарий", priority: "medium", assignee: "Ирина В.", daysOverdue: 0 },
  { id: 4, title: "Отправить документ на согласование", priority: "medium", assignee: "Команда продаж", daysOverdue: 0 },
]

// Meetings without results
const meetingsWithoutResults = [
  { id: 1, title: "Встреча с клиентом", issue: "Нет подтвержденных задач", date: "Вчера" },
  { id: 2, title: "Операционный sync", issue: "Не назначены ответственные", date: "2 дня назад" },
  { id: 3, title: "Финансовый обзор", issue: "Отсутствует follow-up", date: "3 дня назад" },
]

// Team workload data
const teamMembers = [
  { name: "Алексей И.", role: "Менеджер", tasks: 8, overdue: 2, meetings: 4, load: 92, status: "overload" },
  { name: "Мария П.", role: "Аналитик", tasks: 6, overdue: 1, meetings: 3, load: 78, status: "normal" },
  { name: "Ирина В.", role: "Консультант", tasks: 5, overdue: 0, meetings: 2, load: 65, status: "normal" },
  { name: "Команда продаж", role: "Отдел", tasks: 12, overdue: 3, meetings: 6, load: 88, status: "warning" },
  { name: "Внедрение", role: "Отдел", tasks: 9, overdue: 1, meetings: 4, load: 72, status: "normal" },
]

// Bottlenecks / signals
const bottlenecks = [
  { 
    id: 1, 
    text: "У двух сотрудников перегрузка по срочным задачам", 
    severity: "high",
    icon: Users,
    href: "/team?filter=overload"
  },
  { 
    id: 2, 
    text: "Документы на согласовании задерживаются более 2 дней", 
    severity: "medium",
    icon: FileText,
    href: "/documents?filter=approval"
  },
  { 
    id: 3, 
    text: "После части встреч не создаются задачи", 
    severity: "medium",
    icon: Calendar,
    href: "/meetings?filter=no-result"
  },
  { 
    id: 4, 
    text: "Сроки по клиентскому проекту начинают сдвигаться", 
    severity: "low",
    icon: AlertCircle,
    href: "/tasks?project=client"
  },
]

// AI recommendations
const aiRecommendations = [
  {
    id: 1,
    title: "Перераспределить задачи",
    description: "2 срочные задачи можно передать менее загруженным сотрудникам для ускорения выполнения",
    action: "Посмотреть детали",
    href: "/tasks?filter=redistribute",
    icon: Users,
  },
  {
    id: 2,
    title: "Проверить встречи",
    description: "3 встречи за последнюю неделю не имеют подтвержденных результатов или задач",
    action: "Проверить встречи",
    href: "/meetings?filter=no-result",
    icon: Calendar,
  },
  {
    id: 3,
    title: "Ускорить согласование",
    description: "Документы по клиенту ожидают согласования более 48 часов, рекомендуется напомнить",
    action: "Перейти к документам",
    href: "/documents?filter=approval",
    icon: FileText,
  },
]

// Quick drill-down cards
const drillDownCards = [
  { title: "Проблемные задачи", count: 4, icon: AlertTriangle, href: "/tasks?filter=attention", color: "text-destructive" },
  { title: "Встречи без результата", count: 3, icon: Calendar, href: "/meetings?filter=no-result", color: "text-warning" },
  { title: "Документы в согласовании", count: 5, icon: FileText, href: "/documents?filter=approval", color: "text-primary" },
  { title: "Команда под нагрузкой", count: 2, icon: Users, href: "/team?filter=overload", color: "text-warning" },
]

// Trend icon component
function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up") return <TrendingUp className="h-3.5 w-3.5 text-success" />
  if (trend === "down") return <TrendingDown className="h-3.5 w-3.5 text-destructive" />
  if (trend === "warning") return <AlertTriangle className="h-3.5 w-3.5 text-warning" />
  return <Minus className="h-3.5 w-3.5 text-muted-foreground" />
}

// Load bar component
function LoadBar({ value, status }: { value: number; status: string }) {
  return (
    <div className="flex items-center gap-2 flex-1">
      <div className="flex-1 h-2 bg-secondary/60 rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full rounded-full transition-all",
            status === "overload" && "bg-destructive",
            status === "warning" && "bg-warning",
            status === "normal" && "bg-success"
          )}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className={cn(
        "text-xs font-medium w-10 text-right",
        status === "overload" && "text-destructive",
        status === "warning" && "text-warning",
        status === "normal" && "text-success"
      )}>
        {value}%
      </span>
    </div>
  )
}

export function ManagerReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("week")
  const [selectedTeam, setSelectedTeam] = useState("my")

  const currentPeriod = periods.find(p => p.value === selectedPeriod)
  const currentTeam = teams.find(t => t.value === selectedTeam)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <Link href="/reports" className="hover:text-foreground transition-colors">Отчеты</Link>
            <span>/</span>
            <span>Отчеты руководителя</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Отчеты руководителя</h1>
          <p className="text-sm text-muted-foreground/70">
            Состояние команды, выполнение задач, встречи и рекомендации AI за выбранный период
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline" size="sm" className="h-9">
            <RefreshCw className="h-4 w-4 mr-2" />
            Обновить
          </Button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-card border border-border/60">
        {/* Period selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9">
              <CalendarDays className="h-4 w-4 mr-2" />
              {currentPeriod?.label}
              <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {periods.map((period) => (
              <DropdownMenuItem 
                key={period.value}
                onClick={() => setSelectedPeriod(period.value)}
                className={cn(selectedPeriod === period.value && "bg-secondary")}
              >
                {period.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Team selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9">
              <Users className="h-4 w-4 mr-2" />
              {currentTeam?.label}
              <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {teams.map((team) => (
              <DropdownMenuItem 
                key={team.value}
                onClick={() => setSelectedTeam(team.value)}
                className={cn(selectedTeam === team.value && "bg-secondary")}
              >
                {team.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Status filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9">
              <Filter className="h-4 w-4 mr-2" />
              Все статусы
              <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Все статусы</DropdownMenuItem>
            <DropdownMenuItem>В работе</DropdownMenuItem>
            <DropdownMenuItem>Выполнено</DropdownMenuItem>
            <DropdownMenuItem>Просрочено</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto text-xs text-muted-foreground/60">
          Данные обновлены: сегодня, 14:32
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiCards.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="group p-4 rounded-xl bg-card border border-border/60 hover:border-border hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={cn("p-2 rounded-lg", kpi.bgColor)}>
                <kpi.icon className={cn("h-4 w-4", kpi.accentColor)} />
              </div>
              <TrendIcon trend={kpi.trend} />
            </div>
            <p className="text-2xl font-semibold text-foreground mb-1">{kpi.value}</p>
            <p className="text-xs text-muted-foreground/70 mb-1">{kpi.label}</p>
            <p className="text-[11px] text-muted-foreground/50">{kpi.subtext}</p>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Task Execution Section */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckSquare className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-[15px] font-semibold text-foreground">Выполнение задач</h2>
              </div>
              <Link href="/tasks" className="text-xs text-primary hover:underline flex items-center gap-1">
                Все задачи
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Task Stats */}
            <div className="grid grid-cols-4 gap-4 mb-5">
              <div className="text-center p-3 rounded-lg bg-success/10">
                <p className="text-xl font-semibold text-success">38</p>
                <p className="text-[11px] text-muted-foreground/70">Выполнено</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-primary/10">
                <p className="text-xl font-semibold text-primary">21</p>
                <p className="text-[11px] text-muted-foreground/70">В работе</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-destructive/10">
                <p className="text-xl font-semibold text-destructive">4</p>
                <p className="text-[11px] text-muted-foreground/70">Просрочено</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-secondary">
                <p className="text-xl font-semibold text-foreground">2.3д</p>
                <p className="text-[11px] text-muted-foreground/70">Ср. срок</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-5">
              <div className="flex justify-between text-xs text-muted-foreground/70 mb-2">
                <span>Выполнение в срок</span>
                <span className="text-success font-medium">78%</span>
              </div>
              <div className="h-2.5 bg-secondary/60 rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full" style={{ width: "78%" }} />
              </div>
            </div>

            {/* Tasks requiring attention */}
            <div>
              <p className="text-xs font-medium text-muted-foreground/70 mb-3">Задачи, требующие внимания</p>
              <div className="space-y-2">
                {attentionTasks.map((task) => (
                  <Link
                    key={task.id}
                    href={`/tasks/${task.id}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={cn(
                        "h-2 w-2 rounded-full shrink-0",
                        task.priority === "high" ? "bg-destructive" : "bg-warning"
                      )} />
                      <p className="text-[13px] text-foreground/90 truncate">{task.title}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] text-muted-foreground/60">{task.assignee}</span>
                      {task.daysOverdue > 0 && (
                        <Badge variant="outline" className="text-[10px] text-destructive border-destructive/30">
                          +{task.daysOverdue}д
                        </Badge>
                      )}
                      <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Meetings Section */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-[15px] font-semibold text-foreground">Встречи и результаты</h2>
              </div>
              <Link href="/meetings" className="text-xs text-primary hover:underline flex items-center gap-1">
                Все встречи
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Meeting Stats */}
            <div className="grid grid-cols-4 gap-4 mb-5">
              <div className="text-center p-3 rounded-lg bg-secondary">
                <p className="text-xl font-semibold text-foreground">14</p>
                <p className="text-[11px] text-muted-foreground/70">Всего</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-success/10">
                <p className="text-xl font-semibold text-success">9</p>
                <p className="text-[11px] text-muted-foreground/70">Обработано</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-primary/10">
                <p className="text-xl font-semibold text-primary">8</p>
                <p className="text-[11px] text-muted-foreground/70">С задачами</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-warning/10">
                <p className="text-xl font-semibold text-warning">3</p>
                <p className="text-[11px] text-muted-foreground/70">Без итогов</p>
              </div>
            </div>

            {/* Meetings without results */}
            <div>
              <p className="text-xs font-medium text-muted-foreground/70 mb-3">Встречи без итоговых действий</p>
              <div className="space-y-2">
                {meetingsWithoutResults.map((meeting) => (
                  <Link
                    key={meeting.id}
                    href={`/meetings/result/${meeting.id}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Calendar className="h-4 w-4 text-warning shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[13px] text-foreground/90 truncate">{meeting.title}</p>
                        <p className="text-[11px] text-muted-foreground/50">{meeting.issue}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] text-muted-foreground/60">{meeting.date}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Team Workload Section */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-[15px] font-semibold text-foreground">Загрузка команды</h2>
              </div>
              <Link href="/team" className="text-xs text-primary hover:underline flex items-center gap-1">
                Вся команда
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {teamMembers.map((member) => (
                <Link
                  key={member.name}
                  href={`/team?member=${encodeURIComponent(member.name)}`}
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-xs font-medium text-foreground/70">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-[13px] font-medium text-foreground/90">{member.name}</p>
                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground/60">
                        <span className="flex items-center gap-1">
                          <CheckSquare className="h-3 w-3" />
                          {member.tasks}
                        </span>
                        {member.overdue > 0 && (
                          <span className="flex items-center gap-1 text-destructive">
                            <AlertTriangle className="h-3 w-3" />
                            {member.overdue}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {member.meetings}
                        </span>
                      </div>
                    </div>
                    <LoadBar value={member.load} status={member.status} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottlenecks Section */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-warning/10">
                <AlertTriangle className="h-5 w-5 text-warning" />
              </div>
              <h2 className="text-[15px] font-semibold text-foreground">Узкие места</h2>
            </div>

            <div className="space-y-2">
              {bottlenecks.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg transition-colors group",
                    item.severity === "high" && "bg-destructive/10 hover:bg-destructive/15",
                    item.severity === "medium" && "bg-warning/10 hover:bg-warning/15",
                    item.severity === "low" && "bg-secondary/40 hover:bg-secondary/60"
                  )}
                >
                  <item.icon className={cn(
                    "h-4 w-4 shrink-0",
                    item.severity === "high" && "text-destructive",
                    item.severity === "medium" && "text-warning",
                    item.severity === "low" && "text-muted-foreground"
                  )} />
                  <p className="text-[13px] text-foreground/90 flex-1">{item.text}</p>
                  <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-violet-500/10">
                <Sparkles className="h-5 w-5 text-violet-400" />
              </div>
              <h2 className="text-[15px] font-semibold text-foreground">Рекомендации AI</h2>
            </div>

            <div className="space-y-3">
              {aiRecommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-lg bg-violet-500/5 border border-violet-500/10"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-1.5 rounded-md bg-violet-500/10 shrink-0">
                      <rec.icon className="h-4 w-4 text-violet-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-foreground/90 mb-1">{rec.title}</p>
                      <p className="text-[11px] text-muted-foreground/70 leading-relaxed">{rec.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full h-8 text-xs" asChild>
                    <Link href={rec.href}>
                      {rec.action}
                      <ArrowRight className="h-3.5 w-3.5 ml-2" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Summary */}
          <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-violet-500/5 border border-violet-500/20 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <h3 className="text-[13px] font-medium text-foreground/90">AI-обзор для руководителя</h3>
            </div>
            <p className="text-[12px] text-muted-foreground/80 leading-relaxed mb-4">
              За выбранный период команда работает стабильно, но есть 2 зоны внимания: перегруз по срочным задачам у двух сотрудников и встречи без итоговых действий. Рекомендуется перераспределить нагрузку и назначить follow-up.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs flex-1" asChild>
                <Link href="#recommendations">
                  Рекомендации
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs flex-1" asChild>
                <Link href="#bottlenecks">
                  Риски
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Drill-down */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">Быстрый переход</h2>
            <div className="grid grid-cols-2 gap-3">
              {drillDownCards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="p-3 rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <card.icon className={cn("h-4 w-4", card.color)} />
                    <span className="text-lg font-semibold text-foreground">{card.count}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground/70 leading-tight">{card.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
