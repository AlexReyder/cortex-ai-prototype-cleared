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
  ShieldAlert,
  Lightbulb,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Executive KPI cards data
const executiveKPIs = [
  { 
    label: "Активные задачи", 
    value: "86", 
    subtext: "12 требуют внимания", 
    icon: CheckSquare, 
    href: "/tasks",
    trend: "stable",
    accentColor: "text-primary",
    bgColor: "bg-primary/10"
  },
  { 
    label: "Встречи сегодня", 
    value: "9", 
    subtext: "3 без итоговых задач", 
    icon: Calendar, 
    href: "/meetings",
    trend: "up",
    accentColor: "text-success",
    bgColor: "bg-success/10"
  },
  { 
    label: "Команды под нагрузкой", 
    value: "2", 
    subtext: "есть перегруз", 
    icon: Users, 
    href: "/team",
    trend: "warning",
    accentColor: "text-warning",
    bgColor: "bg-warning/10"
  },
  { 
    label: "Документы в согласовании", 
    value: "7", 
    subtext: "2 дольше 2 дней", 
    icon: FileText, 
    href: "/documents?filter=approval",
    trend: "down",
    accentColor: "text-muted-foreground",
    bgColor: "bg-secondary"
  },
  { 
    label: "Общий статус", 
    value: "Стабильно", 
    subtext: "3 зоны риска", 
    icon: Activity, 
    href: "#overview",
    trend: "stable",
    accentColor: "text-success",
    bgColor: "bg-success/10"
  },
]

// Overview panels data
const overviewPanels = [
  {
    title: "Выполнение задач",
    icon: CheckSquare,
    stats: [
      { label: "Выполнено сегодня", value: "14", color: "text-success" },
      { label: "В работе", value: "48", color: "text-primary" },
      { label: "Просрочено", value: "4", color: "text-destructive" },
    ],
    progress: 72,
    progressLabel: "72% в срок",
  },
  {
    title: "Состояние встреч",
    icon: Calendar,
    stats: [
      { label: "Проведено", value: "6", color: "text-success" },
      { label: "Запланировано", value: "9", color: "text-primary" },
      { label: "Без результата", value: "3", color: "text-warning" },
    ],
    progress: 67,
    progressLabel: "67% с итогами",
  },
  {
    title: "Документы и согласования",
    icon: FileText,
    stats: [
      { label: "Согласовано", value: "12", color: "text-success" },
      { label: "На проверке", value: "7", color: "text-primary" },
      { label: "Задержка", value: "2", color: "text-warning" },
    ],
    progress: 85,
    progressLabel: "85% вовремя",
  },
  {
    title: "Операционные сигналы",
    icon: Activity,
    stats: [
      { label: "Норма", value: "4", color: "text-success" },
      { label: "Внимание", value: "3", color: "text-warning" },
      { label: "Риск", value: "1", color: "text-destructive" },
    ],
    progress: 50,
    progressLabel: "50% без проблем",
  },
]

// Team workload data
const teamWorkload = [
  { 
    name: "Продажи", 
    load: 95, 
    status: "overload",
    tasks: 24,
    quality: 78,
    trend: "up"
  },
  { 
    name: "Операции", 
    load: 72, 
    status: "normal",
    tasks: 18,
    quality: 92,
    trend: "stable"
  },
  { 
    name: "Маркетинг", 
    load: 65, 
    status: "normal",
    tasks: 12,
    quality: 88,
    trend: "down"
  },
  { 
    name: "Поддержка", 
    load: 80, 
    status: "warning",
    tasks: 31,
    quality: 85,
    trend: "up"
  },
  { 
    name: "Финансы", 
    load: 45, 
    status: "low",
    tasks: 8,
    quality: 95,
    trend: "stable"
  },
  { 
    name: "Внедрение", 
    load: 88, 
    status: "warning",
    tasks: 15,
    quality: 82,
    trend: "up"
  },
]

// Risks and bottlenecks
const risksAndBottlenecks = [
  {
    id: 1,
    title: "Перегрузка команды продаж",
    description: "24 активные задачи, 8 срочных. Риск срыва сроков.",
    severity: "high",
    category: "team",
    href: "/team?filter=sales"
  },
  {
    id: 2,
    title: "3 встречи без итоговых задач",
    description: "Результаты встреч не зафиксированы в задачах.",
    severity: "medium",
    category: "meetings",
    href: "/meetings?filter=no-summary"
  },
  {
    id: 3,
    title: "Документы на согласовании более 2 дней",
    description: "2 документа ожидают согласования: договор, КП.",
    severity: "medium",
    category: "documents",
    href: "/documents?filter=approval"
  },
  {
    id: 4,
    title: "Просрочка по клиентской задаче",
    description: "Задача 'Подготовить отчет для Альфа-Банк' просрочена.",
    severity: "high",
    category: "tasks",
    href: "/tasks?filter=overdue"
  },
  {
    id: 5,
    title: "Рост блокеров во внедрении",
    description: "4 новых блокера за неделю. Тренд негативный.",
    severity: "medium",
    category: "team",
    href: "/team?filter=implementation"
  },
]

// AI Recommendations
const aiRecommendations = [
  {
    id: 1,
    title: "Перераспределить задачи",
    description: "Перенести 3 задачи из Продаж во Внедрение для балансировки нагрузки.",
    action: "Посмотреть детали",
    href: "/tasks?action=redistribute",
    icon: Users,
  },
  {
    id: 2,
    title: "Проверить встречи без итогов",
    description: "3 встречи на прошлой неделе не имеют зафиксированных задач.",
    action: "Открыть встречи",
    href: "/meetings?filter=no-summary",
    icon: Calendar,
  },
  {
    id: 3,
    title: "Ускорить согласование документов",
    description: "2 документа в очереди более 2 дней. Рекомендуем напомнить.",
    action: "Перейти к документам",
    href: "/documents?filter=approval",
    icon: FileText,
  },
]

// Employee signals
const employeeSignals = [
  { type: "overload", label: "Перегружены", count: 4, names: ["Иванов А.", "Петрова М.", "Сидоров К.", "Козлова Е."] },
  { type: "stable", label: "Стабильная работа", count: 18, names: [] },
  { type: "risk", label: "Риск по срокам", count: 3, names: ["Команда продаж", "Внедрение"] },
]

// Quick drill-down cards
const drillDownCards = [
  { title: "Проблемные задачи", count: 8, icon: AlertTriangle, href: "/tasks?filter=risk", color: "text-destructive" },
  { title: "Встречи без результата", count: 3, icon: Calendar, href: "/meetings?filter=no-summary", color: "text-warning" },
  { title: "Документы в риске", count: 2, icon: FileText, href: "/documents?filter=risk", color: "text-warning" },
  { title: "Команды с перегрузкой", count: 2, icon: Users, href: "/team?filter=overload", color: "text-destructive" },
]

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up": return <TrendingUp className="h-3.5 w-3.5" />
    case "down": return <TrendingDown className="h-3.5 w-3.5" />
    case "warning": return <AlertTriangle className="h-3.5 w-3.5" />
    default: return <Minus className="h-3.5 w-3.5" />
  }
}

function getTrendColor(trend: string) {
  switch (trend) {
    case "up": return "text-success"
    case "down": return "text-destructive"
    case "warning": return "text-warning"
    default: return "text-muted-foreground"
  }
}

function getLoadColor(status: string) {
  switch (status) {
    case "overload": return "bg-destructive"
    case "warning": return "bg-warning"
    case "low": return "bg-muted-foreground"
    default: return "bg-success"
  }
}

function getLoadBgColor(status: string) {
  switch (status) {
    case "overload": return "bg-destructive/20"
    case "warning": return "bg-warning/20"
    case "low": return "bg-muted/40"
    default: return "bg-success/20"
  }
}

function getSeverityColor(severity: string) {
  switch (severity) {
    case "high": return "border-l-destructive bg-destructive/5"
    case "medium": return "border-l-warning bg-warning/5"
    default: return "border-l-muted-foreground bg-secondary/50"
  }
}

function getSeverityBadge(severity: string) {
  switch (severity) {
    case "high": return <Badge className="bg-destructive/15 text-destructive border-0 text-[10px]">Высокий</Badge>
    case "medium": return <Badge className="bg-warning/15 text-warning border-0 text-[10px]">Средний</Badge>
    default: return <Badge variant="secondary" className="text-[10px]">Низкий</Badge>
  }
}

export function CEODashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <span>CEO Dashboard</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">CEO Dashboard</h1>
          <p className="text-sm text-muted-foreground/70">
            Общая картина по компании, риски, загрузка команд и рекомендации AI
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 text-xs">
            <RefreshCw className="h-4 w-4 mr-2" />
            Обновить данные
          </Button>
          <Button variant="outline" size="sm" className="h-9 text-xs">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline" size="sm" className="h-9 text-xs">
            <CalendarDays className="h-4 w-4 mr-2" />
            Период
          </Button>
        </div>
      </div>

      {/* Executive KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {executiveKPIs.map((kpi, i) => (
          <Link
            key={i}
            href={kpi.href}
            className="group rounded-xl bg-card border border-border/60 p-4 hover:border-border hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={cn("p-2 rounded-lg", kpi.bgColor)}>
                <kpi.icon className={cn("h-4 w-4", kpi.accentColor)} />
              </div>
              <div className={cn("flex items-center gap-1 text-xs", getTrendColor(kpi.trend))}>
                {getTrendIcon(kpi.trend)}
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{kpi.value}</p>
            <p className="text-xs text-muted-foreground/80 mb-0.5">{kpi.label}</p>
            <p className="text-[11px] text-muted-foreground/60">{kpi.subtext}</p>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Section 1: Overview */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Общая картина
              </h2>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground" asChild>
                <Link href="/reports">
                  Подробнее
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {overviewPanels.map((panel, i) => (
                <div key={i} className="rounded-lg bg-secondary/30 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <panel.icon className="h-4 w-4 text-muted-foreground" />
                    <p className="text-xs font-medium text-foreground/90">{panel.title}</p>
                  </div>
                  <div className="space-y-2 mb-3">
                    {panel.stats.map((stat, j) => (
                      <div key={j} className="flex items-center justify-between">
                        <span className="text-[11px] text-muted-foreground/70">{stat.label}</span>
                        <span className={cn("text-sm font-semibold", stat.color)}>{stat.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all",
                          panel.progress >= 80 ? "bg-success" : panel.progress >= 50 ? "bg-primary" : "bg-warning"
                        )}
                        style={{ width: `${panel.progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground/60 text-right">{panel.progressLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Team Workload */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Загрузка команд
              </h2>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground" asChild>
                <Link href="/team">
                  Все команды
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
            <div className="space-y-3">
              {teamWorkload.map((team, i) => (
                <Link
                  key={i}
                  href={`/team?filter=${team.name.toLowerCase()}`}
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors group"
                >
                  <div className="w-24 flex-shrink-0">
                    <p className="text-sm font-medium text-foreground/90">{team.name}</p>
                  </div>
                  <div className="flex-1">
                    <div className={cn("h-2.5 rounded-full overflow-hidden", getLoadBgColor(team.status))}>
                      <div 
                        className={cn("h-full rounded-full transition-all", getLoadColor(team.status))}
                        style={{ width: `${team.load}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                    <span className="w-12 text-right font-medium">{team.load}%</span>
                    <span className="w-16 text-right">{team.tasks} задач</span>
                    <span className="w-14 text-right">{team.quality}% кач.</span>
                    <span className={cn("w-8", getTrendColor(team.trend))}>
                      {getTrendIcon(team.trend)}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Section 3: Risks and Bottlenecks */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-warning" />
                Узкие места и риски
              </h2>
              <Badge variant="secondary" className="text-xs">{risksAndBottlenecks.length} сигналов</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {risksAndBottlenecks.map((risk) => (
                <Link
                  key={risk.id}
                  href={risk.href}
                  className={cn(
                    "block p-4 rounded-lg border-l-[3px] hover:shadow-sm transition-all group",
                    getSeverityColor(risk.severity)
                  )}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-[13px] font-medium text-foreground/90 leading-snug">
                      {risk.title}
                    </p>
                    {getSeverityBadge(risk.severity)}
                  </div>
                  <p className="text-[11px] text-muted-foreground/70 leading-relaxed mb-2">
                    {risk.description}
                  </p>
                  <span className="text-[11px] text-primary flex items-center gap-1 group-hover:underline">
                    Подробнее
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section 4: Employee Signals */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Сигналы по сотрудникам и командам
              </h2>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground" asChild>
                <Link href="/team">
                  Управление командой
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {employeeSignals.map((signal, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "rounded-lg p-4",
                    signal.type === "overload" && "bg-destructive/10 border border-destructive/20",
                    signal.type === "stable" && "bg-success/10 border border-success/20",
                    signal.type === "risk" && "bg-warning/10 border border-warning/20"
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {signal.type === "overload" && <AlertCircle className="h-4 w-4 text-destructive" />}
                    {signal.type === "stable" && <CheckCircle2 className="h-4 w-4 text-success" />}
                    {signal.type === "risk" && <AlertTriangle className="h-4 w-4 text-warning" />}
                    <span className="text-sm font-medium text-foreground/90">{signal.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-1">{signal.count}</p>
                  {signal.names.length > 0 && (
                    <p className="text-[11px] text-muted-foreground/70 line-clamp-1">
                      {signal.names.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Quick Drill-Down */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-foreground flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Быстрый переход
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {drillDownCards.map((card, i) => (
                <Link
                  key={i}
                  href={card.href}
                  className="group flex flex-col items-center justify-center p-5 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-border/40 transition-all text-center"
                >
                  <card.icon className={cn("h-6 w-6 mb-2", card.color)} />
                  <p className="text-xl font-bold text-foreground mb-1">{card.count}</p>
                  <p className="text-[11px] text-muted-foreground/70">{card.title}</p>
                  <ArrowUpRight className="h-4 w-4 mt-2 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Panel */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <div className="rounded-xl bg-card border border-border/60 p-5 border-l-2 border-l-[#8b5cf6]">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-[#8b5cf6]/15">
                <Sparkles className="h-4 w-4 text-[#8b5cf6]" />
              </div>
              <h2 className="text-[15px] font-semibold text-foreground">Рекомендации AI</h2>
            </div>
            <div className="space-y-3">
              {aiRecommendations.map((rec) => (
                <div key={rec.id} className="p-3.5 rounded-lg bg-secondary/30 border border-border/40">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-1.5 rounded-md bg-[#8b5cf6]/10 shrink-0">
                      <rec.icon className="h-3.5 w-3.5 text-[#8b5cf6]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-foreground/90 mb-1">
                        {rec.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
                        {rec.description}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full h-8 text-xs mt-2" asChild>
                    <Link href={rec.href}>
                      {rec.action}
                      <ExternalLink className="h-3 w-3 ml-2" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Summary Panel */}
          <div className="rounded-xl bg-gradient-to-br from-[#8b5cf6]/10 to-[#8b5cf6]/5 border border-[#8b5cf6]/20 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-4 w-4 text-[#8b5cf6]" />
              <h3 className="text-sm font-semibold text-foreground">AI-советы для CEO</h3>
            </div>
            <p className="text-[12px] text-muted-foreground/80 leading-relaxed mb-4">
              Сегодня у компании стабильная общая загрузка, но есть <span className="text-warning font-medium">3 зоны внимания</span>: 
              документы на согласовании, перегруз команды продаж и встречи без зафиксированных задач.
            </p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-[11px]">
                <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                <span className="text-muted-foreground/70">Команда продаж — перегруз 95%</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <div className="h-1.5 w-1.5 rounded-full bg-warning" />
                <span className="text-muted-foreground/70">2 документа ждут более 2 дней</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <div className="h-1.5 w-1.5 rounded-full bg-warning" />
                <span className="text-muted-foreground/70">3 встречи без итогов</span>
              </div>
            </div>
            <Button className="w-full h-9 text-xs bg-[#8b5cf6] hover:bg-[#8b5cf6]/90" asChild>
              <Link href="/ai">
                <Sparkles className="h-4 w-4 mr-2" />
                Открыть рекомендации
              </Link>
            </Button>
          </div>

          {/* Activity Feed */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Последние события
              </h3>
            </div>
            <div className="space-y-3">
              {[
                { time: "10 мин", text: "Завершена встреча с клиентом", type: "success" },
                { time: "25 мин", text: "Новая задача от AI-бота", type: "info" },
                { time: "1 час", text: "Документ отправлен на согласование", type: "info" },
                { time: "2 часа", text: "Просрочена задача по проекту", type: "warning" },
              ].map((event, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={cn(
                    "h-2 w-2 rounded-full mt-1.5 shrink-0",
                    event.type === "success" && "bg-success",
                    event.type === "info" && "bg-primary",
                    event.type === "warning" && "bg-warning"
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-foreground/80">{event.text}</p>
                    <p className="text-[10px] text-muted-foreground/50">{event.time} назад</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
