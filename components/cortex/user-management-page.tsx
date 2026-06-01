"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  UserPlus,
  Mail,
  Download,
  Filter,
  ChevronDown,
  MoreHorizontal,
  Clock,
  User,
  Shield,
  Crown,
  Users,
  UserCog,
  Eye,
  Key,
  Power,
  Trash2,
  X,
  Check,
  AlertTriangle,
  Settings,
  FileText,
  Calendar,
  MessageSquare,
  BarChart3,
  CheckSquare,
  LayoutDashboard,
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
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

// Types
type UserRole = "employee" | "manager" | "ceo" | "admin" | "guest"
type UserStatus = "active" | "invited" | "disabled"
type AccessLevel = "none" | "view" | "full"

interface UserData {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  team: string
  status: UserStatus
  lastActive: string
  avatarColor: string
}

interface AccessPermission {
  key: string
  label: string
  level: AccessLevel
}

// Mock data
const mockUsers: UserData[] = [
  {
    id: "1",
    firstName: "Алексей",
    lastName: "Иванов",
    email: "a.ivanov@company.ru",
    role: "ceo",
    team: "Руководство",
    status: "active",
    lastActive: "Сегодня, 14:32",
    avatarColor: "bg-primary",
  },
  {
    id: "2",
    firstName: "Мария",
    lastName: "Петрова",
    email: "m.petrova@company.ru",
    role: "manager",
    team: "Продажи",
    status: "active",
    lastActive: "Сегодня, 11:45",
    avatarColor: "bg-success",
  },
  {
    id: "3",
    firstName: "Ирина",
    lastName: "Васильева",
    email: "i.vasileva@company.ru",
    role: "employee",
    team: "Операции",
    status: "active",
    lastActive: "Вчера, 18:20",
    avatarColor: "bg-warning",
  },
  {
    id: "4",
    firstName: "Павел",
    lastName: "Соколов",
    email: "p.sokolov@company.ru",
    role: "admin",
    team: "IT",
    status: "active",
    lastActive: "Сегодня, 09:15",
    avatarColor: "bg-purple-500",
  },
  {
    id: "5",
    firstName: "Дмитрий",
    lastName: "Суслов",
    email: "d.suslov@company.ru",
    role: "employee",
    team: "Внедрение",
    status: "invited",
    lastActive: "—",
    avatarColor: "bg-cyan-500",
  },
  {
    id: "6",
    firstName: "Елена",
    lastName: "Козлова",
    email: "e.kozlova@company.ru",
    role: "manager",
    team: "Маркетинг",
    status: "active",
    lastActive: "Сегодня, 13:10",
    avatarColor: "bg-pink-500",
  },
  {
    id: "7",
    firstName: "Сергей",
    lastName: "Морозов",
    email: "s.morozov@company.ru",
    role: "employee",
    team: "Финансы",
    status: "disabled",
    lastActive: "14 дней назад",
    avatarColor: "bg-slate-500",
  },
  {
    id: "8",
    firstName: "Анна",
    lastName: "Новикова",
    email: "a.novikova@company.ru",
    role: "guest",
    team: "Партнеры",
    status: "active",
    lastActive: "3 дня назад",
    avatarColor: "bg-orange-500",
  },
]

const ROLE_LABELS: Record<UserRole, string> = {
  employee: "Сотрудник",
  manager: "Руководитель",
  ceo: "CEO / Owner",
  admin: "Администратор",
  guest: "Гость",
}

const ROLE_ICONS: Record<UserRole, typeof User> = {
  employee: User,
  manager: Users,
  ceo: Crown,
  admin: Shield,
  guest: Eye,
}

const STATUS_LABELS: Record<UserStatus, string> = {
  active: "Активен",
  invited: "Приглашен",
  disabled: "Отключен",
}

const TEAMS = ["Все команды", "Руководство", "Продажи", "Операции", "Внедрение", "Маркетинг", "Финансы", "IT", "Партнеры"]

const ACCESS_CATEGORIES = [
  { key: "tasks", label: "Задачи", icon: CheckSquare },
  { key: "meetings", label: "Встречи", icon: Calendar },
  { key: "messages", label: "Сообщения", icon: MessageSquare },
  { key: "documents", label: "Документы", icon: FileText },
  { key: "reports", label: "Отчеты", icon: BarChart3 },
  { key: "team", label: "Команда", icon: Users },
  { key: "settings", label: "Настройки", icon: Settings },
  { key: "admin", label: "Администрирование", icon: Shield },
  { key: "ceo", label: "CEO Dashboard", icon: LayoutDashboard },
]

const ACCESS_LEVELS: Record<AccessLevel, string> = {
  none: "Нет доступа",
  view: "Только просмотр",
  full: "Полный доступ",
}

// Helpers
function getRoleBadge(role: UserRole) {
  const RoleIcon = ROLE_ICONS[role]
  const styles: Record<UserRole, string> = {
    employee: "bg-secondary/60 text-foreground/80",
    manager: "bg-primary/15 text-primary",
    ceo: "bg-warning/15 text-warning",
    admin: "bg-purple-500/15 text-purple-400",
    guest: "bg-muted text-muted-foreground",
  }
  
  return (
    <span className={cn("inline-flex items-center gap-1.5 h-6 px-2 text-[11px] font-medium rounded", styles[role])}>
      <RoleIcon className="h-3 w-3" />
      {ROLE_LABELS[role]}
    </span>
  )
}

function getStatusBadge(status: UserStatus) {
  const styles: Record<UserStatus, string> = {
    active: "bg-success/15 text-success",
    invited: "bg-primary/15 text-primary",
    disabled: "bg-muted text-muted-foreground",
  }
  
  return (
    <span className={cn("inline-flex items-center h-5 px-2 text-[10px] font-medium rounded", styles[status])}>
      {status === "active" && <span className="h-1.5 w-1.5 rounded-full bg-success mr-1.5" />}
      {STATUS_LABELS[status]}
    </span>
  )
}

function getDefaultAccess(role: UserRole): Record<string, AccessLevel> {
  const base: Record<string, AccessLevel> = {
    tasks: "full",
    meetings: "full",
    messages: "full",
    documents: "view",
    reports: "none",
    team: "view",
    settings: "none",
    admin: "none",
    ceo: "none",
  }
  
  if (role === "manager") {
    return { ...base, documents: "full", reports: "full", team: "full" }
  }
  if (role === "admin") {
    return { ...base, documents: "full", reports: "full", team: "full", settings: "full", admin: "full" }
  }
  if (role === "ceo") {
    return { tasks: "full", meetings: "full", messages: "full", documents: "full", reports: "full", team: "full", settings: "full", admin: "full", ceo: "full" }
  }
  if (role === "guest") {
    return { tasks: "view", meetings: "view", messages: "none", documents: "view", reports: "none", team: "none", settings: "none", admin: "none", ceo: "none" }
  }
  
  return base
}

export function UserManagementPage() {
  const [users] = useState<UserData[]>(mockUsers)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [teamFilter, setTeamFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("newest")
  
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [showRoleModal, setShowRoleModal] = useState(false)
  const [showAccessModal, setShowAccessModal] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)
  const [showDeactivateModal, setShowDeactivateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "employee" as UserRole,
    team: "",
    sendInvite: true,
  })
  
  const [inviteData, setInviteData] = useState({
    email: "",
    role: "employee" as UserRole,
    team: "",
    comment: "",
  })
  
  const [editRole, setEditRole] = useState<UserRole>("employee")
  const [userAccess, setUserAccess] = useState<Record<string, AccessLevel>>({})
  
  // Filter users
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      searchQuery === "" ||
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    const matchesTeam = teamFilter === "all" || teamFilter === "Все команды" || user.team === teamFilter
    return matchesSearch && matchesRole && matchesStatus && matchesTeam
  })
  
  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === "name") return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`)
    if (sortBy === "role") return ROLE_LABELS[a.role].localeCompare(ROLE_LABELS[b.role])
    if (sortBy === "status") return STATUS_LABELS[a.status].localeCompare(STATUS_LABELS[b.status])
    return 0 // newest - keep original order
  })
  
  // Stats
  const stats = {
    active: users.filter((u) => u.status === "active").length,
    invited: users.filter((u) => u.status === "invited").length,
    disabled: users.filter((u) => u.status === "disabled").length,
    admins: users.filter((u) => u.role === "admin").length,
    managers: users.filter((u) => u.role === "manager").length,
  }
  
  const openUserDetails = (user: UserData) => {
    setSelectedUser(user)
    setUserAccess(getDefaultAccess(user.role))
  }
  
  const openRoleModal = (user: UserData) => {
    setSelectedUser(user)
    setEditRole(user.role)
    setShowRoleModal(true)
  }
  
  const openAccessModal = (user: UserData) => {
    setSelectedUser(user)
    setUserAccess(getDefaultAccess(user.role))
    setShowAccessModal(true)
  }
  
  const openResetModal = (user: UserData) => {
    setSelectedUser(user)
    setShowResetModal(true)
  }
  
  const openDeactivateModal = (user: UserData) => {
    setSelectedUser(user)
    setShowDeactivateModal(true)
  }
  
  const openDeleteModal = (user: UserData) => {
    setSelectedUser(user)
    setShowDeleteModal(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <Link href="/admin" className="hover:text-foreground transition-colors">Администрирование</Link>
            <span>/</span>
            <span>Управление пользователями</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Управление пользователями</h1>
          <p className="text-sm text-muted-foreground/70">
            Пользователи, роли, доступы и статусы рабочего пространства
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline" size="sm" className="h-9" onClick={() => setShowInviteModal(true)}>
            <Mail className="h-4 w-4 mr-2" />
            Пригласить
          </Button>
          <Button size="sm" className="h-9 bg-primary hover:bg-primary/90" onClick={() => setShowAddModal(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Добавить пользователя
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl bg-card border border-border/60">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
          <Input
            placeholder="Поиск пользователей..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-secondary/40 border-border/50"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9">
                <Filter className="h-3.5 w-3.5 mr-2" />
                Роль
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setRoleFilter("all")}>Все роли</DropdownMenuItem>
              <DropdownMenuSeparator />
              {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
                <DropdownMenuItem key={role} onClick={() => setRoleFilter(role)}>
                  {ROLE_LABELS[role]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9">
                Статус
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setStatusFilter("all")}>Все статусы</DropdownMenuItem>
              <DropdownMenuSeparator />
              {(Object.keys(STATUS_LABELS) as UserStatus[]).map((status) => (
                <DropdownMenuItem key={status} onClick={() => setStatusFilter(status)}>
                  {STATUS_LABELS[status]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9">
                Команда
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {TEAMS.map((team) => (
                <DropdownMenuItem key={team} onClick={() => setTeamFilter(team)}>
                  {team}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9">
                Сортировка
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSortBy("newest")}>Сначала новые</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("name")}>По имени</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("role")}>По роли</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("status")}>По статусу</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* User List */}
        <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[1fr_120px_120px_100px_140px_60px] gap-4 px-5 py-3 bg-secondary/30 border-b border-border/50 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide">
            <span>Пользователь</span>
            <span>Роль</span>
            <span>Команда</span>
            <span>Статус</span>
            <span>Последняя активность</span>
            <span></span>
          </div>
          
          {/* User Rows */}
          {sortedUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <Users className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm font-medium text-foreground/80 mb-1">
                {searchQuery || roleFilter !== "all" || statusFilter !== "all" || teamFilter !== "all"
                  ? "По вашему запросу пользователи не найдены"
                  : "Пользователи не найдены"}
              </p>
              <p className="text-xs text-muted-foreground/60 mb-4">
                {searchQuery || roleFilter !== "all" || statusFilter !== "all" || teamFilter !== "all"
                  ? "Попробуйте изменить фильтры или запрос"
                  : "Добавьте первого пользователя или отправьте приглашение"}
              </p>
              {!searchQuery && roleFilter === "all" && statusFilter === "all" && teamFilter === "all" && (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowInviteModal(true)}>
                    <Mail className="h-4 w-4 mr-2" />
                    Пригласить
                  </Button>
                  <Button size="sm" onClick={() => setShowAddModal(true)}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Добавить пользователя
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              {sortedUsers.map((user) => {
                const initials = `${user.firstName[0]}${user.lastName[0]}`
                const isSelected = selectedUser?.id === user.id
                
                return (
                  <div
                    key={user.id}
                    onClick={() => openUserDetails(user)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && openUserDetails(user)}
                    className={cn(
                      "grid grid-cols-1 md:grid-cols-[1fr_120px_120px_100px_140px_60px] gap-2 md:gap-4 px-5 py-4 hover:bg-secondary/40 transition-colors cursor-pointer",
                      isSelected && "bg-secondary/50"
                    )}
                  >
                    {/* User Info */}
                    <div className="flex items-center gap-3">
                      <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-medium text-white shrink-0", user.avatarColor)}>
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-foreground/90 truncate">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-[11px] text-muted-foreground/60 truncate">{user.email}</p>
                      </div>
                    </div>
                    
                    {/* Role */}
                    <div className="flex items-center">
                      {getRoleBadge(user.role)}
                    </div>
                    
                    {/* Team */}
                    <div className="flex items-center">
                      <span className="text-[12px] text-muted-foreground/70">{user.team}</span>
                    </div>
                    
                    {/* Status */}
                    <div className="flex items-center">
                      {getStatusBadge(user.status)}
                    </div>
                    
                    {/* Last Active */}
                    <div className="flex items-center">
                      <span className="text-[11px] text-muted-foreground/60 flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        {user.lastActive}
                      </span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href="/profile">
                              <Eye className="h-4 w-4 mr-2" />
                              Открыть профиль
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openRoleModal(user)}>
                            <UserCog className="h-4 w-4 mr-2" />
                            Изменить роль
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openAccessModal(user)}>
                            <Shield className="h-4 w-4 mr-2" />
                            Изменить доступ
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => openResetModal(user)}>
                            <Key className="h-4 w-4 mr-2" />
                            Сбросить пароль
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openDeactivateModal(user)} className="text-warning">
                            <Power className="h-4 w-4 mr-2" />
                            Отключить
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openDeleteModal(user)} className="text-destructive">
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

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Stats Panel */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <h3 className="text-[15px] font-semibold text-foreground mb-4">Сводка по доступам</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground/70">Активных пользователей</span>
                <span className="text-[13px] font-medium text-success">{stats.active}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground/70">Приглашены</span>
                <span className="text-[13px] font-medium text-primary">{stats.invited}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground/70">Администраторов</span>
                <span className="text-[13px] font-medium text-foreground/80">{stats.admins}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground/70">Руководителей</span>
                <span className="text-[13px] font-medium text-foreground/80">{stats.managers}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-muted-foreground/70">Отключено</span>
                <span className="text-[13px] font-medium text-muted-foreground">{stats.disabled}</span>
              </div>
            </div>
          </div>
          
          {/* Recommendation */}
          <div className="rounded-xl bg-warning/5 border border-warning/20 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/15 shrink-0">
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-foreground/90 mb-1">Рекомендация</p>
                <p className="text-[12px] text-muted-foreground/70 mb-3">
                  Проверьте пользователей без активности за последние 14 дней
                </p>
                <Button variant="outline" size="sm" className="h-7 text-xs">
                  Открыть список
                </Button>
              </div>
            </div>
          </div>
          
          {/* Selected User Details */}
          {selectedUser && (
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-[15px] font-semibold text-foreground">Детали пользователя</h3>
                <Button variant="ghost" size="icon" className="h-7 w-7 -mr-2 -mt-1" onClick={() => setSelectedUser(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/40">
                <div className={cn("flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-medium text-white", selectedUser.avatarColor)}>
                  {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                </div>
                <div>
                  <p className="text-[14px] font-medium text-foreground/90">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </p>
                  <p className="text-[12px] text-muted-foreground/60">{selectedUser.email}</p>
                </div>
              </div>
              
              {/* Info */}
              <div className="space-y-3 mb-4">
                <p className="text-[11px] font-medium text-muted-foreground/50 uppercase tracking-wide">Основная информация</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground/70">Роль</span>
                    {getRoleBadge(selectedUser.role)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground/70">Команда</span>
                    <span className="text-[12px] text-foreground/80">{selectedUser.team}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground/70">Статус</span>
                    {getStatusBadge(selectedUser.status)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted-foreground/70">Активность</span>
                    <span className="text-[12px] text-muted-foreground/60">{selectedUser.lastActive}</span>
                  </div>
                </div>
              </div>
              
              {/* Quick Actions */}
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-muted-foreground/50 uppercase tracking-wide">Быстрые действия</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="h-8 text-xs justify-start" onClick={() => openRoleModal(selectedUser)}>
                    <UserCog className="h-3.5 w-3.5 mr-1.5" />
                    Изменить роль
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs justify-start" onClick={() => openAccessModal(selectedUser)}>
                    <Shield className="h-3.5 w-3.5 mr-1.5" />
                    Изменить доступ
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs justify-start" onClick={() => openResetModal(selectedUser)}>
                    <Key className="h-3.5 w-3.5 mr-1.5" />
                    Сбросить пароль
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs justify-start" asChild>
                    <Link href="/profile">
                      <Eye className="h-3.5 w-3.5 mr-1.5" />
                      Открыть профиль
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Добавить пользователя</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-xs">Имя</Label>
                <Input
                  value={newUser.firstName}
                  onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                  placeholder="Введите имя"
                  className="h-9"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Фамилия</Label>
                <Input
                  value={newUser.lastName}
                  onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                  placeholder="Введите фамилию"
                  className="h-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Email</Label>
              <Input
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                placeholder="user@company.ru"
                className="h-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-xs">Роль</Label>
                <Select value={newUser.role} onValueChange={(v) => setNewUser({ ...newUser, role: v as UserRole })}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
                      <SelectItem key={role} value={role}>{ROLE_LABELS[role]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Команда</Label>
                <Select value={newUser.team} onValueChange={(v) => setNewUser({ ...newUser, team: v })}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="Выберите..." />
                  </SelectTrigger>
                  <SelectContent>
                    {TEAMS.filter((t) => t !== "Все команды").map((team) => (
                      <SelectItem key={team} value={team}>{team}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/40">
              <div>
                <p className="text-[13px] font-medium text-foreground/90">Отправить приглашение</p>
                <p className="text-[11px] text-muted-foreground/60">Пользователь получит email с инструкцией</p>
              </div>
              <Switch checked={newUser.sendInvite} onCheckedChange={(v) => setNewUser({ ...newUser, sendInvite: v })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Отмена</Button>
            <Button onClick={() => setShowAddModal(false)}>Добавить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Invite Modal */}
      <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
        <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Пригласить пользователя</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-xs">Email</Label>
              <Input
                type="email"
                value={inviteData.email}
                onChange={(e) => setInviteData({ ...inviteData, email: e.target.value })}
                placeholder="user@company.ru"
                className="h-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-xs">Роль</Label>
                <Select value={inviteData.role} onValueChange={(v) => setInviteData({ ...inviteData, role: v as UserRole })}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
                      <SelectItem key={role} value={role}>{ROLE_LABELS[role]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Команда</Label>
                <Select value={inviteData.team} onValueChange={(v) => setInviteData({ ...inviteData, team: v })}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="Выберите..." />
                  </SelectTrigger>
                  <SelectContent>
                    {TEAMS.filter((t) => t !== "Все команды").map((team) => (
                      <SelectItem key={team} value={team}>{team}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Комментарий (опционально)</Label>
              <Textarea
                value={inviteData.comment}
                onChange={(e) => setInviteData({ ...inviteData, comment: e.target.value })}
                placeholder="Добавьте комментарий к приглашению..."
                className="min-h-[80px] resize-none"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInviteModal(false)}>Отмена</Button>
            <Button onClick={() => setShowInviteModal(false)}>
              <Mail className="h-4 w-4 mr-2" />
              Отправить приглашение
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Change Role Modal */}
      <Dialog open={showRoleModal} onOpenChange={setShowRoleModal}>
        <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Изменить роль</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/40">
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-medium text-white", selectedUser.avatarColor)}>
                  {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-foreground/90">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </p>
                  <p className="text-[11px] text-muted-foreground/60">{selectedUser.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Текущая роль</Label>
                <div className="p-3 rounded-lg bg-secondary/30">
                  {getRoleBadge(selectedUser.role)}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Новая роль</Label>
                <Select value={editRole} onValueChange={(v) => setEditRole(v as UserRole)}>
                  <SelectTrigger className="h-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
                      <SelectItem key={role} value={role}>{ROLE_LABELS[role]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleModal(false)}>Отмена</Button>
            <Button onClick={() => setShowRoleModal(false)}>Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Access Modal */}
      <Dialog open={showAccessModal} onOpenChange={setShowAccessModal}>
        <DialogContent className="sm:max-w-lg" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Доступы пользователя</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/40">
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-medium text-white", selectedUser.avatarColor)}>
                  {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-foreground/90">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {getRoleBadge(selectedUser.role)}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                {ACCESS_CATEGORIES.map((cat) => {
                  const Icon = cat.icon
                  const level = userAccess[cat.key] || "none"
                  return (
                    <div key={cat.key} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/60">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <span className="text-[13px] font-medium text-foreground/90">{cat.label}</span>
                      </div>
                      <Select
                        value={level}
                        onValueChange={(v) => setUserAccess({ ...userAccess, [cat.key]: v as AccessLevel })}
                      >
                        <SelectTrigger className="w-[150px] h-8 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(ACCESS_LEVELS) as AccessLevel[]).map((lvl) => (
                            <SelectItem key={lvl} value={lvl}>{ACCESS_LEVELS[lvl]}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAccessModal(false)}>Отмена</Button>
            <Button onClick={() => setShowAccessModal(false)}>Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reset Password Modal */}
      <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
        <DialogContent className="sm:max-w-sm" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Сбросить пароль</DialogTitle>
            <DialogDescription>
              Сбросить пароль пользователю {selectedUser?.firstName} {selectedUser?.lastName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-[13px] text-muted-foreground/70">
              Пользователь получит email с инструкцией для создания нового пароля.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResetModal(false)}>Отмена</Button>
            <Button onClick={() => setShowResetModal(false)}>
              <Key className="h-4 w-4 mr-2" />
              Сбросить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Deactivate Modal */}
      <Dialog open={showDeactivateModal} onOpenChange={setShowDeactivateModal}>
        <DialogContent className="sm:max-w-sm" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Отключить пользователя</DialogTitle>
            <DialogDescription>
              Отключить пользователя {selectedUser?.firstName} {selectedUser?.lastName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-[13px] text-muted-foreground/70">
              Пользователь потеряет доступ к рабочему пространству, но останется в системе.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeactivateModal(false)}>Отмена</Button>
            <Button variant="destructive" onClick={() => setShowDeactivateModal(false)}>
              <Power className="h-4 w-4 mr-2" />
              Отключить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-sm" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Удалить пользователя</DialogTitle>
            <DialogDescription>
              Удалить пользователя {selectedUser?.firstName} {selectedUser?.lastName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-[13px] text-destructive/80">
              Это действие нельзя отменить. Все данные пользователя будут удалены.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Отмена</Button>
            <Button variant="destructive" onClick={() => setShowDeleteModal(false)}>
              <Trash2 className="h-4 w-4 mr-2" />
              Удалить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
