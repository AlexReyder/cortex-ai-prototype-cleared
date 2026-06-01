"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Save,
  X,
  Sparkles,
  CheckSquare,
  Calendar,
  FileText,
  MessageSquare,
  Info,
  CheckCircle2,
} from "lucide-react"

// Step definitions
const STEPS = [
  { id: 1, key: "role", label: "Роль" },
  { id: 2, key: "team", label: "Команда" },
  { id: 3, key: "ai", label: "AI-помощь" },
  { id: 4, key: "communication", label: "Коммуникации" },
  { id: 5, key: "priorities", label: "Приоритеты" },
  { id: 6, key: "notifications", label: "Уведомления" },
]

// Options
const ROLE_OPTIONS = [
  "Сотрудник",
  "Руководитель команды",
  "Руководитель функции",
  "CEO / Owner",
  "Администратор",
]

const TEAM_OPTIONS = [
  "Продажи",
  "Операции",
  "Внедрение",
  "Маркетинг",
  "Финансы",
  "Поддержка",
]

const TASK_TYPE_OPTIONS = [
  "Работа с клиентами",
  "Внутренние процессы",
  "Документы и согласования",
  "Контроль исполнения",
  "Аналитика и отчеты",
]

const INTERACTION_OPTIONS = [
  "Руководитель",
  "Команда",
  "Клиенты",
  "Другие отделы",
]

const AI_HELP_OPTIONS = [
  { id: "tasks", label: "Помощь по задачам" },
  { id: "meetings", label: "Summary по встречам" },
  { id: "documents", label: "Помощь с документами" },
  { id: "drafts", label: "Подготовка черновиков" },
  { id: "risks", label: "Выделение рисков" },
  { id: "followup", label: "Напоминания и follow-up" },
]

const AI_PRIORITY_OPTIONS = [
  "Не терять договоренности",
  "Быстрее работать с задачами",
  "Контролировать команду",
  "Ускорить документы и согласования",
  "Получать понятные summary",
]

const COMM_FORMAT_OPTIONS = [
  "Чат",
  "Встречи",
  "Смешанный режим",
]

const MEETING_FREQUENCY_OPTIONS = [
  "Редко",
  "Регулярно",
  "Много встреч каждый день",
]

const PRIORITY_OPTIONS = [
  "Контроль сроков",
  "Прозрачность задач",
  "Быстрое принятие решений",
  "Меньше рутины",
  "Контроль загрузки команды",
  "Порядок в документах",
  "Фиксация договоренностей",
  "Быстрый доступ к информации",
]

const NOTIFICATION_CATEGORIES = [
  { id: "tasks", label: "Напоминания по задачам" },
  { id: "meetings", label: "Уведомления о встречах" },
  { id: "overdue", label: "Уведомления о просрочках" },
  { id: "ai", label: "AI-рекомендации" },
  { id: "approvals", label: "Документы на согласовании" },
  { id: "digest", label: "Дайджест дня / недели" },
]

const NOTIFICATION_LEVEL_OPTIONS = [
  { value: "on", label: "Включено" },
  { value: "important", label: "Только важное" },
  { value: "off", label: "Выключено" },
]

const DIGEST_TIME_OPTIONS = [
  "Утром",
  "Вечером",
  "Раз в неделю",
  "Не нужен",
]

// Helper panel content
const HELPER_CONTENT: Record<string, { title: string; description: string }> = {
  role: {
    title: "Зачем указывать роль",
    description: "Роль помогает Cortex AI понять ваш уровень ответственности и адаптировать рекомендации под задачи руководителя или специалиста.",
  },
  team: {
    title: "Рабочий контекст",
    description: "Информация о команде и типе задач помогает AI точнее приоритизировать и предлагать релевантные действия.",
  },
  ai: {
    title: "Настройка AI-помощи",
    description: "Эти настройки помогут Cortex AI точнее подсказывать задачи, summary и действия. Вы сможете изменить их позже.",
  },
  communication: {
    title: "Стиль коммуникации",
    description: "Понимание вашего формата работы помогает AI правильно обрабатывать встречи, сообщения и переписки.",
  },
  priorities: {
    title: "Ваши приоритеты",
    description: "Выбранные приоритеты влияют на то, какие сигналы и рекомендации AI будет показывать в первую очередь.",
  },
  notifications: {
    title: "Уведомления",
    description: "Вы можете получать только важные сигналы и не перегружать себя лишними уведомлениями.",
  },
}

export function ProfileSetupPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Form state
  const [formData, setFormData] = useState({
    // Step 1 - Role
    role: "",
    jobTitle: "",
    responsibilities: "",
    // Step 2 - Team
    team: "",
    direction: "",
    taskType: "",
    interactions: [] as string[],
    // Step 3 - AI Help
    aiHelp: {
      tasks: true,
      meetings: true,
      documents: true,
      drafts: false,
      risks: true,
      followup: true,
    },
    aiPriority: "",
    // Step 4 - Communication
    commFormat: "",
    meetingFrequency: "",
    meetingSummary: true,
    voiceProcessing: false,
    chatSummary: true,
    // Step 5 - Priorities
    priorities: [] as string[],
    // Step 6 - Notifications
    notifications: {
      tasks: "on",
      meetings: "on",
      overdue: "on",
      ai: "important",
      approvals: "on",
      digest: "important",
    } as Record<string, string>,
    digestTime: "Утром",
  })

  const currentStepKey = STEPS[currentStep - 1].key

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}
    
    switch (step) {
      case 1:
        if (!formData.role) newErrors.role = "Выберите роль"
        break
      case 2:
        if (!formData.team) newErrors.team = "Укажите команду"
        break
      case 5:
        if (formData.priorities.length === 0) newErrors.priorities = "Выберите хотя бы один приоритет"
        break
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const goToStep = (step: number) => {
    if (step < currentStep || completedSteps.includes(step - 1) || step === currentStep + 1) {
      if (step > currentStep && !validateStep(currentStep)) return
      if (step > currentStep && !completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep])
      }
      setCurrentStep(step)
      setErrors({})
    }
  }

  const handleNext = () => {
    if (!validateStep(currentStep)) return
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep])
    }
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1)
      setErrors({})
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setErrors({})
    }
  }

  const handleFinish = () => {
    if (!validateStep(currentStep)) return
    setCompletedSteps([...completedSteps, currentStep])
    setShowSuccess(true)
  }

  const toggleInteraction = (value: string) => {
    setFormData(prev => ({
      ...prev,
      interactions: prev.interactions.includes(value)
        ? prev.interactions.filter(v => v !== value)
        : [...prev.interactions, value]
    }))
  }

  const togglePriority = (value: string) => {
    setFormData(prev => ({
      ...prev,
      priorities: prev.priorities.includes(value)
        ? prev.priorities.filter(v => v !== value)
        : [...prev.priorities, value]
    }))
  }

  const toggleAiHelp = (key: string) => {
    setFormData(prev => ({
      ...prev,
      aiHelp: { ...prev.aiHelp, [key]: !prev.aiHelp[key as keyof typeof prev.aiHelp] }
    }))
  }

  const setNotificationLevel = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }))
  }

  // Success screen
  if (showSuccess) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-success/20">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-3">
            Профиль настроен
          </h1>
          <p className="text-muted-foreground mb-8">
            Cortex AI готов использовать ваши настройки в задачах, встречах, документах и рекомендациях.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild>
              <Link href="/">Перейти на главную</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/profile">Открыть профиль</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/tasks">Посмотреть мои задачи</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Page Header */}
      <div className="px-6 py-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-muted-foreground/70 mb-1">
              <Link href="/profile" className="hover:text-foreground transition-colors">Профиль</Link>
              <span>/</span>
              <span>Настройка профиля</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground">
              Настройка профиля
            </h1>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Настройте рабочий профиль, чтобы Cortex AI лучше помогал в задачах, встречах и документах
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-xs">
              <Save className="h-3.5 w-3.5 mr-1.5" />
              Сохранить черновик
            </Button>
            <Button variant="ghost" size="sm" className="h-8 text-xs" asChild>
              <Link href="/profile">
                <X className="h-3.5 w-3.5 mr-1.5" />
                Закрыть
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
            {/* Main Form Card */}
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              {/* Stepper */}
              <div className="px-6 py-4 border-b border-border/50 bg-secondary/20">
                <div className="flex items-center justify-between overflow-x-auto">
                  {STEPS.map((step, index) => {
                    const isCompleted = completedSteps.includes(step.id)
                    const isActive = currentStep === step.id
                    const isClickable = isCompleted || step.id <= currentStep + 1
                    
                    return (
                      <div key={step.id} className="flex items-center">
                        <button
                          onClick={() => isClickable && goToStep(step.id)}
                          disabled={!isClickable}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-lg transition-all",
                            isActive && "bg-primary/10",
                            isClickable && !isActive && "hover:bg-secondary/60 cursor-pointer",
                            !isClickable && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          <div
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-all",
                              isCompleted && "bg-success text-success-foreground",
                              isActive && !isCompleted && "bg-primary text-primary-foreground",
                              !isActive && !isCompleted && "bg-secondary text-muted-foreground"
                            )}
                          >
                            {isCompleted ? <Check className="h-4 w-4" /> : step.id}
                          </div>
                          <span
                            className={cn(
                              "text-[13px] font-medium hidden sm:block",
                              isActive ? "text-foreground" : "text-muted-foreground"
                            )}
                          >
                            {step.label}
                          </span>
                        </button>
                        {index < STEPS.length - 1 && (
                          <div
                            className={cn(
                              "w-8 h-px mx-1",
                              completedSteps.includes(step.id) ? "bg-success/50" : "bg-border"
                            )}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Step Content */}
              <div className="p-6">
                {/* Step 1 - Role */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Ваша роль и позиция
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Укажите вашу роль в компании
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Роль <span className="text-destructive">*</span>
                        </label>
                        <Select
                          value={formData.role}
                          onValueChange={(value) => setFormData({ ...formData, role: value })}
                        >
                          <SelectTrigger className={cn(errors.role && "border-destructive")}>
                            <SelectValue placeholder="Выберите роль" />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLE_OPTIONS.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.role && (
                          <p className="text-xs text-destructive mt-1">{errors.role}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Должность
                        </label>
                        <Input
                          value={formData.jobTitle}
                          onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                          placeholder="Например: Менеджер по продажам"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Краткое описание зоны ответственности
                        </label>
                        <Textarea
                          value={formData.responsibilities}
                          onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                          placeholder="Коротко опишите, за что вы отвечаете в компании"
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2 - Team */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Команда и рабочий контекст
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Расскажите о вашей команде и типе работы
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Команда <span className="text-destructive">*</span>
                        </label>
                        <Select
                          value={formData.team}
                          onValueChange={(value) => setFormData({ ...formData, team: value })}
                        >
                          <SelectTrigger className={cn(errors.team && "border-destructive")}>
                            <SelectValue placeholder="Выберите команду" />
                          </SelectTrigger>
                          <SelectContent>
                            {TEAM_OPTIONS.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.team && (
                          <p className="text-xs text-destructive mt-1">{errors.team}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Направление
                        </label>
                        <Input
                          value={formData.direction}
                          onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                          placeholder="Например: B2B продажи"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Основной тип задач
                        </label>
                        <Select
                          value={formData.taskType}
                          onValueChange={(value) => setFormData({ ...formData, taskType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите тип задач" />
                          </SelectTrigger>
                          <SelectContent>
                            {TASK_TYPE_OPTIONS.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          С кем вы чаще всего взаимодействуете
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {INTERACTION_OPTIONS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => toggleInteraction(option)}
                              className={cn(
                                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                                formData.interactions.includes(option)
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                              )}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3 - AI Help */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Как вам должен помогать AI
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Выберите, какую помощь вы хотите получать от Cortex AI
                      </p>
                    </div>

                    <div className="space-y-3">
                      {AI_HELP_OPTIONS.map((option) => (
                        <div
                          key={option.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/40"
                        >
                          <span className="text-sm font-medium text-foreground/90">
                            {option.label}
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">
                              {formData.aiHelp[option.id as keyof typeof formData.aiHelp] ? "Включено" : "Не сейчас"}
                            </span>
                            <Switch
                              checked={formData.aiHelp[option.id as keyof typeof formData.aiHelp]}
                              onCheckedChange={() => toggleAiHelp(option.id)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <label className="block text-sm font-medium text-foreground/90 mb-3">
                        Что для вас важнее всего?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {AI_PRIORITY_OPTIONS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFormData({ ...formData, aiPriority: option })}
                            className={cn(
                              "px-4 py-3 rounded-lg text-sm font-medium text-left transition-all",
                              formData.aiPriority === option
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4 - Communication */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Предпочтения в коммуникации
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Как вы предпочитаете общаться и получать информацию
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Предпочитаемый формат
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {COMM_FORMAT_OPTIONS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setFormData({ ...formData, commFormat: option })}
                              className={cn(
                                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                formData.commFormat === option
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                              )}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground/90 mb-2">
                          Частота встреч
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {MEETING_FREQUENCY_OPTIONS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setFormData({ ...formData, meetingFrequency: option })}
                              className={cn(
                                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                formData.meetingFrequency === option
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                              )}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-border/50">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/40">
                          <span className="text-sm font-medium text-foreground/90">
                            Summary после встреч
                          </span>
                          <Switch
                            checked={formData.meetingSummary}
                            onCheckedChange={(checked) => setFormData({ ...formData, meetingSummary: checked })}
                          />
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/40">
                          <span className="text-sm font-medium text-foreground/90">
                            Расшифровка голосовых
                          </span>
                          <Switch
                            checked={formData.voiceProcessing}
                            onCheckedChange={(checked) => setFormData({ ...formData, voiceProcessing: checked })}
                          />
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/40">
                          <span className="text-sm font-medium text-foreground/90">
                            Резюме переписок
                          </span>
                          <Switch
                            checked={formData.chatSummary}
                            onCheckedChange={(checked) => setFormData({ ...formData, chatSummary: checked })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5 - Priorities */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Что для вас важнее в работе
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Выберите приоритеты, которые важны для вас <span className="text-destructive">*</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PRIORITY_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => togglePriority(option)}
                          className={cn(
                            "px-4 py-3 rounded-lg text-sm font-medium text-left transition-all flex items-center gap-2",
                            formData.priorities.includes(option)
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                          )}
                        >
                          {formData.priorities.includes(option) && (
                            <Check className="h-4 w-4 flex-shrink-0" />
                          )}
                          {option}
                        </button>
                      ))}
                    </div>
                    {errors.priorities && (
                      <p className="text-xs text-destructive">{errors.priorities}</p>
                    )}
                  </div>
                )}

                {/* Step 6 - Notifications */}
                {currentStep === 6 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-foreground mb-1">
                        Настройка уведомлений
                      </h2>
                      <p className="text-sm text-muted-foreground/70">
                        Выберите, какие уведомления вы хотите получать
                      </p>
                    </div>

                    <div className="space-y-3">
                      {NOTIFICATION_CATEGORIES.map((category) => (
                        <div
                          key={category.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/40"
                        >
                          <span className="text-sm font-medium text-foreground/90">
                            {category.label}
                          </span>
                          <Select
                            value={formData.notifications[category.id]}
                            onValueChange={(value) => setNotificationLevel(category.id, value)}
                          >
                            <SelectTrigger className="w-40 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {NOTIFICATION_LEVEL_OPTIONS.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <label className="block text-sm font-medium text-foreground/90 mb-3">
                        Когда удобнее получать дайджест?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {DIGEST_TIME_OPTIONS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFormData({ ...formData, digestTime: option })}
                            className={cn(
                              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                              formData.digestTime === option
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-border/50">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className="h-9"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Назад
                  </Button>
                  <div className="flex items-center gap-2">
                    {currentStep < 6 ? (
                      <Button onClick={handleNext} className="h-9">
                        Далее
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    ) : (
                      <Button onClick={handleFinish} className="h-9">
                        <Check className="h-4 w-4 mr-1" />
                        Завершить настройку
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Helper Panel */}
            <div className="space-y-4">
              {/* Context Help */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-medium text-foreground">
                    {HELPER_CONTENT[currentStepKey]?.title || "Зачем это нужно"}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground/80 leading-relaxed">
                  {HELPER_CONTENT[currentStepKey]?.description || ""}
                </p>
              </div>

              {/* Profile Affects */}
              <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <h3 className="text-sm font-medium text-foreground">
                    Профиль влияет на
                  </h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
                    <CheckSquare className="h-3.5 w-3.5 text-indigo-400" />
                    <span>задачи</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    <span>встречи</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
                    <FileText className="h-3.5 w-3.5 text-indigo-400" />
                    <span>документы</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
                    <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
                    <span>рекомендации AI</span>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="rounded-xl bg-card border border-border/60 p-5">
                <h3 className="text-sm font-medium text-foreground mb-3">
                  Прогресс настройки
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Завершено</span>
                    <span className="font-medium text-foreground">
                      {completedSteps.length} из 6
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-success transition-all duration-300"
                      style={{ width: `${(completedSteps.length / 6) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
