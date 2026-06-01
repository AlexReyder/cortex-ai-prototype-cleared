"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import {
  Upload,
  FileAudio,
  FileVideo,
  X,
  Calendar,
  Users,
  Video,
  Mic,
  FileText,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
  Bot,
  History,
  Play,
  ListChecks,
  MessageSquare,
  Lightbulb,
  ChevronRight,
  AlertCircle,
  RefreshCw,
  File,
  Clock,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// Types
type UploadState = "idle" | "selected" | "processing" | "success" | "error"
type ProcessingStep = "upload" | "speech" | "summary" | "tasks" | "result"

interface SelectedFile {
  name: string
  size: string
  type: string
  duration?: string
}

// Processing steps config
const processingSteps: { key: ProcessingStep; label: string }[] = [
  { key: "upload", label: "Загрузка файла" },
  { key: "speech", label: "Распознавание речи" },
  { key: "summary", label: "Подготовка summary" },
  { key: "tasks", label: "Извлечение задач" },
  { key: "result", label: "Формирование результата" },
]

// AI processing options
const processingOptions = [
  { id: "transcript", label: "Подготовить транскрипцию", defaultEnabled: true },
  { id: "summary", label: "Сформировать summary", defaultEnabled: true },
  { id: "tasks", label: "Выделить задачи по итогам", defaultEnabled: true },
  { id: "agreements", label: "Найти ключевые договоренности", defaultEnabled: true },
  { id: "history", label: "Отправить результат в историю встреч", defaultEnabled: true },
  { id: "autoTasks", label: "Создать задачи автоматически", defaultEnabled: false },
]

// Expected results
const expectedResults = [
  {
    icon: FileText,
    title: "Транскрипция",
    description: "Полный текст встречи с разметкой по спикерам и таймкодами",
  },
  {
    icon: MessageSquare,
    title: "Резюме встречи",
    description: "Краткое содержание, ключевые темы и выводы",
  },
  {
    icon: ListChecks,
    title: "Задачи по итогам",
    description: "Извлеченные действия с ответственными и сроками",
  },
  {
    icon: Lightbulb,
    title: "Рекомендации AI",
    description: "Предложения по follow-up действиям и улучшениям",
  },
]

export function MeetingUploadPage() {
  const [uploadState, setUploadState] = useState<UploadState>("idle")
  const [selectedFile, setSelectedFile] = useState<SelectedFile | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [currentStep, setCurrentStep] = useState<ProcessingStep>("upload")
  const [errorMessage, setErrorMessage] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Form state
  const [meetingTitle, setMeetingTitle] = useState("")
  const [meetingDate, setMeetingDate] = useState("")
  const [participants, setParticipants] = useState("")
  const [source, setSource] = useState("")
  const [comment, setComment] = useState("")
  const [enabledOptions, setEnabledOptions] = useState<Record<string, boolean>>(
    Object.fromEntries(processingOptions.map((opt) => [opt.id, opt.defaultEnabled]))
  )

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleFileSelect = (file: File) => {
    // Check file type
    const validTypes = ["audio/mp3", "audio/mpeg", "audio/wav", "audio/m4a", "video/mp4", "audio/x-m4a"]
    const extension = file.name.split(".").pop()?.toLowerCase()
    const validExtensions = ["mp3", "mp4", "wav", "m4a"]

    if (!validExtensions.includes(extension || "")) {
      setErrorMessage("Формат файла не поддерживается")
      setUploadState("error")
      return
    }

    // Check file size (max 500MB)
    if (file.size > 500 * 1024 * 1024) {
      setErrorMessage("Размер файла превышает допустимый лимит (500 МБ)")
      setUploadState("error")
      return
    }

    setSelectedFile({
      name: file.name,
      size: formatFileSize(file.size),
      type: extension?.toUpperCase() || "FILE",
      duration: "~45 мин", // Mock duration
    })
    setUploadState("selected")
    setErrorMessage("")
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " Б"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " КБ"
    return (bytes / (1024 * 1024)).toFixed(1) + " МБ"
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    setUploadState("idle")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleUpload = () => {
    setUploadState("processing")
    setCurrentStep("upload")

    // Simulate processing steps
    const steps: ProcessingStep[] = ["upload", "speech", "summary", "tasks", "result"]
    let stepIndex = 0

    const interval = setInterval(() => {
      stepIndex++
      if (stepIndex < steps.length) {
        setCurrentStep(steps[stepIndex])
      } else {
        clearInterval(interval)
        setUploadState("success")
      }
    }, 1500)
  }

  const handleReset = () => {
    setUploadState("idle")
    setSelectedFile(null)
    setCurrentStep("upload")
    setErrorMessage("")
    setMeetingTitle("")
    setMeetingDate("")
    setParticipants("")
    setSource("")
    setComment("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const toggleOption = (id: string) => {
    setEnabledOptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const getStepStatus = (step: ProcessingStep): "pending" | "active" | "done" => {
    const steps: ProcessingStep[] = ["upload", "speech", "summary", "tasks", "result"]
    const currentIndex = steps.indexOf(currentStep)
    const stepIndex = steps.indexOf(step)

    if (stepIndex < currentIndex) return "done"
    if (stepIndex === currentIndex) return "active"
    return "pending"
  }

  // Render processing state
  if (uploadState === "processing") {
    return (
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground/70 mb-2">
            <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/90">Загрузка записи</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground">Запись обрабатывается</h1>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Cortex AI анализирует запись и подготавливает результаты
          </p>
        </div>

        {/* Processing content */}
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="rounded-xl bg-card border border-border/60 p-8">
              {/* File info */}
              <div className="flex items-center gap-4 mb-8 p-4 rounded-lg bg-secondary/30">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileAudio className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{selectedFile?.name}</p>
                  <p className="text-xs text-muted-foreground/60">{selectedFile?.size} • {selectedFile?.duration}</p>
                </div>
              </div>

              {/* Processing steps */}
              <div className="space-y-4">
                {processingSteps.map((step, index) => {
                  const status = getStepStatus(step.key)
                  return (
                    <div key={step.key} className="flex items-center gap-4">
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-all",
                        status === "done" && "bg-success/20 text-success",
                        status === "active" && "bg-primary/20 text-primary",
                        status === "pending" && "bg-secondary/50 text-muted-foreground/40"
                      )}>
                        {status === "done" ? (
                          <Check className="h-4 w-4" />
                        ) : status === "active" ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <span className="text-xs font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={cn(
                        "text-sm font-medium transition-colors",
                        status === "done" && "text-success",
                        status === "active" && "text-foreground",
                        status === "pending" && "text-muted-foreground/50"
                      )}>
                        {step.label}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Progress indicator */}
              <div className="mt-8">
                <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{
                      width: `${((processingSteps.findIndex((s) => s.key === currentStep) + 1) / processingSteps.length) * 100}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground/60 text-center mt-3">
                  Обработка может занять несколько минут
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Render success state
  if (uploadState === "success") {
    return (
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground/70 mb-2">
            <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/90">Загрузка записи</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground">Запись обработана</h1>
        </div>

        {/* Success content */}
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="w-full max-w-lg text-center">
            <div className="rounded-xl bg-card border border-border/60 p-8">
              {/* Success icon */}
              <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>

              <h2 className="text-lg font-semibold text-foreground mb-2">
                Запись успешно обработана
              </h2>
              <p className="text-sm text-muted-foreground/70 mb-8">
                Cortex AI подготовил транскрипцию, summary и задачи по итогам встречи.
              </p>

              {/* Results preview */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="p-3 rounded-lg bg-secondary/30 text-left">
                  <FileText className="h-4 w-4 text-primary mb-2" />
                  <p className="text-xs font-medium text-foreground">Транскрипция</p>
                  <p className="text-[10px] text-muted-foreground/60">Готова</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/30 text-left">
                  <MessageSquare className="h-4 w-4 text-primary mb-2" />
                  <p className="text-xs font-medium text-foreground">Summary</p>
                  <p className="text-[10px] text-muted-foreground/60">Готово</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/30 text-left">
                  <ListChecks className="h-4 w-4 text-success mb-2" />
                  <p className="text-xs font-medium text-foreground">Задачи</p>
                  <p className="text-[10px] text-muted-foreground/60">3 задачи</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/30 text-left">
                  <Sparkles className="h-4 w-4 text-violet-400 mb-2" />
                  <p className="text-xs font-medium text-foreground">AI рекомендации</p>
                  <p className="text-[10px] text-muted-foreground/60">2 предложения</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button className="w-full" asChild>
                  <Link href="/meetings/result/1">
                    <Play className="h-4 w-4 mr-2" />
                    Открыть результат встречи
                  </Link>
                </Button>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" asChild>
                    <Link href="/meetings/history">
                      <History className="h-4 w-4 mr-2" />
                      История встреч
                    </Link>
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={handleReset}>
                    <Upload className="h-4 w-4 mr-2" />
                    Загрузить еще
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Render error state
  if (uploadState === "error") {
    return (
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground/70 mb-2">
            <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/90">Загрузка записи</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground">Ошибка загрузки</h1>
        </div>

        {/* Error content */}
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="w-full max-w-md text-center">
            <div className="rounded-xl bg-card border border-border/60 p-8">
              {/* Error icon */}
              <div className="h-16 w-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>

              <h2 className="text-lg font-semibold text-foreground mb-2">
                Не удалось загрузить файл
              </h2>
              <p className="text-sm text-muted-foreground/70 mb-8">
                {errorMessage || "Произошла ошибка при загрузке файла. Пожалуйста, попробуйте еще раз."}
              </p>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={handleReset}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Попробовать снова
                </Button>
                <Button className="flex-1" onClick={() => fileInputRef.current?.click()}>
                  <File className="h-4 w-4 mr-2" />
                  Выбрать другой файл
                </Button>
              </div>
            </div>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,.mp4,.wav,.m4a"
          className="hidden"
          onChange={handleFileInputChange}
        />
      </div>
    )
  }

  // Render idle/selected state (main form)
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-muted-foreground/70 mb-2">
              <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground/90">Загрузка записи</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground">Загрузка записи</h1>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Загрузите запись встречи, чтобы Cortex AI подготовил транскрипцию, summary и задачи по итогам
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/meetings/history">
                <History className="h-4 w-4 mr-2" />
                История встреч
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/meetings/bot">
                <Bot className="h-4 w-4 mr-2" />
                Отправить бота
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 p-6">
          {/* Left: Main form */}
          <div className="space-y-6">
            {/* Upload zone */}
            <div className="rounded-xl bg-card border border-border/60 p-6">
              <h2 className="text-sm font-semibold text-foreground mb-4">Файл записи встречи</h2>

              {uploadState === "idle" ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={cn(
                    "border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer",
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:border-primary/50 hover:bg-secondary/20"
                  )}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="h-14 w-14 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                    <Upload className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-foreground mb-2">
                    Перетащите файл сюда или выберите запись вручную
                  </p>
                  <p className="text-xs text-muted-foreground/60 mb-4">
                    Поддерживаются форматы: MP3, MP4, WAV, M4A
                  </p>
                  <Button variant="outline" size="sm">
                    Выбрать файл
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/30 border border-border/40">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    {selectedFile?.type === "MP4" ? (
                      <FileVideo className="h-6 w-6 text-primary" />
                    ) : (
                      <FileAudio className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{selectedFile?.name}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground/60 mt-0.5">
                      <span>{selectedFile?.type}</span>
                      <span>{selectedFile?.size}</span>
                      {selectedFile?.duration && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {selectedFile.duration}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Заменить
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={handleRemoveFile}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept=".mp3,.mp4,.wav,.m4a"
                className="hidden"
                onChange={handleFileInputChange}
              />
            </div>

            {/* Meeting context form */}
            <div className="rounded-xl bg-card border border-border/60 p-6">
              <h2 className="text-sm font-semibold text-foreground mb-4">Контекст встречи</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground/70 mb-1.5 block">
                    Название встречи
                  </label>
                  <Input
                    placeholder="Встреча с клиентом — статус внедрения"
                    value={meetingTitle}
                    onChange={(e) => setMeetingTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground/70 mb-1.5 block">
                    Дата встречи
                  </label>
                  <Input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground/70 mb-1.5 block">
                    Источник
                  </label>
                  <Select value={source} onValueChange={setSource}>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите источник" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="google_meet">Google Meet</SelectItem>
                      <SelectItem value="zoom">Zoom</SelectItem>
                      <SelectItem value="teams">Teams</SelectItem>
                      <SelectItem value="dictaphone">Диктофон</SelectItem>
                      <SelectItem value="other">Другая запись</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground/70 mb-1.5 block">
                    Участники
                  </label>
                  <Input
                    placeholder="Алексей, Мария, Клиент"
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted-foreground/70 mb-1.5 block">
                    Комментарий
                  </label>
                  <Textarea
                    placeholder="Коротко опишите контекст встречи"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={2}
                  />
                </div>
              </div>
            </div>

            {/* AI processing options */}
            <div className="rounded-xl bg-card border border-border/60 p-6">
              <h2 className="text-sm font-semibold text-foreground mb-4">Что сделать после загрузки</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {processingOptions.map((option) => (
                  <label
                    key={option.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                      enabledOptions[option.id]
                        ? "border-primary/40 bg-primary/5"
                        : "border-border/40 hover:border-border/60"
                    )}
                  >
                    <Checkbox
                      checked={enabledOptions[option.id]}
                      onCheckedChange={() => toggleOption(option.id)}
                    />
                    <span className="text-sm text-foreground">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Expected results */}
            <div className="rounded-xl bg-card border border-border/60 p-6">
              <h2 className="text-sm font-semibold text-foreground mb-4">Что вы получите</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {expectedResults.map((result) => (
                  <div
                    key={result.title}
                    className="p-4 rounded-lg bg-secondary/20 border border-border/30"
                  >
                    <result.icon className="h-5 w-5 text-primary mb-3" />
                    <p className="text-sm font-medium text-foreground mb-1">{result.title}</p>
                    <p className="text-xs text-muted-foreground/60 leading-relaxed">
                      {result.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <Button variant="ghost" asChild>
                <Link href="/meetings">Отмена</Link>
              </Button>
              <div className="flex items-center gap-3">
                <Button variant="outline" disabled={!selectedFile}>
                  Сохранить как черновик
                </Button>
                <Button
                  disabled={!selectedFile}
                  onClick={handleUpload}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Загрузить и обработать
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Helper panel */}
          <div className="space-y-6">
            {/* Tips */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Подсказки</h3>
              <div className="space-y-3">
                <div className="flex gap-3 text-xs text-muted-foreground/70">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Lightbulb className="h-3 w-3 text-primary" />
                  </div>
                  <p>Чем точнее название и контекст встречи, тем полезнее будет результат</p>
                </div>
                <div className="flex gap-3 text-xs text-muted-foreground/70">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <History className="h-3 w-3 text-primary" />
                  </div>
                  <p>После обработки запись появится в истории встреч</p>
                </div>
                <div className="flex gap-3 text-xs text-muted-foreground/70">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="h-3 w-3 text-primary" />
                  </div>
                  <p>Cortex AI может выделить задачи и договоренности автоматически</p>
                </div>
              </div>
            </div>

            {/* Result preview */}
            <div className="rounded-xl bg-card border border-border/60 p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Результат будет включать</h3>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <FileText className="h-4 w-4 text-muted-foreground/60" />
                  <span>Транскрипцию</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <MessageSquare className="h-4 w-4 text-muted-foreground/60" />
                  <span>Summary</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <ListChecks className="h-4 w-4 text-muted-foreground/60" />
                  <span>Задачи</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <Lightbulb className="h-4 w-4 text-muted-foreground/60" />
                  <span>Рекомендации</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-border/40">
                <Button variant="ghost" size="sm" className="w-full justify-start text-xs" asChild>
                  <Link href="/meetings/history">
                    <ArrowRight className="h-3.5 w-3.5 mr-2" />
                    Открыть историю встреч
                  </Link>
                </Button>
              </div>
            </div>

            {/* Supported formats */}
            <div className="rounded-xl bg-secondary/20 border border-border/40 p-5">
              <h3 className="text-xs font-medium text-muted-foreground/70 mb-3">Поддерживаемые форматы</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-[10px]">MP3</Badge>
                <Badge variant="secondary" className="text-[10px]">MP4</Badge>
                <Badge variant="secondary" className="text-[10px]">WAV</Badge>
                <Badge variant="secondary" className="text-[10px]">M4A</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground/50 mt-3">
                Максимальный размер файла: 500 МБ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
