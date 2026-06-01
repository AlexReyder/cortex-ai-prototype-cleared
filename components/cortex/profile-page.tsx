"use client"

import { useState } from "react"
import Link from "next/link"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  Briefcase,
  Clock,
  CheckSquare,
  Calendar,
  FileText,
  Settings,
  Edit3,
  Sparkles,
  Bell,
  MessageSquare,
  ChevronRight,
  X,
  Check,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import { cn } from "@/lib/utils"

// Profile data
const profileData = {
  firstName: "Дмитрий",
  lastName: "Суслов",
  email: "d.suslov@cortex.ai",
  phone: "+7 (999) 123-45-67",
  role: "Руководитель команды",
  team: "Продажи",
  location: "Москва",
  workFormat: "Гибрид",
  status: "active" as const,
  description: "Отвечает за операционное управление командой, контроль задач и встречи с клиентами.",
  responsibility: "Координация работы команды продаж, контроль исполнения задач и подготовка материалов для клиентов.",
  direction: "B2B продажи",
  taskType: "Операционные",
  avatarColor: "bg-primary",
}

const workPreferences = {
  communicationFormat: "Чат",
  reminders: true,
  aiTaskHelp: true,
  aiMeetingSummary: true,
  notifications: "Важные и рабочие",
}

const skills = [
  "Продажи",
  "Коммерческие предложения",
  "Клиентские встречи",
  "Согласование документов",
  "Контроль дедлайнов",
]

const activityStats = {
  lastLogin: "сегодня, 10:42",
  activeTasks: 12,
  meetingsThisWeek: 4,
  documentsInProgress: 3,
}

export function ProfilePage() {
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editForm, setEditForm] = useState({
    firstName: profileData.firstName,
    lastName: profileData.lastName,
    email: profileData.email,
    phone: profileData.phone,
    role: profileData.role,
    team: profileData.team,
    location: profileData.location,
    workFormat: profileData.workFormat,
    description: profileData.description,
  })

  const profileCompleteness = 80

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Page Header */}
      <div className="px-6 py-4 border-b border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground/70 mb-1">Профиль</p>
            <h1 className="text-xl font-semibold text-foreground">Профиль</h1>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Информация о пользователе, роли, рабочих предпочтениях и настройках
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setEditModalOpen(true)}>
              <Edit3 className="h-4 w-4 mr-2" />
              Редактировать профиль
            </Button>
            <Button size="sm" asChild>
              <Link href="/profile/setup">
                <Settings className="h-4 w-4 mr-2" />
                Настройка профиля
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
          {/* Left Column - Main Content */}
          <div className="space-y-6">
            {/* Profile Summary Block */}
            <div className="rounded-xl bg-card border border-border/60 p-6">
              <div className="flex items-start gap-5">
                {/* Avatar */}
                <div className={cn(
                  "h-20 w-20 rounded-full flex items-center justify-center text-2xl font-semibold text-primary-foreground shrink-0",
                  profileData.avatarColor
                )}>
                  {profileData.firstName[0]}{profileData.lastName[0]}
                </div>
                
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-semibold text-foreground">
                      {profileData.firstName} {profileData.lastName}
                    </h2>
                    <Badge variant="outline" className="bg-success/15 text-success border-success/30 text-xs">
                      Активен
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {profileData.role} · {profileData.team}
                  </p>
                  <p className="text-[13px] text-foreground/80 leading-relaxed mb-4">
                    {profileData.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground/70">
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-4 w-4" />
                      {profileData.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Building2 className="h-4 w-4" />
                      {profileData.team}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Information Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Card 1 - Basic Info */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  Основная информация
                </h3>
                <div className="space-y-3">
                  <InfoRow label="Имя" value={profileData.firstName} />
                  <InfoRow label="Фамилия" value={profileData.lastName} />
                  <InfoRow label="Email" value={profileData.email} />
                  <InfoRow label="Должность" value={profileData.role} />
                  <InfoRow label="Команда" value={profileData.team} />
                  <InfoRow label="Роль" value="Руководитель" />
                </div>
              </div>

              {/* Card 2 - Contacts */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  Контакты
                </h3>
                <div className="space-y-3">
                  <InfoRow label="Email" value={profileData.email} />
                  <InfoRow label="Телефон" value={profileData.phone} />
                  <InfoRow label="Рабочий формат" value={profileData.workFormat} />
                  <InfoRow label="Локация" value={profileData.location} />
                </div>
              </div>

              {/* Card 3 - Work Profile */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  Рабочий профиль
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] text-muted-foreground/60 uppercase tracking-wide mb-1">
                      Основная зона ответственности
                    </p>
                    <p className="text-[13px] text-foreground/90 leading-relaxed">
                      {profileData.responsibility}
                    </p>
                  </div>
                  <InfoRow label="Формат работы" value={profileData.workFormat} />
                  <InfoRow label="Направление" value={profileData.direction} />
                  <InfoRow label="Тип задач" value={profileData.taskType} />
                </div>
              </div>

              {/* Card 4 - Work Preferences */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <Settings className="h-4 w-4 text-primary" />
                  Предпочтения в работе
                </h3>
                <div className="space-y-3">
                  <PreferenceRow 
                    label="Формат коммуникации" 
                    value={workPreferences.communicationFormat} 
                  />
                  <PreferenceRow 
                    label="Напоминания" 
                    enabled={workPreferences.reminders} 
                  />
                  <PreferenceRow 
                    label="AI-помощь по задачам" 
                    enabled={workPreferences.aiTaskHelp} 
                  />
                  <PreferenceRow 
                    label="AI-summary по встречам" 
                    enabled={workPreferences.aiMeetingSummary} 
                  />
                  <PreferenceRow 
                    label="Уведомления" 
                    value={workPreferences.notifications} 
                  />
                </div>
              </div>

              {/* Card 5 - Skills & Context */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Контекст и специализация
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="bg-secondary/60 text-foreground/80 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Card 6 - Activity */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  Активность
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ActivityStat 
                    icon={Clock} 
                    label="Последний вход" 
                    value={activityStats.lastLogin} 
                  />
                  <ActivityStat 
                    icon={CheckSquare} 
                    label="Активных задач" 
                    value={activityStats.activeTasks.toString()} 
                  />
                  <ActivityStat 
                    icon={Calendar} 
                    label="Встреч на неделе" 
                    value={activityStats.meetingsThisWeek.toString()} 
                  />
                  <ActivityStat 
                    icon={FileText} 
                    label="Документов в работе" 
                    value={activityStats.documentsInProgress.toString()} 
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-medium text-foreground mb-4">
                Быстрые действия
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditModalOpen(true)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Редактировать профиль
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/profile/setup">
                    <Settings className="h-4 w-4 mr-2" />
                    Пройти настройку профиля
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/settings">
                    <Bell className="h-4 w-4 mr-2" />
                    Изменить уведомления
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/tasks">
                    <CheckSquare className="h-4 w-4 mr-2" />
                    Открыть мои задачи
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Context Panel */}
          <div className="space-y-4">
            {/* Profile Completeness */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-medium text-foreground mb-4">
                Профиль и настройки
              </h3>
              
              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Заполнение профиля</span>
                  <span className="text-xs font-medium text-foreground">{profileCompleteness}%</span>
                </div>
                <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${profileCompleteness}%` }}
                  />
                </div>
              </div>

              {/* Hint */}
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 mb-4">
                <p className="text-xs text-foreground/80 leading-relaxed">
                  Добавьте рабочие предпочтения и сценарии AI, чтобы Cortex AI точнее помогал в задачах и встречах.
                </p>
              </div>

              <Button size="sm" className="w-full" asChild>
                <Link href="/profile/setup">
                  Открыть настройку профиля
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>

            {/* AI Recommendations */}
            <div className="rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-7 w-7 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Рекомендации AI</span>
              </div>
              <div className="space-y-2.5">
                <RecommendationItem text="Добавьте предпочтения по встречам для лучших summary" />
                <RecommendationItem text="Укажите приоритетные типы задач для умной сортировки" />
                <RecommendationItem text="Настройте сценарии AI-помощника под ваш рабочий процесс" />
              </div>
            </div>

            {/* Quick Links */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-medium text-foreground mb-3">
                Быстрый доступ
              </h3>
              <div className="space-y-1">
                <QuickLink href="/tasks" icon={CheckSquare} label="Мои задачи" count={12} />
                <QuickLink href="/meetings" icon={Calendar} label="Мои встречи" count={4} />
                <QuickLink href="/documents" icon={FileText} label="Мои документы" count={3} />
                <QuickLink href="/settings" icon={Settings} label="Настройки" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent className="max-w-lg" aria-describedby="edit-profile-description">
          <DialogHeader>
            <DialogTitle>Редактировать профиль</DialogTitle>
            <DialogDescription id="edit-profile-description">
              Измените информацию о себе
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Имя</Label>
                <Input 
                  id="firstName" 
                  value={editForm.firstName}
                  onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Фамилия</Label>
                <Input 
                  id="lastName" 
                  value={editForm.lastName}
                  onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Телефон</Label>
              <Input 
                id="phone" 
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Должность</Label>
                <Input 
                  id="role" 
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="team">Команда</Label>
                <Select 
                  value={editForm.team} 
                  onValueChange={(v) => setEditForm({ ...editForm, team: v })}
                >
                  <SelectTrigger id="team">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Продажи">Продажи</SelectItem>
                    <SelectItem value="Маркетинг">Маркетинг</SelectItem>
                    <SelectItem value="Разработка">Разработка</SelectItem>
                    <SelectItem value="Поддержка">Поддержка</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="Финансы">Финансы</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Локация</Label>
                <Input 
                  id="location" 
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="workFormat">Формат работы</Label>
                <Select 
                  value={editForm.workFormat} 
                  onValueChange={(v) => setEditForm({ ...editForm, workFormat: v })}
                >
                  <SelectTrigger id="workFormat">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Офис">Офис</SelectItem>
                    <SelectItem value="Удалённо">Удалённо</SelectItem>
                    <SelectItem value="Гибрид">Гибрид</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Описание роли</Label>
              <Textarea 
                id="description" 
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Отмена
            </Button>
            <Button onClick={() => setEditModalOpen(false)}>
              Сохранить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Helper Components
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[12px] text-muted-foreground/70">{label}</span>
      <span className="text-[13px] text-foreground/90">{value}</span>
    </div>
  )
}

function PreferenceRow({ 
  label, 
  value, 
  enabled 
}: { 
  label: string; 
  value?: string; 
  enabled?: boolean 
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[12px] text-muted-foreground/70">{label}</span>
      {value ? (
        <span className="text-[13px] text-foreground/90">{value}</span>
      ) : (
        <span className={cn(
          "text-[11px] font-medium px-2 py-0.5 rounded",
          enabled 
            ? "bg-success/15 text-success" 
            : "bg-muted text-muted-foreground"
        )}>
          {enabled ? "Включено" : "Выключено"}
        </span>
      )}
    </div>
  )
}

function ActivityStat({ 
  icon: Icon, 
  label, 
  value 
}: { 
  icon: typeof Clock; 
  label: string; 
  value: string 
}) {
  return (
    <div className="p-3 rounded-lg bg-secondary/30">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="h-3.5 w-3.5 text-muted-foreground/60" />
        <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  )
}

function RecommendationItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
      <span className="text-xs text-foreground/80 leading-relaxed">{text}</span>
    </div>
  )
}

function QuickLink({ 
  href, 
  icon: Icon, 
  label, 
  count 
}: { 
  href: string; 
  icon: typeof CheckSquare; 
  label: string; 
  count?: number 
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-2.5 rounded-lg hover:bg-secondary/50 transition-colors group"
    >
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 text-muted-foreground/60 group-hover:text-primary transition-colors" />
        <span className="text-[13px] text-foreground/80 group-hover:text-foreground transition-colors">{label}</span>
      </div>
      {count !== undefined && (
        <Badge variant="secondary" className="bg-secondary/60 text-foreground/70 text-[10px] h-5">
          {count}
        </Badge>
      )}
    </Link>
  )
}
