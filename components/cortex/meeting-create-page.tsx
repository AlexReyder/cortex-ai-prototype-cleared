"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Calendar,
  Clock,
  Users,
  Video,
  Link as LinkIcon,
  MapPin,
  Bell,
  MessageSquare,
  Bot,
  Sparkles,
  CheckCircle2,
  FileText,
  ListTodo,
  Lightbulb,
  ArrowRight,
  ChevronRight,
  Play,
  Mic,
  AlertCircle,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Types
type MeetingMode = "schedule" | "now"
type SuccessType = "created" | "started" | null

interface FormErrors {
  title?: string
  date?: string
  time?: string
  link?: string
}

// Context panel tips
const scheduleTips = [
  {
    icon: Lightbulb,
    text: "Хорошее название встречи помогает AI точнее сформировать summary",
  },
  {
    icon: Bot,
    text: "Если встреча пройдёт онлайн, можно сразу добавить ссылку и отправить бота",
  },
  {
    icon: Sparkles,
    text: "После завершения встречи Cortex AI сможет подготовить summary и задачи",
  },
]

const nowTips = [
  {
    icon: Lightbulb,
    text: "Быстрый запуск подходит для внутренних sync-встреч и срочных созвонов",
  },
  {
    icon: ArrowRight,
    text: "После встречи можно сразу перейти к экрану результата",
  },
  {
    icon: Sparkles,
    text: "AI может автоматически извлечь договорённости и задачи",
  },
]

const outcomes = [
  { icon: FileText, label: "Транскрипция" },
  { icon: MessageSquare, label: "Резюме встречи" },
  { icon: ListTodo, label: "Задачи по итогам" },
  { icon: Sparkles, label: "Рекомендации AI" },
]

// Main page component
export function MeetingCreatePage() {
  const router = useRouter()
  const [mode, setMode] = useState<MeetingMode>("schedule")
  const [success, setSuccess] = useState<SuccessType>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  
  // Form state - Schedule mode
  const [scheduleForm, setScheduleForm] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    participants: "",
    link: "",
    format: "online",
    reminder: "30min",
    comment: "",
    autoRecord: true,
    autoProcess: true,
    extractTasks: true,
    sendBot: false,
  })
  
  // Form state - Now mode
  const [nowForm, setNowForm] = useState({
    title: "",
    participants: "",
    link: "",
    comment: "",
    startRecording: true,
    sendBot: false,
    extractTasks: true,
  })

  const validateScheduleForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!scheduleForm.title.trim()) {
      newErrors.title = "Укажите название встречи"
    }
    if (!scheduleForm.date) {
      newErrors.date = "Укажите дату"
    }
    if (!scheduleForm.startTime) {
      newErrors.time = "Укажите время начала"
    }
    if (scheduleForm.format === "online" && scheduleForm.sendBot && !scheduleForm.link.trim()) {
      newErrors.link = "Добавьте ссылку на встречу"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateNowForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!nowForm.title.trim()) {
      newErrors.title = "Укажите название встречи"
    }
    if (nowForm.sendBot && !nowForm.link.trim()) {
      newErrors.link = "Добавьте ссылку на встречу"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCreateMeeting = () => {
    if (validateScheduleForm()) {
      setSuccess("created")
    }
  }

  const handleStartMeeting = () => {
    if (validateNowForm()) {
      setSuccess("started")
    }
  }

  const handleCancel = () => {
    router.push("/meetings")
  }

  const resetForm = () => {
    setSuccess(null)
    setErrors({})
    if (mode === "schedule") {
      setScheduleForm({
        title: "",
        description: "",
        date: "",
        startTime: "",
        endTime: "",
        participants: "",
        link: "",
        format: "online",
        reminder: "30min",
        comment: "",
        autoRecord: true,
        autoProcess: true,
        extractTasks: true,
        sendBot: false,
      })
    } else {
      setNowForm({
        title: "",
        participants: "",
        link: "",
        comment: "",
        startRecording: true,
        sendBot: false,
        extractTasks: true,
      })
    }
  }

  // Success state
  if (success) {
    return (
      <SuccessState 
        type={success} 
        onReset={resetForm}
      />
    )
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] -m-5 lg:-m-8">
      {/* Main Content */}
      <div className="flex-1 overflow-auto p-5 lg:p-8">
        <div className="max-w-3xl">
          {/* Header */}
          <div className="mb-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Link href="/meetings" className="hover:text-foreground transition-colors">
                Встречи
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">Создание встречи</span>
            </div>
            
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Создание встречи
            </h1>
            <p className="text-sm text-muted-foreground/80 mt-1">
              Запланируйте встречу или быстро запустите встречу прямо сейчас
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-1 p-1 bg-secondary/40 rounded-lg w-fit mb-8">
            <button
              onClick={() => { setMode("schedule"); setErrors({}) }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                mode === "schedule"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Calendar className="h-4 w-4" />
              Запланировать встречу
            </button>
            <button
              onClick={() => { setMode("now"); setErrors({}) }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                mode === "now"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Play className="h-4 w-4" />
              Встреча сейчас
            </button>
          </div>

          {/* Form Content */}
          {mode === "schedule" ? (
            <ScheduleForm 
              form={scheduleForm}
              setForm={setScheduleForm}
              errors={errors}
              onCreate={handleCreateMeeting}
              onCancel={handleCancel}
            />
          ) : (
            <NowForm
              form={nowForm}
              setForm={setNowForm}
              errors={errors}
              onStart={handleStartMeeting}
              onCancel={handleCancel}
            />
          )}
        </div>
      </div>

      {/* Context Panel */}
      <aside className="hidden xl:flex w-80 flex-col bg-card/30 border-l border-border/50 p-5">
        <ContextPanel mode={mode} />
      </aside>
    </div>
  )
}

// Schedule Form Component
function ScheduleForm({ 
  form, 
  setForm, 
  errors, 
  onCreate, 
  onCancel 
}: { 
  form: typeof MeetingCreatePage extends () => JSX.Element ? never : any
  setForm: (form: any) => void
  errors: FormErrors
  onCreate: () => void
  onCancel: () => void
}) {
  const updateField = (field: string, value: any) => {
    setForm({ ...form, [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Main Info */}
      <div className="rounded-xl bg-card border border-border/60 p-5 space-y-5">
        <h2 className="text-[15px] font-semibold text-foreground">Основная информация</h2>
        
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title" className="text-sm text-foreground/90">
            Название встречи <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            placeholder="Встреча с клиентом — статус внедрения"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className={cn(
              "h-10 bg-secondary/40 border-border/40",
              errors.title && "border-destructive focus-visible:ring-destructive"
            )}
          />
          {errors.title && (
            <p className="text-xs text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm text-foreground/90">
            Описание
          </Label>
          <Textarea
            id="description"
            placeholder="Коротко опишите цель встречи"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="min-h-[80px] bg-secondary/40 border-border/40 resize-none"
          />
        </div>
      </div>

      {/* Date & Time */}
      <div className="rounded-xl bg-card border border-border/60 p-5 space-y-5">
        <h2 className="text-[15px] font-semibold text-foreground">Дата и время</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm text-foreground/90">
              Дата <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => updateField("date", e.target.value)}
                className={cn(
                  "h-10 pl-10 bg-secondary/40 border-border/40",
                  errors.date && "border-destructive"
                )}
              />
            </div>
            {errors.date && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.date}
              </p>
            )}
          </div>

          {/* Start Time */}
          <div className="space-y-2">
            <Label htmlFor="startTime" className="text-sm text-foreground/90">
              Время начала <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="startTime"
                type="time"
                value={form.startTime}
                onChange={(e) => updateField("startTime", e.target.value)}
                className={cn(
                  "h-10 pl-10 bg-secondary/40 border-border/40",
                  errors.time && "border-destructive"
                )}
              />
            </div>
            {errors.time && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.time}
              </p>
            )}
          </div>

          {/* End Time */}
          <div className="space-y-2">
            <Label htmlFor="endTime" className="text-sm text-foreground/90">
              Время окончания
            </Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="endTime"
                type="time"
                value={form.endTime}
                onChange={(e) => updateField("endTime", e.target.value)}
                className="h-10 pl-10 bg-secondary/40 border-border/40"
              />
            </div>
          </div>
        </div>

        {/* Reminder */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground/90">Напоминание</Label>
          <Select value={form.reminder} onValueChange={(v) => updateField("reminder", v)}>
            <SelectTrigger className="h-10 bg-secondary/40 border-border/40 w-full sm:w-48">
              <Bell className="h-4 w-4 text-muted-foreground/60 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10min">За 10 минут</SelectItem>
              <SelectItem value="30min">За 30 минут</SelectItem>
              <SelectItem value="1hour">За 1 час</SelectItem>
              <SelectItem value="none">Без напоминания</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Participants & Link */}
      <div className="rounded-xl bg-card border border-border/60 p-5 space-y-5">
        <h2 className="text-[15px] font-semibold text-foreground">Участники и подключение</h2>
        
        {/* Participants */}
        <div className="space-y-2">
          <Label htmlFor="participants" className="text-sm text-foreground/90">
            Участники
          </Label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="participants"
              placeholder="Добавьте участников"
              value={form.participants}
              onChange={(e) => updateField("participants", e.target.value)}
              className="h-10 pl-10 bg-secondary/40 border-border/40"
            />
          </div>
        </div>

        {/* Format */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground/90">Формат</Label>
          <div className="flex gap-2">
            {[
              { value: "online", label: "Онлайн", icon: Video },
              { value: "offline", label: "Офлайн", icon: MapPin },
              { value: "hybrid", label: "Гибрид", icon: Users },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField("format", option.value)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border",
                  form.format === option.value
                    ? "bg-primary/10 border-primary/40 text-primary"
                    : "bg-secondary/30 border-border/40 text-muted-foreground hover:bg-secondary/50"
                )}
              >
                <option.icon className="h-4 w-4" />
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Meeting Link */}
        {form.format !== "offline" && (
          <div className="space-y-2">
            <Label htmlFor="link" className="text-sm text-foreground/90">
              Ссылка на встречу {form.sendBot && <span className="text-destructive">*</span>}
            </Label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="link"
                placeholder="Вставьте ссылку Google Meet / Zoom / Teams"
                value={form.link}
                onChange={(e) => updateField("link", e.target.value)}
                className={cn(
                  "h-10 pl-10 bg-secondary/40 border-border/40",
                  errors.link && "border-destructive",
                  form.sendBot && "ring-1 ring-primary/30"
                )}
              />
            </div>
            {errors.link && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.link}
              </p>
            )}
            {form.sendBot && !errors.link && (
              <p className="text-xs text-primary/80 flex items-center gap-1">
                <Bot className="h-3 w-3" />
                Бот будет отправлен по этой ссылке
              </p>
            )}
          </div>
        )}

        {/* Comment */}
        <div className="space-y-2">
          <Label htmlFor="comment" className="text-sm text-foreground/90">
            Комментарий
          </Label>
          <Textarea
            id="comment"
            placeholder="Дополнительные детали"
            value={form.comment}
            onChange={(e) => updateField("comment", e.target.value)}
            className="min-h-[60px] bg-secondary/40 border-border/40 resize-none"
          />
        </div>
      </div>

      {/* AI Options */}
      <div className="rounded-xl bg-card border border-border/60 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ai" />
          <h2 className="text-[15px] font-semibold text-foreground">Настройки AI</h2>
        </div>
        
        <div className="space-y-3">
          <ToggleOption
            checked={form.autoRecord}
            onChange={(v) => updateField("autoRecord", v)}
            icon={Mic}
            label="Записать встречу автоматически"
            description={form.autoRecord ? "Запись начнётся автоматически" : undefined}
          />
          <ToggleOption
            checked={form.autoProcess}
            onChange={(v) => updateField("autoProcess", v)}
            icon={Sparkles}
            label="Обработать результат AI"
          />
          <ToggleOption
            checked={form.extractTasks}
            onChange={(v) => updateField("extractTasks", v)}
            icon={ListTodo}
            label="Извлечь задачи после встречи"
          />
          <ToggleOption
            checked={form.sendBot}
            onChange={(v) => updateField("sendBot", v)}
            icon={Bot}
            label="Отправить бота по ссылке автоматически"
            description={form.sendBot ? "Требуется ссылка на встречу" : undefined}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
          Сохранить как черновик
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel}>
            Отмена
          </Button>
          <Button onClick={onCreate} className="bg-primary hover:bg-primary/90">
            <Calendar className="h-4 w-4 mr-2" />
            Создать встречу
          </Button>
        </div>
      </div>
    </div>
  )
}

// Now Form Component
function NowForm({
  form,
  setForm,
  errors,
  onStart,
  onCancel,
}: {
  form: any
  setForm: (form: any) => void
  errors: FormErrors
  onStart: () => void
  onCancel: () => void
}) {
  const updateField = (field: string, value: any) => {
    setForm({ ...form, [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Quick Start Card */}
      <div className="rounded-xl bg-card border border-border/60 p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/15">
              <Play className="h-4 w-4 text-success" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Встреча сейчас</h2>
          </div>
          <p className="text-sm text-muted-foreground/80 ml-10">
            Быстрый запуск встречи с записью и последующей AI-обработкой
          </p>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="now-title" className="text-sm text-foreground/90">
            Название встречи <span className="text-destructive">*</span>
          </Label>
          <Input
            id="now-title"
            placeholder="Срочный sync / Созвон с командой"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className={cn(
              "h-11 bg-secondary/40 border-border/40 text-base",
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

        {/* Participants */}
        <div className="space-y-2">
          <Label htmlFor="now-participants" className="text-sm text-foreground/90">
            Участники
          </Label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="now-participants"
              placeholder="Добавьте участников"
              value={form.participants}
              onChange={(e) => updateField("participants", e.target.value)}
              className="h-10 pl-10 bg-secondary/40 border-border/40"
            />
          </div>
        </div>

        {/* Meeting Link */}
        <div className="space-y-2">
          <Label htmlFor="now-link" className="text-sm text-foreground/90">
            Ссылка на встречу {form.sendBot && <span className="text-destructive">*</span>}
          </Label>
          <div className="relative">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="now-link"
              placeholder="Вставьте ссылку Google Meet / Zoom / Teams"
              value={form.link}
              onChange={(e) => updateField("link", e.target.value)}
              className={cn(
                "h-10 pl-10 bg-secondary/40 border-border/40",
                errors.link && "border-destructive",
                form.sendBot && "ring-1 ring-primary/30"
              )}
            />
          </div>
          {errors.link && (
            <p className="text-xs text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errors.link}
            </p>
          )}
        </div>

        {/* Comment */}
        <div className="space-y-2">
          <Label htmlFor="now-comment" className="text-sm text-foreground/90">
            Комментарий
          </Label>
          <Textarea
            id="now-comment"
            placeholder="Дополнительные детали"
            value={form.comment}
            onChange={(e) => updateField("comment", e.target.value)}
            className="min-h-[60px] bg-secondary/40 border-border/40 resize-none"
          />
        </div>
      </div>

      {/* Quick Options */}
      <div className="rounded-xl bg-card border border-border/60 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ai" />
          <h2 className="text-[15px] font-semibold text-foreground">Быстрые настройки</h2>
        </div>
        
        <div className="space-y-3">
          <ToggleOption
            checked={form.startRecording}
            onChange={(v) => updateField("startRecording", v)}
            icon={Mic}
            label="Начать запись сразу"
            description={form.startRecording ? "Запись начнётся автоматически" : undefined}
          />
          <ToggleOption
            checked={form.sendBot}
            onChange={(v) => updateField("sendBot", v)}
            icon={Bot}
            label="Отправить бота"
            description={form.sendBot ? "Требуется ссылка на встречу" : undefined}
          />
          <ToggleOption
            checked={form.extractTasks}
            onChange={(v) => updateField("extractTasks", v)}
            icon={ListTodo}
            label="Сформировать задачи после завершения"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button variant="outline" onClick={onCancel}>
          Отмена
        </Button>
        <Button onClick={onStart} className="bg-success hover:bg-success/90 text-success-foreground">
          <Play className="h-4 w-4 mr-2" />
          Начать встречу
        </Button>
      </div>
    </div>
  )
}

// Toggle Option Component
function ToggleOption({
  checked,
  onChange,
  icon: Icon,
  label,
  description,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  icon: any
  label: string
  description?: string
}) {
  return (
    <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
      <div className="flex items-center gap-3">
        <Icon className={cn("h-4 w-4", checked ? "text-primary" : "text-muted-foreground/60")} />
        <div>
          <span className="text-sm font-medium text-foreground/90">{label}</span>
          {description && (
            <p className="text-xs text-muted-foreground/70">{description}</p>
          )}
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  )
}

// Context Panel Component
function ContextPanel({ mode }: { mode: MeetingMode }) {
  const tips = mode === "schedule" ? scheduleTips : nowTips

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4">Подсказки</h3>
        <div className="space-y-3">
          {tips.map((tip, i) => (
            <div key={i} className="flex gap-3 p-3 rounded-lg bg-secondary/30">
              <tip.icon className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-[13px] text-foreground/80 leading-relaxed">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border/40">
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Что получится после встречи
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {outcomes.map((item, i) => (
            <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-ai/8 border border-ai/15">
              <item.icon className="h-4 w-4 text-ai" />
              <span className="text-xs font-medium text-foreground/80">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border/40">
        <h3 className="text-sm font-semibold text-foreground mb-3">Быстрые ссылки</h3>
        <div className="space-y-1.5">
          <Link 
            href="/meetings" 
            className="flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary transition-colors"
          >
            <Calendar className="h-4 w-4" />
            Календарь встреч
          </Link>
          <Link 
            href="/meetings/history" 
            className="flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary transition-colors"
          >
            <FileText className="h-4 w-4" />
            История встреч
          </Link>
          <Link 
            href="/meetings/bot" 
            className="flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary transition-colors"
          >
            <Bot className="h-4 w-4" />
            Настройки бота
          </Link>
        </div>
      </div>
    </div>
  )
}

// Success State Component
function SuccessState({ 
  type, 
  onReset 
}: { 
  type: "created" | "started"
  onReset: () => void
}) {
  const router = useRouter()
  const isCreated = type === "created"

  return (
    <div className="flex h-[calc(100vh-3.5rem)] -m-5 lg:-m-8 items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        <div className={cn(
          "flex h-16 w-16 items-center justify-center rounded-2xl mx-auto mb-6",
          isCreated ? "bg-primary/15" : "bg-success/15"
        )}>
          <CheckCircle2 className={cn(
            "h-8 w-8",
            isCreated ? "text-primary" : "text-success"
          )} />
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2">
          {isCreated ? "Встреча создана" : "Встреча запущена"}
        </h2>
        <p className="text-sm text-muted-foreground mb-8">
          {isCreated 
            ? "Встреча добавлена в календарь. Участники получат уведомление." 
            : "Запись начата. После завершения встреча будет обработана AI."}
        </p>

        <div className="flex flex-col gap-3">
          {isCreated ? (
            <>
              <Button 
                onClick={() => router.push("/meetings")}
                className="w-full"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Перейти в календарь
              </Button>
              <Button 
                variant="outline"
                onClick={() => router.push("/meetings/1")}
                className="w-full"
              >
                Открыть встречу
              </Button>
              <Button 
                variant="ghost"
                onClick={onReset}
                className="w-full text-muted-foreground"
              >
                Создать ещё одну
              </Button>
            </>
          ) : (
            <>
              <Button 
                onClick={() => router.push("/meetings/live")}
                className="w-full bg-success hover:bg-success/90"
              >
                <Play className="h-4 w-4 mr-2" />
                Перейти к записи
              </Button>
              <Button 
                variant="outline"
                onClick={() => router.push("/meetings/result/1")}
                className="w-full"
              >
                Открыть результат позже
              </Button>
              <Button 
                variant="ghost"
                onClick={() => router.push("/meetings")}
                className="w-full text-muted-foreground"
              >
                Вернуться в календарь
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Export wrapper with AI panel disabled
export function MeetingCreatePageWithShell() {
  return <MeetingCreatePage />
}
