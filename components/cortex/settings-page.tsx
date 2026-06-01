"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Settings2,
  Plug,
  Sparkles,
  Bell,
  Shield,
  Database,
  Check,
  ExternalLink,
  RefreshCw,
  Download,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Info,
  ChevronRight,
  Link2,
  Calendar,
  Mail,
  Cloud,
  Video,
} from "lucide-react"

// Settings categories
const CATEGORIES = [
  { id: "general", label: "Общие", icon: Settings2 },
  { id: "integrations", label: "Интеграции", icon: Plug },
  { id: "ai", label: "AI", icon: Sparkles },
  { id: "notifications", label: "Уведомления", icon: Bell },
  { id: "security", label: "Безопасность", icon: Shield },
  { id: "storage", label: "Данные и хранение", icon: Database },
]

// General settings
const LANGUAGE_OPTIONS = ["Русский", "English"]
const TIMEZONE_OPTIONS = ["Europe/Moscow", "Europe/Kiev", "Europe/Minsk", "UTC"]
const DATE_FORMAT_OPTIONS = ["DD.MM.YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]
const TIME_FORMAT_OPTIONS = ["24 часа", "12 часов"]
const THEME_OPTIONS = [
  { value: "dark", label: "Темная" },
  { value: "light", label: "Светлая" },
  { value: "system", label: "Системная" },
]

// Integrations
const INTEGRATIONS = [
  {
    id: "bitrix",
    name: "Bitrix24",
    description: "CRM и задачи",
    icon: Link2,
    status: "connected" as const,
  },
  {
    id: "google-meet",
    name: "Google Meet",
    description: "Видеоконференции",
    icon: Video,
    status: "connected" as const,
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description: "Календарь и встречи",
    icon: Calendar,
    status: "needs_check" as const,
  },
  {
    id: "email",
    name: "Email",
    description: "Почтовые уведомления",
    icon: Mail,
    status: "not_connected" as const,
  },
  {
    id: "cloud",
    name: "Облачное хранилище",
    description: "Документы и файлы",
    icon: Cloud,
    status: "not_connected" as const,
  },
]

// AI settings
const AI_FEATURES = [
  { id: "meeting_summary", label: "Summary встреч", enabled: true },
  { id: "task_extraction", label: "Извлечение задач из встреч", enabled: true },
  { id: "document_ai", label: "AI по документам", enabled: true },
  { id: "recommendations", label: "AI-рекомендации", enabled: true },
  { id: "message_processing", label: "Обработка сообщений", enabled: false },
  { id: "voice_processing", label: "Обработка голосовых", enabled: true },
  { id: "task_help", label: "AI-помощь по задачам", enabled: true },
]

const AI_LEVEL_OPTIONS = [
  { value: "basic", label: "Базовый" },
  { value: "standard", label: "Стандартный" },
  { value: "advanced", label: "Расширенный" },
]

// Notification categories
const NOTIFICATION_CATEGORIES = [
  { id: "tasks", label: "По задачам", value: "on" },
  { id: "meetings", label: "По встречам", value: "on" },
  { id: "overdue", label: "По просрочкам", value: "important" },
  { id: "documents", label: "По документам", value: "on" },
  { id: "approvals", label: "По согласованиям", value: "important" },
  { id: "ai_recommendations", label: "AI-рекомендации", value: "on" },
  { id: "digest", label: "Ежедневный дайджест", value: "on" },
]

const NOTIFICATION_LEVEL_OPTIONS = [
  { value: "on", label: "Включено" },
  { value: "important", label: "Только важное" },
  { value: "off", label: "Выключено" },
]

const DIGEST_TIME_OPTIONS = ["Утром", "Вечером", "Раз в неделю"]

// Security settings
const PASSWORD_POLICY_OPTIONS = ["Минимальная", "Стандартная", "Строгая"]
const SESSION_DURATION_OPTIONS = ["1 день", "7 дней", "30 дней", "Без ограничений"]

// Storage settings
const RETENTION_OPTIONS = ["30 дней", "90 дней", "180 дней", "1 год", "Без ограничений"]

// Helper content
const HELPER_CONTENT: Record<string, { title: string; description: string; links: { label: string; href: string }[] }> = {
  general: {
    title: "Общие настройки",
    description: "Настройте базовые параметры рабочего пространства: название, язык, часовой пояс и формат отображения данных.",
    links: [
      { label: "Профиль", href: "/profile" },
      { label: "Настройка профиля", href: "/profile/setup" },
    ],
  },
  integrations: {
    title: "Интеграции",
    description: "Интеграции позволяют Cortex AI получать контекст из внешних систем клиента и превращать данные в действия.",
    links: [
      { label: "Управление пользователями", href: "/admin" },
      { label: "Безопасность", href: "/settings" },
    ],
  },
  ai: {
    title: "Настройки AI",
    description: "Эти настройки определяют, как AI помогает в задачах, встречах, документах и сообщениях.",
    links: [
      { label: "AI-ассистент", href: "/ai" },
      { label: "Настройка профиля", href: "/profile/setup" },
    ],
  },
  notifications: {
    title: "Уведомления",
    description: "Настройте системные уведомления для всего рабочего пространства. Персональные настройки доступны в профиле.",
    links: [
      { label: "Уведомления", href: "/notifications" },
      { label: "Профиль", href: "/profile" },
    ],
  },
  security: {
    title: "Безопасность",
    description: "Настройки безопасности определяют политики доступа и аутентификации для всех пользователей.",
    links: [
      { label: "Управление пользователями", href: "/admin" },
      { label: "Журнал активности", href: "/admin" },
    ],
  },
  storage: {
    title: "Данные и хранение",
    description: "Настройки хранения влияют на записи встреч, документы и обработанные результаты.",
    links: [
      { label: "Документы", href: "/documents" },
      { label: "Встречи", href: "/meetings" },
    ],
  },
}

export function SettingsPage() {
  const [activeCategory, setActiveCategory] = useState("general")
  const [hasChanges, setHasChanges] = useState(false)
  const [showSaved, setShowSaved] = useState(false)

  // General settings state
  const [companyName, setCompanyName] = useState("Cortex AI Demo")
  const [language, setLanguage] = useState("Русский")
  const [timezone, setTimezone] = useState("Europe/Moscow")
  const [dateFormat, setDateFormat] = useState("DD.MM.YYYY")
  const [timeFormat, setTimeFormat] = useState("24 часа")
  const [theme, setTheme] = useState("dark")

  // AI settings state
  const [aiFeatures, setAiFeatures] = useState(AI_FEATURES)
  const [aiLevel, setAiLevel] = useState("standard")
  const [autoCreateTasks, setAutoCreateTasks] = useState(true)
  const [showManagerRecommendations, setShowManagerRecommendations] = useState(true)

  // Notification settings state
  const [notifications, setNotifications] = useState(NOTIFICATION_CATEGORIES)
  const [digestTime, setDigestTime] = useState("Утром")

  // Security settings state
  const [passwordPolicy, setPasswordPolicy] = useState("Стандартная")
  const [sessionDuration, setSessionDuration] = useState("7 дней")
  const [allowedDomains, setAllowedDomains] = useState("company.ru, partner.com")
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)

  // Storage settings state
  const [meetingRetention, setMeetingRetention] = useState("90 дней")
  const [documentRetention, setDocumentRetention] = useState("Без ограничений")
  const [fileRetention, setFileRetention] = useState("180 дней")
  const [aiProcessing, setAiProcessing] = useState(true)
  const [archiveEnabled, setArchiveEnabled] = useState(true)

  const handleChange = () => {
    setHasChanges(true)
    setShowSaved(false)
  }

  const handleSave = () => {
    setHasChanges(false)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 3000)
  }

  const handleReset = () => {
    setHasChanges(false)
    // Reset to defaults would go here
  }

  const toggleAiFeature = (id: string) => {
    setAiFeatures(prev => prev.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f))
    handleChange()
  }

  const updateNotification = (id: string, value: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, value } : n))
    handleChange()
  }

  const getIntegrationStatus = (status: "connected" | "not_connected" | "needs_check") => {
    switch (status) {
      case "connected":
        return { label: "Подключено", color: "text-success", bg: "bg-success/10" }
      case "needs_check":
        return { label: "Требует проверки", color: "text-warning", bg: "bg-warning/10" }
      case "not_connected":
        return { label: "Не подключено", color: "text-muted-foreground", bg: "bg-muted/30" }
    }
  }

  const helper = HELPER_CONTENT[activeCategory]

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Page Header */}
      <div className="flex-shrink-0 px-6 py-5 border-b border-border/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground/60 mb-1">Настройки</p>
            <h1 className="text-xl font-semibold text-foreground">Настройки</h1>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Параметры рабочего пространства, интеграций, AI и системной конфигурации
            </p>
          </div>
          <div className="flex items-center gap-2">
            {showSaved && (
              <div className="flex items-center gap-2 text-success text-sm mr-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Изменения сохранены</span>
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              className="h-9"
              disabled={!hasChanges}
              onClick={handleReset}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Сбросить
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-9"
            >
              <Download className="h-4 w-4 mr-2" />
              Экспорт
            </Button>
            <Button
              size="sm"
              className="h-9"
              disabled={!hasChanges}
              onClick={handleSave}
            >
              <Save className="h-4 w-4 mr-2" />
              Сохранить изменения
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Category Navigation */}
        <div className="w-56 flex-shrink-0 border-r border-border/60 p-4 overflow-y-auto">
          <nav className="space-y-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  <cat.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground/70")} />
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl">
            {/* GENERAL */}
            {activeCategory === "general" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Общие настройки</h2>
                  <p className="text-sm text-muted-foreground/70">Базовые параметры рабочего пространства</p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/90">Название компании / рабочего пространства</label>
                    <Input
                      value={companyName}
                      onChange={(e) => { setCompanyName(e.target.value); handleChange() }}
                      className="max-w-md"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Язык интерфейса</label>
                      <Select value={language} onValueChange={(v) => { setLanguage(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LANGUAGE_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Часовой пояс</label>
                      <Select value={timezone} onValueChange={(v) => { setTimezone(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TIMEZONE_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Формат даты</label>
                      <Select value={dateFormat} onValueChange={(v) => { setDateFormat(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {DATE_FORMAT_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Формат времени</label>
                      <Select value={timeFormat} onValueChange={(v) => { setTimeFormat(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_FORMAT_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/90">Тема интерфейса</label>
                    <div className="flex gap-2">
                      {THEME_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => { setTheme(opt.value); handleChange() }}
                          className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            theme === opt.value
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* INTEGRATIONS */}
            {activeCategory === "integrations" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Интеграции</h2>
                  <p className="text-sm text-muted-foreground/70">Подключенные сервисы и внешние системы</p>
                </div>

                <div className="space-y-3">
                  {INTEGRATIONS.map((integration) => {
                    const status = getIntegrationStatus(integration.status)
                    return (
                      <div
                        key={integration.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/60">
                            <integration.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{integration.name}</p>
                            <p className="text-xs text-muted-foreground/60">{integration.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", status.bg, status.color)}>
                            {status.label}
                          </span>
                          {integration.status === "connected" && (
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" className="h-8 text-xs">
                                Настроить
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground">
                                Отключить
                              </Button>
                            </div>
                          )}
                          {integration.status === "needs_check" && (
                            <Button variant="outline" size="sm" className="h-8 text-xs">
                              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                              Проверить
                            </Button>
                          )}
                          {integration.status === "not_connected" && (
                            <Button size="sm" className="h-8 text-xs">
                              Подключить
                            </Button>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Empty state hint */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <Info className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground/90">Добавьте интеграции</p>
                      <p className="text-xs text-muted-foreground/70 mt-1">
                        Подключите внешние сервисы, чтобы Cortex AI работал с контекстом задач, встреч и документов
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* AI */}
            {activeCategory === "ai" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Настройки AI</h2>
                  <p className="text-sm text-muted-foreground/70">Конфигурация AI-функций для рабочего пространства</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-3">
                    {aiFeatures.map((feature) => (
                      <div
                        key={feature.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60"
                      >
                        <div className="flex items-center gap-3">
                          <Sparkles className="h-4 w-4 text-indigo-400" />
                          <span className="text-sm font-medium text-foreground/90">{feature.label}</span>
                        </div>
                        <Switch
                          checked={feature.enabled}
                          onCheckedChange={() => toggleAiFeature(feature.id)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border/60 pt-5 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Уровень AI-помощи</label>
                      <Select value={aiLevel} onValueChange={(v) => { setAiLevel(v); handleChange() }}>
                        <SelectTrigger className="max-w-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {AI_LEVEL_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground/60">
                        Определяет глубину анализа и количество рекомендаций
                      </p>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60">
                      <div>
                        <p className="text-sm font-medium text-foreground/90">Автоматически создавать задачи после встречи</p>
                        <p className="text-xs text-muted-foreground/60 mt-0.5">AI будет предлагать задачи на основе договоренностей</p>
                      </div>
                      <Switch
                        checked={autoCreateTasks}
                        onCheckedChange={(v) => { setAutoCreateTasks(v); handleChange() }}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60">
                      <div>
                        <p className="text-sm font-medium text-foreground/90">Показывать AI-рекомендации руководителю</p>
                        <p className="text-xs text-muted-foreground/60 mt-0.5">Рекомендации по команде и загрузке</p>
                      </div>
                      <Switch
                        checked={showManagerRecommendations}
                        onCheckedChange={(v) => { setShowManagerRecommendations(v); handleChange() }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS */}
            {activeCategory === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Настройки уведомлений</h2>
                  <p className="text-sm text-muted-foreground/70">Системные уведомления для рабочего пространства</p>
                </div>

                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60"
                    >
                      <span className="text-sm font-medium text-foreground/90">{notif.label}</span>
                      <Select
                        value={notif.value}
                        onValueChange={(v) => updateNotification(notif.id, v)}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {NOTIFICATION_LEVEL_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border/60 pt-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/90">Время отправки дайджеста</label>
                    <Select value={digestTime} onValueChange={(v) => { setDigestTime(v); handleChange() }}>
                      <SelectTrigger className="max-w-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DIGEST_TIME_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* SECURITY */}
            {activeCategory === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Безопасность</h2>
                  <p className="text-sm text-muted-foreground/70">Политики доступа и аутентификации</p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Политика паролей</label>
                      <Select value={passwordPolicy} onValueChange={(v) => { setPasswordPolicy(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PASSWORD_POLICY_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Длительность сессии</label>
                      <Select value={sessionDuration} onValueChange={(v) => { setSessionDuration(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {SESSION_DURATION_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/90">Разрешенные домены email</label>
                    <Input
                      value={allowedDomains}
                      onChange={(e) => { setAllowedDomains(e.target.value); handleChange() }}
                      placeholder="company.ru, partner.com"
                      className="max-w-md"
                    />
                    <p className="text-xs text-muted-foreground/60">
                      Пользователи с других доменов не смогут зарегистрироваться
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60">
                    <div>
                      <p className="text-sm font-medium text-foreground/90">Двухфакторная аутентификация (2FA)</p>
                      <p className="text-xs text-muted-foreground/60 mt-0.5">Обязательна для всех пользователей</p>
                    </div>
                    <Switch
                      checked={twoFactorEnabled}
                      onCheckedChange={(v) => { setTwoFactorEnabled(v); handleChange() }}
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border/60">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground/90">Журнал активности</p>
                        <p className="text-xs text-muted-foreground/60 mt-0.5">Доступен администраторам</p>
                      </div>
                      <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
                        <Link href="/admin">
                          Открыть
                          <ChevronRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STORAGE */}
            {activeCategory === "storage" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Данные и хранение</h2>
                  <p className="text-sm text-muted-foreground/70">Настройки хранения и обработки данных</p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Хранение записей встреч</label>
                      <Select value={meetingRetention} onValueChange={(v) => { setMeetingRetention(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {RETENTION_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground/90">Хранение документов</label>
                      <Select value={documentRetention} onValueChange={(v) => { setDocumentRetention(v); handleChange() }}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {RETENTION_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/90">Срок хранения файлов</label>
                    <Select value={fileRetention} onValueChange={(v) => { setFileRetention(v); handleChange() }}>
                      <SelectTrigger className="max-w-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {RETENTION_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground/60">
                      Файлы старше указанного срока будут архивированы или удалены
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60">
                    <div>
                      <p className="text-sm font-medium text-foreground/90">AI-обработка данных</p>
                      <p className="text-xs text-muted-foreground/60 mt-0.5">Разрешить AI анализировать документы и встречи</p>
                    </div>
                    <Switch
                      checked={aiProcessing}
                      onCheckedChange={(v) => { setAiProcessing(v); handleChange() }}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/60">
                    <div>
                      <p className="text-sm font-medium text-foreground/90">Архивация старых файлов</p>
                      <p className="text-xs text-muted-foreground/60 mt-0.5">Автоматически переносить в архив</p>
                    </div>
                    <Switch
                      checked={archiveEnabled}
                      onCheckedChange={(v) => { setArchiveEnabled(v); handleChange() }}
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border/60">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground/90">Экспорт данных</p>
                        <p className="text-xs text-muted-foreground/60 mt-0.5">Скачать все данные рабочего пространства</p>
                      </div>
                      <Button variant="outline" size="sm" className="h-8 text-xs">
                        <Download className="h-3.5 w-3.5 mr-1.5" />
                        Экспортировать
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Helper Panel */}
        <div className="w-72 flex-shrink-0 border-l border-border/60 p-4 overflow-y-auto">
          <div className="space-y-5">
            {/* Context Help */}
            <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <div className="flex items-start gap-3">
                <Info className="h-4 w-4 text-indigo-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground/90">{helper.title}</p>
                  <p className="text-xs text-muted-foreground/70 mt-1 leading-relaxed">
                    {helper.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Related Links */}
            <div>
              <p className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-3">
                Связанные разделы
              </p>
              <div className="space-y-1">
                {helper.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-secondary/60 transition-colors group"
                  >
                    <span className="text-sm text-foreground/80 group-hover:text-foreground">{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Unsaved Changes Indicator */}
            {hasChanges && (
              <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-warning" />
                  <p className="text-xs text-warning">Есть несохраненные изменения</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
