"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Bot,
  Link2,
  Calendar,
  Users,
  MessageSquare,
  FileText,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
  History,
  Upload,
  ListChecks,
  Lightbulb,
  ChevronRight,
  AlertCircle,
  RefreshCw,
  Clock,
  Check,
  Radio,
  Play,
  Square,
  Eye,
  Send,
  Save,
  X,
  Circle,
  Video,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// Types
type BotState = "idle" | "connecting" | "recording" | "processing" | "success" | "error"
type ConnectingStep = "check" | "connect" | "waiting" | "active" | "done"
type ProcessingStep = "speech" | "summary" | "tasks" | "result"

// Connecting steps config
const connectingSteps: { key: ConnectingStep; label: string }[] = [
  { key: "check", label: "Проверка ссылки" },
  { key: "connect", label: "Подключение к встрече" },
  { key: "waiting", label: "Ожидание начала" },
  { key: "active", label: "Запись активна" },
  { key: "done", label: "Ожидание обработки" },
]

// Processing steps config
const processingSteps: { key: ProcessingStep; label: string }[] = [
  { key: "speech", label: "Распознавание речи" },
  { key: "summary", label: "Подготовка summary" },
  { key: "tasks", label: "Извлечение задач" },
  { key: "result", label: "Формирование результата" },
]

// AI processing options
const processingOptions = [
  { id: "transcript", label: "Подготовить транскрипцию", defaultEnabled: true },
  { id: "summary", label: "Сформировать summary", defaultEnabled: true },
  { id: "tasks", label: "Извлечь задачи автоматически", defaultEnabled: true },
  { id: "agreements", label: "Найти ключевые договоренности", defaultEnabled: true },
  { id: "history", label: "Добавить результат в историю встреч", defaultEnabled: true },
]

// Connection options
const connectionOptions = [
  { id: "auto", label: "Подключиться автоматически", defaultEnabled: true },
  { id: "manual", label: "Подтвердить запуск вручную", defaultEnabled: false },
  { id: "notify", label: "Отправить уведомление после обработки", defaultEnabled: true },
]

// Expected results
const expectedResults = [
  {
    icon: FileText,
    title: "Транскрипция",
    description: "Полный текст встречи с разметкой по спикерам",
  },
  {
    icon: MessageSquare,
    title: "Резюме встречи",
    description: "Краткое содержание и ключевые выводы",
  },
  {
    icon: ListChecks,
    title: "Задачи по итогам",
    description: "Действия с ответственными и сроками",
  },
  {
    icon: Lightbulb,
    title: "Рекомендации AI",
    description: "Предложения по follow-up действиям",
  },
]

// How it works steps
const howItWorksSteps = [
  "Вы добавляете ссылку на встречу",
  "Бот подключается и записывает обсуждение",
  "Cortex AI делает транскрипцию и summary",
  "Система выделяет задачи и follow-up",
]

export function MeetingBotPage() {
  const [botState, setBotState] = useState<BotState>("idle")
  const [currentConnectStep, setCurrentConnectStep] = useState<ConnectingStep>("check")
  const [currentProcessStep, setCurrentProcessStep] = useState<ProcessingStep>("speech")
  const [errorMessage, setErrorMessage] = useState("")

  // Form state
  const [meetingLink, setMeetingLink] = useState("")
  const [meetingTitle, setMeetingTitle] = useState("")
  const [meetingDate, setMeetingDate] = useState("")
  const [participants, setParticipants] = useState("")
  const [comment, setComment] = useState("")
  const [enabledProcessingOptions, setEnabledProcessingOptions] = useState<Record<string, boolean>>(
    Object.fromEntries(processingOptions.map((opt) => [opt.id, opt.defaultEnabled]))
  )
  const [enabledConnectionOptions, setEnabledConnectionOptions] = useState<Record<string, boolean>>(
    Object.fromEntries(connectionOptions.map((opt) => [opt.id, opt.defaultEnabled]))
  )

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!meetingLink.trim()) {
      newErrors.link = "Добавьте ссылку на встречу"
    } else if (!meetingLink.includes("meet.google.com") && !meetingLink.includes("zoom.us") && !meetingLink.includes("teams.microsoft.com")) {
      newErrors.link = "Проверьте формат ссылки"
    }
    
    if (!meetingTitle.trim()) {
      newErrors.title = "Укажите название встречи"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSendBot = () => {
    if (!validateForm()) return

    setBotState("connecting")
    setCurrentConnectStep("check")

    // Simulate connection flow
    const steps: ConnectingStep[] = ["check", "connect", "waiting", "active"]
    let stepIndex = 0

    const interval = setInterval(() => {
      stepIndex++
      if (stepIndex < steps.length) {
        setCurrentConnectStep(steps[stepIndex])
      } else {
        clearInterval(interval)
        setBotState("recording")
      }
    }, 1500)
  }

  const handleEndRecording = () => {
    setBotState("processing")
    setCurrentProcessStep("speech")

    // Simulate processing flow
    const steps: ProcessingStep[] = ["speech", "summary", "tasks", "result"]
    let stepIndex = 0

    const interval = setInterval(() => {
      stepIndex++
      if (stepIndex < steps.length) {
        setCurrentProcessStep(steps[stepIndex])
      } else {
        clearInterval(interval)
        setBotState("success")
      }
    }, 1200)
  }

  const handleReset = () => {
    setBotState("idle")
    setMeetingLink("")
    setMeetingTitle("")
    setMeetingDate("")
    setParticipants("")
    setComment("")
    setErrors({})
    setErrorMessage("")
  }

  const handleRetry = () => {
    setErrorMessage("")
    setBotState("idle")
  }

  const simulateError = () => {
    setBotState("error")
    setErrorMessage("Не удалось подключиться к встрече. Проверьте ссылку или попробуйте снова.")
  }

  // Render form (idle state)
  const renderForm = () => (
    <div className="space-y-6">
      {/* Bot Launch Card */}
      <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
        <div className="px-5 py-4 border-b border-border/50 bg-secondary/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Подключить бота к встрече</h2>
              <p className="text-xs text-muted-foreground/70">Заполните информацию о встрече</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Meeting Link - Primary Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/90">
              Ссылка на встречу <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
              <Input
                placeholder="https://meet.google.com/..."
                value={meetingLink}
                onChange={(e) => {
                  setMeetingLink(e.target.value)
                  if (errors.link) setErrors((prev) => ({ ...prev, link: "" }))
                }}
                className={cn(
                  "pl-10 h-11 bg-secondary/30 border-border/50 text-base",
                  errors.link && "border-destructive"
                )}
              />
            </div>
            {errors.link ? (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.link}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground/60">
                Поддерживаются Google Meet, Zoom, Microsoft Teams. После подключения бот запишет встречу и передаст на AI-обработку.
              </p>
            )}
          </div>

          {/* Meeting Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/90">
              Название встречи <span className="text-destructive">*</span>
            </label>
            <Input
              placeholder="Встреча с клиентом — статус внедрения"
              value={meetingTitle}
              onChange={(e) => {
                setMeetingTitle(e.target.value)
                if (errors.title) setErrors((prev) => ({ ...prev, title: "" }))
              }}
              className={cn(
                "h-10 bg-secondary/30 border-border/50",
                errors.title && "border-destructive"
              )}
            />
            {errors.title && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Meeting Date */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/90">Дата встречи</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
                <Input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="pl-10 h-10 bg-secondary/30 border-border/50"
                />
              </div>
            </div>

            {/* Participants */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/90">Участники</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
                <Input
                  placeholder="Алексей, Мария, Клиент"
                  value={participants}
                  onChange={(e) => setParticipants(e.target.value)}
                  className="pl-10 h-10 bg-secondary/30 border-border/50"
                />
              </div>
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/90">Комментарий</label>
            <Textarea
              placeholder="Коротко опишите контекст встречи..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={2}
              className="bg-secondary/30 border-border/50 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Processing Options */}
      <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
        <div className="px-5 py-3 border-b border-border/50 bg-secondary/20">
          <h3 className="text-sm font-semibold text-foreground">Что сделать после встречи</h3>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {processingOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 border border-border/30 cursor-pointer hover:bg-secondary/40 transition-colors"
              >
                <Checkbox
                  checked={enabledProcessingOptions[option.id]}
                  onCheckedChange={(checked) =>
                    setEnabledProcessingOptions((prev) => ({
                      ...prev,
                      [option.id]: !!checked,
                    }))
                  }
                  className="border-border/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <span className="text-sm text-foreground/80">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Connection Options */}
      <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
        <div className="px-5 py-3 border-b border-border/50 bg-secondary/20">
          <h3 className="text-sm font-semibold text-foreground">Параметры подключения</h3>
        </div>
        <div className="p-5">
          <div className="space-y-3">
            {connectionOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-3 cursor-pointer"
              >
                <Checkbox
                  checked={enabledConnectionOptions[option.id]}
                  onCheckedChange={(checked) =>
                    setEnabledConnectionOptions((prev) => ({
                      ...prev,
                      [option.id]: !!checked,
                    }))
                  }
                  className="border-border/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <span className="text-sm text-foreground/80">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Main Actions */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          className="h-10 border-border/50 hover:bg-secondary/60"
        >
          <Save className="h-4 w-4 mr-2" />
          Сохранить как черновик
        </Button>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="h-10"
            onClick={handleReset}
          >
            Отмена
          </Button>
          <Button
            className="h-10 min-w-[160px] bg-primary hover:bg-primary/90"
            onClick={handleSendBot}
          >
            <Send className="h-4 w-4 mr-2" />
            Отправить бота
          </Button>
        </div>
      </div>
    </div>
  )

  // Render connecting state
  const renderConnecting = () => (
    <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 bg-secondary/20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Loader2 className="h-5 w-5 text-primary animate-spin" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Бот подключается к встрече</h2>
            <p className="text-xs text-muted-foreground/70">{meetingTitle}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {connectingSteps.map((step, index) => {
            const stepIndex = connectingSteps.findIndex((s) => s.key === currentConnectStep)
            const isComplete = index < stepIndex
            const isCurrent = step.key === currentConnectStep
            const isPending = index > stepIndex

            return (
              <div key={step.key} className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all",
                    isComplete && "bg-success border-success",
                    isCurrent && "border-primary bg-primary/10",
                    isPending && "border-border/50 bg-secondary/30"
                  )}
                >
                  {isComplete ? (
                    <Check className="h-4 w-4 text-success-foreground" />
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 text-primary animate-spin" />
                  ) : (
                    <Circle className="h-3 w-3 text-muted-foreground/40" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-sm font-medium",
                    isComplete && "text-success",
                    isCurrent && "text-foreground",
                    isPending && "text-muted-foreground/50"
                  )}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-border/30">
          <Button
            variant="outline"
            className="h-9 border-border/50"
            onClick={handleReset}
          >
            <X className="h-4 w-4 mr-2" />
            Отменить подключение
          </Button>
        </div>
      </div>
    </div>
  )

  // Render recording state
  const renderRecording = () => (
    <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 bg-success/5">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
            <Radio className="h-5 w-5 text-success" />
            <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-success animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Бот записывает встречу</h2>
            <p className="text-xs text-muted-foreground/70">{meetingTitle}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground/70">
            <Clock className="h-4 w-4" />
            <span>Начало: {new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-success">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span>Запись активна</span>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-secondary/20 border border-border/30 mb-6">
          <div className="flex items-start gap-3">
            <Sparkles className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <p className="text-sm text-muted-foreground/80">
              После завершения встречи Cortex AI автоматически подготовит транскрипцию, summary и извлечет задачи по итогам обсуждения.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="h-10 border-border/50"
            asChild
          >
            <Link href="/meetings">
              <Eye className="h-4 w-4 mr-2" />
              Открыть статус
            </Link>
          </Button>
          <Button
            className="h-10 bg-amber-600 hover:bg-amber-700 text-white"
            onClick={handleEndRecording}
          >
            <Square className="h-4 w-4 mr-2" />
            Завершить запись
          </Button>
        </div>
      </div>
    </div>
  )

  // Render processing state
  const renderProcessing = () => (
    <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 bg-secondary/20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Встреча завершена, идет обработка</h2>
            <p className="text-xs text-muted-foreground/70">{meetingTitle}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {processingSteps.map((step, index) => {
            const stepIndex = processingSteps.findIndex((s) => s.key === currentProcessStep)
            const isComplete = index < stepIndex
            const isCurrent = step.key === currentProcessStep
            const isPending = index > stepIndex

            return (
              <div key={step.key} className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all",
                    isComplete && "bg-success border-success",
                    isCurrent && "border-primary bg-primary/10",
                    isPending && "border-border/50 bg-secondary/30"
                  )}
                >
                  {isComplete ? (
                    <Check className="h-4 w-4 text-success-foreground" />
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 text-primary animate-spin" />
                  ) : (
                    <Circle className="h-3 w-3 text-muted-foreground/40" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-sm font-medium",
                    isComplete && "text-success",
                    isCurrent && "text-foreground",
                    isPending && "text-muted-foreground/50"
                  )}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )

  // Render success state
  const renderSuccess = () => (
    <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 bg-success/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
            <CheckCircle2 className="h-5 w-5 text-success" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Бот завершил обработку встречи</h2>
            <p className="text-xs text-muted-foreground/70">{meetingTitle}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Result Summary */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
            <FileText className="h-5 w-5 text-success" />
            <span className="text-sm text-foreground/80">Транскрипция готова</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
            <MessageSquare className="h-5 w-5 text-success" />
            <span className="text-sm text-foreground/80">Summary готово</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
            <ListChecks className="h-5 w-5 text-success" />
            <span className="text-sm text-foreground/80">3 задачи извлечены</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
            <Lightbulb className="h-5 w-5 text-primary" />
            <span className="text-sm text-foreground/80">1 follow-up рекомендован</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Button className="h-10 bg-primary hover:bg-primary/90" asChild>
            <Link href="/meetings/history">
              <ArrowRight className="h-4 w-4 mr-2" />
              Открыть результат встречи
            </Link>
          </Button>
          <Button variant="outline" className="h-10 border-border/50" asChild>
            <Link href="/meetings/history">
              <History className="h-4 w-4 mr-2" />
              Перейти в историю
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="h-10"
            onClick={handleReset}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Отправить бота еще раз
          </Button>
        </div>
      </div>
    </div>
  )

  // Render error state
  const renderError = () => (
    <div className="rounded-xl bg-card border border-destructive/30 overflow-hidden">
      <div className="px-5 py-4 border-b border-destructive/20 bg-destructive/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
            <AlertCircle className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Не удалось подключить бота</h2>
            <p className="text-xs text-muted-foreground/70">{meetingTitle || "Встреча"}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-sm text-muted-foreground/80 mb-6">
          {errorMessage || "Проверьте ссылку на встречу или попробуйте снова"}
        </p>

        <div className="flex items-center gap-3">
          <Button
            className="h-10 bg-primary hover:bg-primary/90"
            onClick={handleRetry}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Попробовать снова
          </Button>
          <Button
            variant="outline"
            className="h-10 border-border/50"
            onClick={handleReset}
          >
            Изменить ссылку
          </Button>
        </div>
      </div>
    </div>
  )

  // Render main content based on state
  const renderMainContent = () => {
    switch (botState) {
      case "idle":
        return renderForm()
      case "connecting":
        return renderConnecting()
      case "recording":
        return renderRecording()
      case "processing":
        return renderProcessing()
      case "success":
        return renderSuccess()
      case "error":
        return renderError()
      default:
        return renderForm()
    }
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground/60 mb-2">
            <Link href="/meetings" className="hover:text-foreground transition-colors">
              Встречи
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground/80">Отправить бота</span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold text-foreground mb-1">Отправить бота</h1>
              <p className="text-sm text-muted-foreground/70">
                Добавьте ссылку на встречу, и Cortex AI запишет обсуждение, подготовит summary и задачи по итогам
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" className="h-8 border-border/50" asChild>
                <Link href="/meetings/history">
                  <History className="h-4 w-4 mr-2" />
                  История встреч
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="h-8 border-border/50" asChild>
                <Link href="/meetings/upload">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить запись
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
          {/* Left: Main Content */}
          <div>
            {renderMainContent()}
          </div>

          {/* Right: Helper Panel */}
          <div className="space-y-5">
            {/* How it works */}
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              <div className="px-4 py-3 border-b border-border/50 bg-secondary/20">
                <h3 className="text-sm font-semibold text-foreground">Как это работает</h3>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {howItWorksSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-sm text-muted-foreground/80 pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Expected Results */}
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              <div className="px-4 py-3 border-b border-border/50 bg-secondary/20">
                <h3 className="text-sm font-semibold text-foreground">После встречи вы получите</h3>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {expectedResults.map((result, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/40 shrink-0">
                        <result.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground/90">{result.title}</p>
                        <p className="text-xs text-muted-foreground/60">{result.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Related Links */}
            <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
              <div className="px-4 py-3 border-b border-border/50 bg-secondary/20">
                <h3 className="text-sm font-semibold text-foreground">Связанные разделы</h3>
              </div>
              <div className="p-2">
                <Link
                  href="/meetings/history"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/80">История встреч</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </Link>
                <Link
                  href="/meetings/upload"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/80">Загрузка записи</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </Link>
                <Link
                  href="/meetings"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-secondary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/80">Календарь встреч</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
