"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  UserPlus,
  Download,
  ChevronDown,
  MoreHorizontal,
  Clock,
  User,
  Users,
  X,
  CheckSquare,
  Calendar,
  MessageSquare,
  BarChart3,
  Sparkles,
  Building2,
  ChevronRight,
  LayoutGrid,
  List,
  AlertTriangle,
  Activity,
  TrendingUp,
  FileText,
  Zap,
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Types
type EmployeeStatus = "active" | "busy" | "attention" | "stable"
type WorkloadLevel = "normal" | "high" | "overload"

interface Employee {
  id: string
  firstName: string
  lastName: string
  role: string
  team: string
  status: EmployeeStatus
  workload: WorkloadLevel
  activeTasks: number
  meetingsThisWeek: number
  avatarColor: string
  description?: string
  upcomingMeetings?: { title: string; time: string }[]
  linkedDocs?: number
  signals?: string[]
}

interface TeamBlock {
  id: string
  name: string
  leader: string
  count: number
  workloadStatus: "stable" | "attention" | "overload"
}

// Mock data
const mockEmployees: Employee[] = [
  {
    id: "1",
    firstName: "Алексей",
    lastName: "Иванов",
    role: "Руководитель команды",
    team: "Продажи",
    status: "active",
    workload: "high",
    activeTasks: 8,
    meetingsThisWeek: 5,
    avatarColor: "bg-primary",
    description: "Руководит отделом продаж, отвечает за клиентские сделки и план продаж",
    upcomingMeetings: [
      { title: "Статус-колл по сделке Альфа", time: "Сегодня, 15:00" },
      { title: "Weekly команды", time: "Завтра, 10:00" },
    ],
    linkedDocs: 12,
    signals: [
      "5 активных задач, 2 с высоким приоритетом",
      "После последней встречи не подтверждены действия",
    ],
  },
  {
    id: "2",
    firstName: "Мария",
    lastName: "Петрова",
    role: "Менеджер",
    team: "Продажи",
    status: "busy",
    workload: "overload",
    activeTasks: 12,
    meetingsThisWeek: 7,
    avatarColor: "bg-success",
    description: "Ведет ключевых клиентов, отвечает за retention и upsell",
    upcomingMeetings: [
      { title: "Демо для клиента", time: "Сегодня, 16:30" },
    ],
    linkedDocs: 8,
    signals: [
      "Риск перегрузки по дедлайнам на этой неделе",
      "3 задачи просрочены на 2+ дня",
    ],
  },
  {
    id: "3",
    firstName: "Ирина",
    lastName: "Васильева",
    role: "Операционный менеджер",
    team: "Операции",
    status: "stable",
    workload: "normal",
    activeTasks: 4,
    meetingsThisWeek: 2,
    avatarColor: "bg-warning",
    description: "Контролирует операционные процессы и внутренние задачи",
    upcomingMeetings: [],
    linkedDocs: 5,
    signals: [],
  },
  {
    id: "4",
    firstName: "Павел",
    lastName: "Соколов",
    role: "Специалист",
    team: "Внедрение",
    status: "active",
    workload: "high",
    activeTasks: 6,
    meetingsThisWeek: 4,
    avatarColor: "bg-purple-500",
    description: "Внедряет решения у клиентов, проводит обучение",
    upcomingMeetings: [
      { title: "Обучение клиента", time: "Завтра, 14:00" },
    ],
    linkedDocs: 15,
    signals: [
      "Есть незакрытый follow-up после обучения",
    ],
  },
  {
    id: "5",
    firstName: "Дмитрий",
    lastName: "Суслов",
    role: "Аналитик",
    team: "Маркетинг",
    status: "attention",
    workload: "overload",
    activeTasks: 9,
    meetingsThisWeek: 3,
    avatarColor: "bg-cyan-500",
    description: "Анализирует маркетинговые кампании и лиды",
    upcomingMeetings: [],
    linkedDocs: 7,
    signals: [
      "Перегрузка: 9 активных задач при норме 5",
      "2 дедлайна на этой неделе под риском",
    ],
  },
  {
    id: "6",
    firstName: "Анна",
    lastName: "Кузнецова",
    role: "Руководитель команды",
    team: "Маркетинг",
    status: "active",
    workload: "normal",
    activeTasks: 5,
    meetingsThisWeek: 4,
    avatarColor: "bg-rose-500",
    description: "Руководит маркетингом, отвечает за лидогенерацию",
    upcomingMeetings: [
      { title: "Планерка маркетинга", time: "Сегодня, 11:00" },
    ],
    linkedDocs: 10,
    signals: [],
  },
  {
    id: "7",
    firstName: "Сергей",
    lastName: "Морозов",
    role: "Менеджер",
    team: "Операции",
    status: "stable",
    workload: "normal",
    activeTasks: 3,
    meetingsThisWeek: 2,
    avatarColor: "bg-teal-500",
    description: "Управляет внутренними процессами и документооборотом",
    upcomingMeetings: [],
    linkedDocs: 4,
    signals: [],
  },
  {
    id: "8",
    firstName: "Елена",
    lastName: "Козлова",
    role: "Специалист",
    team: "Финансы",
    status: "active",
    workload: "normal",
    activeTasks: 4,
    meetingsThisWeek: 1,
    avatarColor: "bg-amber-500",
    description: "Ведет финансовый учет и отчетность",
    upcomingMeetings: [],
    linkedDocs: 6,
    signals: [],
  },
]

const mockTeams: TeamBlock[] = [
  { id: "1", name: "Продажи", leader: "Алексей Иванов", count: 6, workloadStatus: "attention" },
  { id: "2", name: "Операции", leader: "Ирина Васильева", count: 4, workloadStatus: "stable" },
  { id: "3", name: "Внедрение", leader: "Павел Соколов", count: 3, workloadStatus: "stable" },
  { id: "4", name: "Маркетинг", leader: "Анна Кузнецова", count: 5, workloadStatus: "attention" },
  { id: "5", name: "Финансы", leader: "Елена Козлова", count: 2, workloadStatus: "stable" },
]

// Status labels and colors
const STATUS_LABELS: Record<EmployeeStatus, string> = {
  active: "Активен",
  busy: "Под нагрузкой",
  attention: "Требует внимания",
  stable: "Стабильно",
}

const getStatusBadge = (status: EmployeeStatus) => {
  const styles: Record<EmployeeStatus, string> = {
    active: "bg-success/15 text-success border-success/30",
    busy: "bg-warning/15 text-warning border-warning/30",
    attention: "bg-destructive/15 text-destructive border-destructive/30",
    stable: "bg-primary/15 text-primary border-primary/30",
  }
  return (
    <Badge variant="outline" className={cn("text-[10px] font-medium", styles[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}

const WORKLOAD_LABELS: Record<WorkloadLevel, string> = {
  normal: "Нормально",
  high: "Высокая",
  overload: "Перегрузка",
}

const getWorkloadIndicator = (workload: WorkloadLevel) => {
  const colors: Record<WorkloadLevel, string> = {
    normal: "bg-success",
    high: "bg-warning",
    overload: "bg-destructive",
  }
  const widths: Record<WorkloadLevel, string> = {
    normal: "w-1/3",
    high: "w-2/3",
    overload: "w-full",
  }
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 rounded-full bg-secondary/60 overflow-hidden">
        <div className={cn("h-full rounded-full", colors[workload], widths[workload])} />
      </div>
      <span className="text-[10px] text-muted-foreground">{WORKLOAD_LABELS[workload]}</span>
    </div>
  )
}

const getTeamStatusBadge = (status: "stable" | "attention" | "overload") => {
  const styles = {
    stable: "bg-success/15 text-success border-success/30",
    attention: "bg-warning/15 text-warning border-warning/30",
    overload: "bg-destructive/15 text-destructive border-destructive/30",
  }
  const labels = {
    stable: "Стабильно",
    attention: "Под нагрузкой",
    overload: "Перегрузка",
  }
  return (
    <Badge variant="outline" className={cn("text-[10px] font-medium", styles[status])}>
      {labels[status]}
    </Badge>
  )
}

export function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [teamFilter, setTeamFilter] = useState("all")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [workloadFilter, setWorkloadFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"cards" | "list" | "structure">("cards")
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  // Filter employees
  const filteredEmployees = mockEmployees.filter((emp) => {
    const matchesSearch =
      searchQuery === "" ||
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.team.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = teamFilter === "all" || emp.team === teamFilter
    const matchesRole = roleFilter === "all" || emp.role.includes(roleFilter)
    const matchesStatus = statusFilter === "all" || emp.status === statusFilter
    const matchesWorkload = workloadFilter === "all" || emp.workload === workloadFilter
    return matchesSearch && matchesTeam && matchesRole && matchesStatus && matchesWorkload
  })

  // Summary stats
  const totalEmployees = mockEmployees.length
  const activeToday = mockEmployees.filter((e) => e.status === "active" || e.status === "busy").length
  const teamsUnderLoad = mockTeams.filter((t) => t.workloadStatus !== "stable").length
  const overloadedCount = mockEmployees.filter((e) => e.workload === "overload").length
  const meetingsToday = 8
  const meetingsWithoutFollowup = 2

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground/60 mb-1">
            <Link href="/" className="hover:text-foreground transition-colors">Главная</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/80">Команда</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground">Команда</h1>
          <p className="text-sm text-muted-foreground/70 mt-0.5">
            Сотрудники, роли, загрузка и рабочий контекст компании в одном пространстве
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => setViewMode("structure")}>
            <Building2 className="h-3.5 w-3.5 mr-1.5" />
            Структура команды
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Экспорт
          </Button>
          <Button size="sm" className="h-8 text-xs" onClick={() => setShowAddModal(true)}>
            <UserPlus className="h-3.5 w-3.5 mr-1.5" />
            Добавить сотрудника
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
        <Link href="/team" className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{totalEmployees}</p>
              <p className="text-[11px] text-muted-foreground/60">Сотрудники</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2">{activeToday} активны сегодня</p>
        </Link>

        <Link href="/team" className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/60">
              <Building2 className="h-4 w-4 text-foreground/70" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{mockTeams.length}</p>
              <p className="text-[11px] text-muted-foreground/60">Команды</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2">{teamsUnderLoad} под нагрузкой</p>
        </Link>

        <Link href="/team?workload=overload" className="p-4 rounded-xl bg-card border border-border/60 hover:border-destructive/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{overloadedCount}</p>
              <p className="text-[11px] text-muted-foreground/60">Под перегрузкой</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2">требуют внимания</p>
        </Link>

        <Link href="/meetings" className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10">
              <Calendar className="h-4 w-4 text-warning" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">{meetingsToday}</p>
              <p className="text-[11px] text-muted-foreground/60">Встречи за сегодня</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2">{meetingsWithoutFollowup} без follow-up</p>
        </Link>

        <Link href="/reports" className="p-4 rounded-xl bg-card border border-border/60 hover:border-success/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
              <Activity className="h-4 w-4 text-success" />
            </div>
            <div>
              <p className="text-lg font-semibold text-success">Стабильно</p>
              <p className="text-[11px] text-muted-foreground/60">Общий статус</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2">2 зоны риска</p>
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 py-3 rounded-xl bg-card border border-border/60 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
            <Input
              placeholder="Поиск сотрудников..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-8 w-48 text-sm bg-secondary/40 border-border/50"
            />
          </div>

          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger className="h-8 w-32 text-xs bg-secondary/40 border-border/50">
              <SelectValue placeholder="Команда" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все команды</SelectItem>
              <SelectItem value="Продажи">Продажи</SelectItem>
              <SelectItem value="Операции">Операции</SelectItem>
              <SelectItem value="Внедрение">Внедрение</SelectItem>
              <SelectItem value="Маркетинг">Маркетинг</SelectItem>
              <SelectItem value="Финансы">Финансы</SelectItem>
            </SelectContent>
          </Select>

          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="h-8 w-40 text-xs bg-secondary/40 border-border/50">
              <SelectValue placeholder="Роль" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все роли</SelectItem>
              <SelectItem value="Руководитель">Руководитель</SelectItem>
              <SelectItem value="Менеджер">Менеджер</SelectItem>
              <SelectItem value="Специалист">Специалист</SelectItem>
              <SelectItem value="Аналитик">Аналитик</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-8 w-36 text-xs bg-secondary/40 border-border/50">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="active">Активен</SelectItem>
              <SelectItem value="busy">Под нагрузкой</SelectItem>
              <SelectItem value="attention">Требует внимания</SelectItem>
              <SelectItem value="stable">Стабильно</SelectItem>
            </SelectContent>
          </Select>

          <Select value={workloadFilter} onValueChange={setWorkloadFilter}>
            <SelectTrigger className="h-8 w-32 text-xs bg-secondary/40 border-border/50">
              <SelectValue placeholder="Загрузка" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Вся загрузка</SelectItem>
              <SelectItem value="normal">Нормально</SelectItem>
              <SelectItem value="high">Высокая</SelectItem>
              <SelectItem value="overload">Перегрузка</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/40">
          <Button
            variant={viewMode === "cards" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 px-3 text-xs"
            onClick={() => setViewMode("cards")}
          >
            <LayoutGrid className="h-3.5 w-3.5 mr-1.5" />
            Карточки
          </Button>
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 px-3 text-xs"
            onClick={() => setViewMode("list")}
          >
            <List className="h-3.5 w-3.5 mr-1.5" />
            Список
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 min-h-0">
        {/* Main List/Grid */}
        <div className="overflow-auto">
          {viewMode === "structure" ? (
            /* Team Structure View */
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-medium text-foreground/90">Структура команды</h2>
                <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setViewMode("cards")}>
                  Вернуться к списку
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockTeams.map((team) => (
                  <div
                    key={team.id}
                    className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors cursor-pointer"
                    onClick={() => setTeamFilter(team.name)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      {getTeamStatusBadge(team.workloadStatus)}
                    </div>
                    <h3 className="text-sm font-medium text-foreground mb-1">{team.name}</h3>
                    <p className="text-[11px] text-muted-foreground/60 mb-3">Руководитель: {team.leader}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/60">
                        <Users className="h-3.5 w-3.5" />
                        <span>{team.count} сотрудников</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2">
                        Открыть
                        <ChevronRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredEmployees.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/60 mb-4">
                <Users className="h-8 w-8 text-muted-foreground/50" />
              </div>
              {searchQuery || teamFilter !== "all" || roleFilter !== "all" || statusFilter !== "all" || workloadFilter !== "all" ? (
                <>
                  <p className="text-sm font-medium text-foreground/80 mb-1">По вашему запросу сотрудники не найдены</p>
                  <p className="text-[11px] text-muted-foreground/60 mb-4">Попробуйте изменить фильтры или поисковый запрос</p>
                  <Button variant="outline" size="sm" onClick={() => {
                    setSearchQuery("")
                    setTeamFilter("all")
                    setRoleFilter("all")
                    setStatusFilter("all")
                    setWorkloadFilter("all")
                  }}>
                    Сбросить фильтры
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-foreground/80 mb-1">Команда пока не заполнена</p>
                  <p className="text-[11px] text-muted-foreground/60 mb-4">Добавьте сотрудников, чтобы видеть роли, загрузку и рабочий контекст компании</p>
                  <Button size="sm" onClick={() => setShowAddModal(true)}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Добавить сотрудника
                  </Button>
                </>
              )}
            </div>
          ) : viewMode === "cards" ? (
            /* Cards View */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmployee(emp)}
                  className={cn(
                    "p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors cursor-pointer",
                    selectedEmployee?.id === emp.id && "border-primary/50 ring-1 ring-primary/20"
                  )}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-full text-white text-sm font-medium", emp.avatarColor)}>
                      {emp.firstName[0]}{emp.lastName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{emp.firstName} {emp.lastName}</p>
                      <p className="text-[11px] text-muted-foreground/60 truncate">{emp.role}</p>
                    </div>
                    {getStatusBadge(emp.status)}
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="text-[10px] bg-secondary/40 border-border/50">
                      {emp.team}
                    </Badge>
                  </div>

                  <div className="mb-3">
                    {getWorkloadIndicator(emp.workload)}
                  </div>

                  <div className="flex items-center gap-4 text-[11px] text-muted-foreground/60 mb-3">
                    <span className="flex items-center gap-1">
                      <CheckSquare className="h-3 w-3" />
                      {emp.activeTasks} задач
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {emp.meetingsThisWeek} встреч
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/30">
                    <Link 
                      href={`/profile/${emp.id}`} 
                      className="flex items-center gap-1 px-2 py-1.5 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded transition-colors"
                    >
                      <User className="h-3 w-3" />
                      <span>Профиль</span>
                    </Link>
                    <Link 
                      href={`/tasks?assignee=${emp.id}`} 
                      className="flex items-center gap-1 px-2 py-1.5 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded transition-colors"
                    >
                      <CheckSquare className="h-3 w-3" />
                      <span>Задачи</span>
                    </Link>
                    <Link 
                      href="/messages" 
                      className="flex items-center gap-1 px-2 py-1.5 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded transition-colors"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>Написать</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              <div className="grid grid-cols-[1fr_120px_100px_100px_80px_80px_40px] gap-4 px-4 py-2.5 border-b border-border/50 bg-secondary/20 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide">
                <span>Сотрудник</span>
                <span>Команда</span>
                <span>Статус</span>
                <span>Загрузка</span>
                <span>Задачи</span>
                <span>Встречи</span>
                <span></span>
              </div>
              {filteredEmployees.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmployee(emp)}
                  className={cn(
                    "grid grid-cols-[1fr_120px_100px_100px_80px_80px_40px] gap-4 px-4 py-3 border-b border-border/30 last:border-b-0 hover:bg-secondary/40 transition-colors cursor-pointer items-center",
                    selectedEmployee?.id === emp.id && "bg-secondary/60"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("flex h-8 w-8 items-center justify-center rounded-full text-white text-xs font-medium", emp.avatarColor)}>
                      {emp.firstName[0]}{emp.lastName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{emp.firstName} {emp.lastName}</p>
                      <p className="text-[11px] text-muted-foreground/60">{emp.role}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{emp.team}</span>
                  {getStatusBadge(emp.status)}
                  {getWorkloadIndicator(emp.workload)}
                  <span className="text-xs text-muted-foreground">{emp.activeTasks}</span>
                  <span className="text-xs text-muted-foreground">{emp.meetingsThisWeek}</span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/profile/${emp.id}`}>
                          <User className="h-4 w-4 mr-2" />
                          Открыть профиль
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/tasks?assignee=${emp.id}`}>
                          <CheckSquare className="h-4 w-4 mr-2" />
                          Посмотреть задачи
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/meetings?participant=${emp.id}`}>
                          <Calendar className="h-4 w-4 mr-2" />
                          Посмотреть встречи
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/messages">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Написать сообщение
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="hidden xl:block space-y-4">
          {selectedEmployee ? (
            /* Selected Employee Details */
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h3 className="text-sm font-medium text-foreground">Детали сотрудника</h3>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSelectedEmployee(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-4 space-y-4">
                {/* Basic Info */}
                <div className="flex items-start gap-3">
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-full text-white text-base font-medium", selectedEmployee.avatarColor)}>
                    {selectedEmployee.firstName[0]}{selectedEmployee.lastName[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{selectedEmployee.firstName} {selectedEmployee.lastName}</p>
                    <p className="text-[11px] text-muted-foreground/60">{selectedEmployee.role}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-[10px] bg-secondary/40 border-border/50">
                        {selectedEmployee.team}
                      </Badge>
                      {getStatusBadge(selectedEmployee.status)}
                    </div>
                  </div>
                </div>

                {selectedEmployee.description && (
                  <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
                    {selectedEmployee.description}
                  </p>
                )}

                {/* Workload Section */}
                <div className="pt-3 border-t border-border/30">
                  <p className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide mb-2">Рабочая нагрузка</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground/60">Активных задач</span>
                      <span className="font-medium text-foreground">{selectedEmployee.activeTasks}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground/60">Встреч на неделе</span>
                      <span className="font-medium text-foreground">{selectedEmployee.meetingsThisWeek}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground/60">Связанных документов</span>
                      <span className="font-medium text-foreground">{selectedEmployee.linkedDocs || 0}</span>
                    </div>
                    <div className="mt-2">
                      {getWorkloadIndicator(selectedEmployee.workload)}
                    </div>
                  </div>
                </div>

                {/* Upcoming Meetings */}
                {selectedEmployee.upcomingMeetings && selectedEmployee.upcomingMeetings.length > 0 && (
                  <div className="pt-3 border-t border-border/30">
                    <p className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide mb-2">Ближайшие встречи</p>
                    <div className="space-y-2">
                      {selectedEmployee.upcomingMeetings.map((meeting, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <Calendar className="h-3 w-3 text-muted-foreground/50" />
                          <span className="flex-1 text-foreground/80 truncate">{meeting.title}</span>
                          <span className="text-muted-foreground/50">{meeting.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Signals */}
                {selectedEmployee.signals && selectedEmployee.signals.length > 0 && (
                  <div className="pt-3 border-t border-border/30">
                    <p className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide mb-2">Сигналы и рекомендации</p>
                    <div className="space-y-2">
                      {selectedEmployee.signals.map((signal, i) => (
                        <div key={i} className="flex items-start gap-2 text-[11px]">
                          <AlertTriangle className="h-3 w-3 text-warning mt-0.5 shrink-0" />
                          <span className="text-muted-foreground/70">{signal}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Recommendation */}
                <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                    <span className="text-[11px] font-medium text-purple-300">Рекомендация AI</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground/70 leading-relaxed mb-2">
                    Рекомендуется проверить распределение задач по сотруднику и назначить follow-up по клиентской встрече.
                  </p>
                  <Button variant="outline" size="sm" className="h-7 text-[10px] w-full border-purple-500/30 hover:bg-purple-500/10" asChild>
                    <Link href={`/tasks?assignee=${selectedEmployee.id}`}>
                      Открыть задачи
                    </Link>
                  </Button>
                </div>

                {/* Quick Actions */}
                <div className="pt-3 border-t border-border/30">
                  <p className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide mb-2">Быстрые действия</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-[10px]" asChild>
                      <Link href={`/profile/${selectedEmployee.id}`}>
                        <User className="h-3 w-3 mr-1" />
                        Открыть профиль
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-[10px]" asChild>
                      <Link href={`/tasks?assignee=${selectedEmployee.id}`}>
                        <CheckSquare className="h-3 w-3 mr-1" />
                        Посмотреть задачи
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-[10px]" asChild>
                      <Link href="/messages">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Написать сообщение
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-[10px]" asChild>
                      <Link href="/reports">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Открыть отчеты
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Team Summary (no selection) */
            <>
              <div className="rounded-xl bg-card border border-border/60 p-4">
                <h3 className="text-sm font-medium text-foreground mb-3">Командная сводка</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground/60">Самая загруженная команда</span>
                    <span className="font-medium text-warning">Продажи</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground/60">Самый стабильный блок</span>
                    <span className="font-medium text-success">Операции</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground/60">Сотрудников под нагрузкой</span>
                    <span className="font-medium text-foreground">{overloadedCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground/60">Встреч без follow-up</span>
                    <span className="font-medium text-foreground">{meetingsWithoutFollowup}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="h-8 text-xs w-full mt-4" asChild>
                  <Link href="/reports">
                    <BarChart3 className="h-3.5 w-3.5 mr-1.5" />
                    Открыть отчеты
                  </Link>
                </Button>
              </div>

              {/* AI Recommendations */}
              <div className="rounded-xl bg-purple-500/5 border border-purple-500/20 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-purple-400" />
                  <span className="text-sm font-medium text-purple-300">Рекомендации AI</span>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
                    В команде Продажи выявлена перегрузка у 2 сотрудников. Рекомендуется перераспределить задачи.
                  </p>
                  <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
                    2 встречи за сегодня не имеют назначенных follow-up действий.
                  </p>
                </div>
                <Button variant="outline" size="sm" className="h-7 text-[10px] w-full mt-3 border-purple-500/30 hover:bg-purple-500/10" asChild>
                  <Link href="/tasks/company">
                    Посмотреть задачи
                  </Link>
                </Button>
              </div>

              {/* Quick Access */}
              <div className="rounded-xl bg-card border border-border/60 p-4">
                <h3 className="text-sm font-medium text-foreground mb-3">Быстрый доступ</h3>
                <div className="space-y-2">
                  <Button variant="ghost" size="sm" className="h-8 text-xs w-full justify-start" asChild>
                    <Link href="/team?workload=overload">
                      <AlertTriangle className="h-3.5 w-3.5 mr-2 text-destructive" />
                      Сотрудники под перегрузкой
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs w-full justify-start" asChild>
                    <Link href="/meetings">
                      <Calendar className="h-3.5 w-3.5 mr-2 text-warning" />
                      Встречи без follow-up
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs w-full justify-start" asChild>
                    <Link href="/tasks/company">
                      <TrendingUp className="h-3.5 w-3.5 mr-2 text-primary" />
                      Задачи компании
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add Employee Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Добавить сотрудника</DialogTitle>
            <DialogDescription>
              Заполните информацию о новом сотруднике
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-xs">Имя</Label>
                <Input id="firstName" placeholder="Иван" className="h-9 text-sm" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-xs">Фамилия</Label>
                <Input id="lastName" placeholder="Петров" className="h-9 text-sm" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs">Email</Label>
              <Input id="email" type="email" placeholder="i.petrov@company.ru" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="position" className="text-xs">Должность</Label>
              <Input id="position" placeholder="Менеджер по продажам" className="h-9 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs">Роль</Label>
                <Select defaultValue="employee">
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Сотрудник</SelectItem>
                    <SelectItem value="manager">Руков��дитель команды</SelectItem>
                    <SelectItem value="head">Руководитель функции</SelectItem>
                    <SelectItem value="admin">Администратор</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Команда</Label>
                <Select>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Продажи</SelectItem>
                    <SelectItem value="ops">Операции</SelectItem>
                    <SelectItem value="impl">Внедрение</SelectItem>
                    <SelectItem value="marketing">Маркетинг</SelectItem>
                    <SelectItem value="finance">Финансы</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Статус</Label>
              <Select defaultValue="active">
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Активен</SelectItem>
                  <SelectItem value="invited">Приглашен</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Отмена</Button>
            <Button onClick={() => setShowAddModal(false)}>Добавить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
