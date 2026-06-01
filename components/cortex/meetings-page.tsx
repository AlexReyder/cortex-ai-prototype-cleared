"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Video,
  Search,
  Filter,
  Users,
  Clock,
  Play,
  FileText,
  Upload,
  Bot,
  ExternalLink,
  X,
  Sparkles,
  ArrowRight,
  LayoutGrid,
  List,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
  History,
  Link as LinkIcon,
  CalendarPlus,
  Mic,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Types
type MeetingStatus = "scheduled" | "live" | "processed" | "needs_summary"

interface Meeting {
  id: string
  title: string
  date: Date
  startTime: string
  endTime: string
  participants: number
  status: MeetingStatus
  link?: string
  source?: string
  hasRecording?: boolean
  taskCount?: number
}

// Mock data
const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
const hours = Array.from({ length: 12 }, (_, i) => i + 8) // 8:00 - 19:00

const mockMeetings: Meeting[] = [
  {
    id: "1",
    title: "Операционный sync",
    date: new Date(2026, 2, 23),
    startTime: "09:00",
    endTime: "09:30",
    participants: 5,
    status: "processed",
    source: "Google Meet",
    hasRecording: true,
    taskCount: 3,
  },
  {
    id: "2",
    title: "Встреча с клиентом",
    date: new Date(2026, 2, 23),
    startTime: "11:00",
    endTime: "12:00",
    participants: 3,
    status: "needs_summary",
    source: "Zoom",
    hasRecording: true,
    taskCount: 0,
  },
  {
    id: "3",
    title: "Обсуждение приоритетов недели",
    date: new Date(2026, 2, 24),
    startTime: "10:00",
    endTime: "11:00",
    participants: 8,
    status: "scheduled",
    link: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: "4",
    title: "Планирование запуска",
    date: new Date(2026, 2, 24),
    startTime: "14:00",
    endTime: "15:30",
    participants: 6,
    status: "scheduled",
    link: "https://zoom.us/j/123456789",
  },
  {
    id: "5",
    title: "Финансовый обзор",
    date: new Date(2026, 2, 25),
    startTime: "09:00",
    endTime: "10:00",
    participants: 4,
    status: "scheduled",
    source: "Google Meet",
  },
  {
    id: "6",
    title: "Внутренний статус по внедрению",
    date: new Date(2026, 2, 25),
    startTime: "15:00",
    endTime: "16:00",
    participants: 7,
    status: "live",
    link: "https://meet.google.com/xyz-uvwx-rst",
  },
  {
    id: "7",
    title: "Демо для партнера",
    date: new Date(2026, 2, 26),
    startTime: "11:00",
    endTime: "12:00",
    participants: 4,
    status: "scheduled",
  },
  {
    id: "8",
    title: "Ретроспектива спринта",
    date: new Date(2026, 2, 27),
    startTime: "16:00",
    endTime: "17:00",
    participants: 10,
    status: "scheduled",
  },
]

const upcomingMeetings = [
  {
    id: "6",
    title: "Внутренний статус по внедрению",
    time: "15:00",
    participants: 7,
    status: "live" as MeetingStatus,
  },
  {
    id: "3",
    title: "Обсуждение приоритетов недели",
    time: "Завтра, 10:00",
    participants: 8,
    status: "scheduled" as MeetingStatus,
  },
  {
    id: "4",
    title: "Планирование запуска",
    time: "Завтра, 14:00",
    participants: 6,
    status: "scheduled" as MeetingStatus,
  },
  {
    id: "5",
    title: "Финансовый обзор",
    time: "26 марта, 09:00",
    participants: 4,
    status: "scheduled" as MeetingStatus,
  },
]

// Helpers - Unified status badge component
function getStatusBadge(status: MeetingStatus) {
  // Common base: h-[18px], px-1.5, text-[9px], rounded-sm, consistent icon size
  const base = "inline-flex items-center justify-center h-[18px] px-1.5 text-[9px] font-semibold uppercase tracking-wide rounded-sm whitespace-nowrap"
  
  switch (status) {
    case "live":
      return (
        <span className={cn(base, "bg-success/20 text-success")}>
          <span className="relative flex h-1.5 w-1.5 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success"></span>
          </span>
          Идет
        </span>
      )
    case "processed":
      return (
        <span className={cn(base, "bg-success/15 text-success")}>
          <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
          Готово
        </span>
      )
    case "needs_summary":
      return (
        <span className={cn(base, "bg-warning/15 text-warning")}>
          <AlertCircle className="h-2.5 w-2.5 mr-1" />
          Summary
        </span>
      )
    default:
      return null
  }
}

function getStatusColor(status: MeetingStatus) {
  switch (status) {
    case "live":
      return "border-l-success bg-success/5"
    case "processed":
      return "border-l-success/50 bg-success/5"
    case "needs_summary":
      return "border-l-warning bg-warning/5"
    default:
      return "border-l-primary/50 bg-primary/5"
  }
}

// Components
function MeetingsPage() {
  const [view, setView] = useState<"day" | "week" | "month">("week")
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 25)) // March 25, 2026
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showNowModal, setShowNowModal] = useState(false)
  const [filters, setFilters] = useState({
    myTeam: false,
    onlyMine: false,
    withRecording: false,
    needsProcessing: false,
  })

  // Get week dates
  const weekDates = useMemo(() => {
    const start = new Date(currentDate)
    const day = start.getDay()
    const diff = start.getDate() - day + (day === 0 ? -6 : 1)
    start.setDate(diff)

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start)
      date.setDate(start.getDate() + i)
      return date
    })
  }, [currentDate])

  // Period label based on view
  const periodLabel = useMemo(() => {
    if (view === "day") {
      return currentDate.toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    }
    if (view === "month") {
      return currentDate.toLocaleDateString("ru-RU", {
        month: "long",
        year: "numeric",
      })
    }
    // Week view
    const start = weekDates[0]
    const end = weekDates[6]
    const startMonth = start.toLocaleDateString("ru-RU", { month: "short" })
    const endMonth = end.toLocaleDateString("ru-RU", { month: "short" })
    
    if (startMonth === endMonth) {
      return `${start.getDate()} – ${end.getDate()} ${endMonth} ${end.getFullYear()}`
    }
    return `${start.getDate()} ${startMonth} – ${end.getDate()} ${endMonth} ${end.getFullYear()}`
  }, [view, currentDate, weekDates])

  // Navigate based on view
  const navigate = (direction: number) => {
    const newDate = new Date(currentDate)
    if (view === "day") {
      newDate.setDate(newDate.getDate() + direction)
    } else if (view === "week") {
      newDate.setDate(newDate.getDate() + direction * 7)
    } else {
      newDate.setMonth(newDate.getMonth() + direction)
    }
    setCurrentDate(newDate)
  }

  const goToToday = () => {
    setCurrentDate(new Date(2026, 2, 25))
  }

  // Get month dates for month view
  const monthDates = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    
    // Get the Monday before the first day of the month
    const startDate = new Date(firstDay)
    const dayOfWeek = firstDay.getDay()
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
    startDate.setDate(firstDay.getDate() + diff)
    
    // Generate 6 weeks of dates (42 days)
    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      return date
    })
  }, [currentDate])

  // Get meetings for the selected day (for day view)
  const dayMeetings = useMemo(() => {
    return mockMeetings
      .filter(
        (m) =>
          m.date.getDate() === currentDate.getDate() &&
          m.date.getMonth() === currentDate.getMonth() &&
          m.date.getFullYear() === currentDate.getFullYear()
      )
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }, [currentDate])

  // Filter meetings for calendar
  const getMeetingsForDate = (date: Date) => {
    return mockMeetings.filter(
      (m) =>
        m.date.getDate() === date.getDate() &&
        m.date.getMonth() === date.getMonth() &&
        m.date.getFullYear() === date.getFullYear()
    )
  }

  const isToday = (date: Date) => {
    const today = new Date(2026, 2, 25)
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const activeFiltersCount = Object.values(filters).filter(Boolean).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
            <Link href="/meetings" className="hover:text-foreground transition-colors">Встречи</Link>
            <span>/</span>
            <span>Календарь встреч</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Календарь встреч</h1>
          <p className="text-sm text-muted-foreground/70">
            Все запланированные встречи, быстрый запуск и переход к результатам
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/meetings/history">
            <Button variant="ghost" size="sm" className="h-9 text-muted-foreground hover:text-foreground">
              <History className="h-4 w-4 mr-2" />
              История встреч
            </Button>
          </Link>
          <Link href="/meetings/create">
            <Button
              variant="outline"
              size="sm"
              className="h-9"
            >
              <Video className="h-4 w-4 mr-2" />
              Встреча сейчас
            </Button>
          </Link>
          <Link href="/meetings/create">
            <Button
              size="sm"
              className="h-9 bg-primary hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Создать встречу
            </Button>
          </Link>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 py-3 rounded-xl bg-card border border-border/60">
        {/* Left: Date navigation */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-secondary/60"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-secondary/60"
              onClick={() => navigate(1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs px-3"
            onClick={goToToday}
          >
            Сегодня
          </Button>
          <span className="text-sm font-medium text-foreground/90 capitalize">{periodLabel}</span>
        </div>

        {/* Right: View switcher, filters, search */}
        <div className="flex items-center gap-2">
          {/* View Switcher */}
          <div className="flex items-center rounded-lg bg-secondary/40 p-0.5">
            {[
              { value: "day", label: "День" },
              { value: "week", label: "Неделя" },
              { value: "month", label: "Месяц" },
            ].map((v) => (
              <button
                key={v.value}
                onClick={() => setView(v.value as typeof view)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                  view === v.value
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* Filters */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-2">
                <Filter className="h-3.5 w-3.5" />
                Фильтры
                {activeFiltersCount > 0 && (
                  <Badge className="h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground text-[10px]">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Показать
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={filters.myTeam}
                onCheckedChange={(c) => setFilters({ ...filters, myTeam: c })}
              >
                Моя команда
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filters.onlyMine}
                onCheckedChange={(c) => setFilters({ ...filters, onlyMine: c })}
              >
                Только мои
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filters.withRecording}
                onCheckedChange={(c) => setFilters({ ...filters, withRecording: c })}
              >
                С записью
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filters.needsProcessing}
                onCheckedChange={(c) => setFilters({ ...filters, needsProcessing: c })}
              >
                Требуют обработки
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Search */}
          <div className="relative w-48">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              placeholder="Поиск встреч..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 pl-8 text-xs bg-secondary/40 border-border/40"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* Calendar */}
        <div className="rounded-xl bg-card border border-border/60 overflow-hidden">
          
          {/* DAY VIEW */}
          {view === "day" && (
            <div className="min-h-[520px]">
              {/* Day Header */}
              <div className="px-5 py-4 border-b border-border/50 bg-secondary/20">
                <p className="text-lg font-semibold text-foreground">
                  {currentDate.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" })}
                </p>
                <p className="text-sm text-muted-foreground/70 mt-0.5">
                  {dayMeetings.length === 0 ? "Нет запланированных встреч" : `${dayMeetings.length} ${dayMeetings.length === 1 ? "встреча" : dayMeetings.length < 5 ? "встречи" : "встреч"}`}
                </p>
              </div>
              
              {/* Day Timeline */}
              <div className="p-4">
                {dayMeetings.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Calendar className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-sm text-muted-foreground/70">На этот день встречи не запланированы</p>
                    <Button variant="outline" size="sm" className="mt-4" asChild>
                      <Link href="/meetings/create">
                        <Plus className="h-4 w-4 mr-2" />
                        Создать встречу
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {hours.map((hour) => {
                      const hourMeetings = dayMeetings.filter((m) => parseInt(m.startTime.split(":")[0]) === hour)
                      return (
                        <div key={hour} className="flex gap-4">
                          <div className="w-16 flex-shrink-0 text-right">
                            <span className="text-xs text-muted-foreground/60">{hour}:00</span>
                          </div>
                          <div className="flex-1 min-h-[48px] border-l border-border/40 pl-4">
                            {hourMeetings.map((meeting) => (
                              <button
                                key={meeting.id}
                                onClick={() => setSelectedMeeting(meeting)}
                                className={cn(
                                  "w-full text-left rounded-lg border-l-[3px] p-4 mb-2 transition-all hover:shadow-md",
                                  getStatusColor(meeting.status),
                                  selectedMeeting?.id === meeting.id && "ring-1 ring-primary/50 shadow-md"
                                )}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-foreground/90 mb-1">
                                      {meeting.title}
                                    </p>
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                                      <span className="flex items-center gap-1.5">
                                        <Clock className="h-3.5 w-3.5" />
                                        {meeting.startTime} – {meeting.endTime}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Users className="h-3.5 w-3.5" />
                                        {meeting.participants}
                                      </span>
                                      {meeting.source && (
                                        <span className="flex items-center gap-1">
                                          <Video className="h-3.5 w-3.5" />
                                          {meeting.source}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {meeting.status !== "scheduled" && getStatusBadge(meeting.status)}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* WEEK VIEW */}
          {view === "week" && (
            <>
              {/* Week Header */}
              <div className="grid grid-cols-7 border-b border-border/50 bg-secondary/20">
                {weekDates.map((date, i) => (
                  <div
                    key={i}
                    className={cn(
                      "py-3 px-3 text-center border-r border-border/30 last:border-r-0",
                      isToday(date) && "bg-primary/8"
                    )}
                  >
                    <p className="text-[11px] text-muted-foreground/60 uppercase tracking-wide mb-1">{weekDays[i]}</p>
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        isToday(date)
                          ? "h-7 w-7 mx-auto rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                          : "text-foreground/90"
                      )}
                    >
                      {date.getDate()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Week Body */}
              <div className="grid grid-cols-7 min-h-[520px]">
                {weekDates.map((date, dayIndex) => {
                  const meetings = getMeetingsForDate(date)
                  const isWeekend = dayIndex >= 5
                  return (
                    <div
                      key={dayIndex}
                      className={cn(
                        "border-r border-border/30 last:border-r-0 p-2 min-h-[520px]",
                        isToday(date) && "bg-primary/[0.02]",
                        isWeekend && "bg-muted/10"
                      )}
                    >
                      <div className="flex flex-col gap-2">
                        {meetings.map((meeting) => (
                          <button
                            key={meeting.id}
                            onClick={() => setSelectedMeeting(meeting)}
                            className={cn(
                              "w-full text-left rounded-md border-l-[3px] transition-all hover:shadow-sm",
                              "flex flex-col p-2.5 gap-1.5",
                              getStatusColor(meeting.status),
                              selectedMeeting?.id === meeting.id && "ring-1 ring-primary/50 shadow-sm"
                            )}
                          >
                            <p className="text-[11px] font-medium text-foreground/90 leading-snug line-clamp-2">
                              {meeting.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground/70">
                              {meeting.startTime} – {meeting.endTime}
                            </p>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground/50">
                              <Users className="h-2.5 w-2.5" />
                              <span>{meeting.participants}</span>
                            </div>
                            {meeting.status !== "scheduled" && (
                              <div className="pt-1 mt-auto">
                                {getStatusBadge(meeting.status)}
                              </div>
                            )}
                          </button>
                        ))}
                        {meetings.length === 0 && (
                          <div className="flex-1 min-h-[80px] flex items-center justify-center opacity-40">
                            <span className="text-[10px] text-muted-foreground">—</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {/* MONTH VIEW */}
          {view === "month" && (
            <>
              {/* Month Header */}
              <div className="grid grid-cols-7 border-b border-border/50 bg-secondary/20">
                {weekDays.map((day, i) => (
                  <div
                    key={i}
                    className="py-2.5 px-2 text-center border-r border-border/30 last:border-r-0"
                  >
                    <p className="text-[11px] text-muted-foreground/60 uppercase tracking-wide">{day}</p>
                  </div>
                ))}
              </div>

              {/* Month Grid */}
              <div className="grid grid-cols-7 min-h-[520px]">
                {monthDates.map((date, index) => {
                  const meetings = getMeetingsForDate(date)
                  const isCurrentMonth = date.getMonth() === currentDate.getMonth()
                  const dayIsToday = isToday(date)
                  const isWeekend = index % 7 >= 5
                  const displayedMeetings = meetings.slice(0, 2)
                  const overflowCount = meetings.length - displayedMeetings.length

                  return (
                    <div
                      key={index}
                      className={cn(
                        "border-r border-b border-border/30 last:border-r-0 p-1.5 min-h-[86px] transition-colors",
                        !isCurrentMonth && "bg-muted/5",
                        isWeekend && isCurrentMonth && "bg-muted/10",
                        dayIsToday && "bg-primary/[0.03]"
                      )}
                    >
                      <div className="flex flex-col h-full">
                        <p
                          className={cn(
                            "text-xs font-medium mb-1 text-right pr-1",
                            !isCurrentMonth && "text-muted-foreground/40",
                            isCurrentMonth && "text-foreground/80",
                            dayIsToday && "h-6 w-6 ml-auto rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[11px]"
                          )}
                        >
                          {date.getDate()}
                        </p>
                        <div className="flex-1 space-y-0.5">
                          {displayedMeetings.map((meeting) => (
                            <button
                              key={meeting.id}
                              onClick={() => setSelectedMeeting(meeting)}
                              className={cn(
                                "w-full text-left px-1.5 py-1 rounded text-[10px] font-medium truncate transition-all hover:opacity-80",
                                meeting.status === "live" && "bg-success/20 text-success",
                                meeting.status === "processed" && "bg-success/10 text-success/80",
                                meeting.status === "needs_summary" && "bg-warning/15 text-warning",
                                meeting.status === "scheduled" && "bg-primary/10 text-primary/80"
                              )}
                            >
                              {meeting.startTime} {meeting.title}
                            </button>
                          ))}
                          {overflowCount > 0 && (
                            <p className="text-[9px] text-muted-foreground/60 px-1.5 pt-0.5">
                              +{overflowCount} {overflowCount === 1 ? "встреча" : "встреч"}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </div>

        {/* Right Panel: Upcoming + AI */}
        <div className="space-y-6">
          {/* Upcoming Meetings */}
          <div className="rounded-xl bg-card border border-border/60 p-5">
            <h3 className="text-[15px] font-semibold text-foreground mb-4">Ближайшие встречи</h3>
            <div className="space-y-2">
              {upcomingMeetings.map((meeting) => (
                <button
                  key={meeting.id}
                  onClick={() => {
                    const full = mockMeetings.find((m) => m.id === meeting.id)
                    if (full) setSelectedMeeting(full)
                  }}
                  className="w-full text-left p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-border/40 transition-all"
                >
                  <p className="text-[13px] font-medium text-foreground/90 line-clamp-1 mb-1.5">
                    {meeting.title}
                  </p>
                  <div className="flex items-center gap-3 text-muted-foreground/60 mb-2">
                    <span className="text-[11px] flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {meeting.time}
                    </span>
                    <span className="text-[11px] flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {meeting.participants}
                    </span>
                  </div>
                  {meeting.status !== "scheduled" && getStatusBadge(meeting.status)}
                </button>
              ))}
            </div>
          </div>

          {/* AI Panel for Meetings */}
          <MeetingsAIPanel />
        </div>
      </div>

      {/* Meeting Detail Panel */}
      {selectedMeeting && (
        <MeetingDetailPanel
          meeting={selectedMeeting}
          onClose={() => setSelectedMeeting(null)}
        />
      )}

      {/* Create Meeting Modal */}
      <CreateMeetingModal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
      />

      {/* Meeting Now Modal */}
      <MeetingNowModal
        open={showNowModal}
        onOpenChange={setShowNowModal}
      />
    </div>
  )
}

// Meeting Detail Panel
function MeetingDetailPanel({
  meeting,
  onClose,
}: {
  meeting: Meeting
  onClose: () => void
}) {
  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border/60 shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Video className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-foreground">Детали встречи</h3>
            <p className="text-xs text-muted-foreground/70">Просмотр и действия</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Title & Status */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-2">
            <h2 className="text-lg font-semibold text-foreground">{meeting.title}</h2>
            {getStatusBadge(meeting.status)}
          </div>
          {meeting.source && (
            <Badge variant="outline" className="text-xs">
              {meeting.source}
            </Badge>
          )}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-secondary/30">
            <p className="text-[11px] text-muted-foreground/70 mb-1">Дата</p>
            <p className="text-sm font-medium text-foreground">
              {meeting.date.toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-secondary/30">
            <p className="text-[11px] text-muted-foreground/70 mb-1">Время</p>
            <p className="text-sm font-medium text-foreground">
              {meeting.startTime} – {meeting.endTime}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-secondary/30">
            <p className="text-[11px] text-muted-foreground/70 mb-1">Участники</p>
            <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-muted-foreground" />
              {meeting.participants} человек
            </p>
          </div>
          {meeting.taskCount !== undefined && (
            <div className="p-3 rounded-lg bg-secondary/30">
              <p className="text-[11px] text-muted-foreground/70 mb-1">Задачи</p>
              <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground" />
                {meeting.taskCount} задач
              </p>
            </div>
          )}
        </div>

        {/* Meeting Link */}
        {meeting.link && (
          <div className="p-3 rounded-lg bg-secondary/30">
            <p className="text-[11px] text-muted-foreground/70 mb-1.5">Ссылка на встречу</p>
            <a
              href={meeting.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline flex items-center gap-1.5 truncate"
            >
              <LinkIcon className="h-3.5 w-3.5 flex-shrink-0" />
              {meeting.link}
            </a>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2">
          <p className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider">
            Действия
          </p>
          <div className="grid grid-cols-2 gap-2">
            {meeting.status === "scheduled" && (
              <>
                <Button variant="outline" size="sm" className="h-9 justify-start" asChild>
                  <Link href={`/meetings/${meeting.id}`}>
                    <ExternalLink className="h-3.5 w-3.5 mr-2" />
                    Открыть встречу
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="h-9 justify-start" asChild>
                  <Link href="/meetings/live">
                    <Play className="h-3.5 w-3.5 mr-2" />
                    Начать запись
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="h-9 justify-start col-span-2" asChild>
                  <Link href="/meetings/bot">
                    <Bot className="h-3.5 w-3.5 mr-2" />
                    Отправить бота
                  </Link>
                </Button>
              </>
            )}
            {meeting.status === "live" && (
              <>
                <Button size="sm" className="h-9 justify-start bg-success hover:bg-success/90" asChild>
                  <Link href="/meetings/live">
                    <Play className="h-3.5 w-3.5 mr-2" />
                    Присоединиться
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="h-9 justify-start" asChild>
                  <Link href={`/meetings/${meeting.id}`}>
                    <ExternalLink className="h-3.5 w-3.5 mr-2" />
                    Открыть
                  </Link>
                </Button>
              </>
            )}
            {(meeting.status === "processed" || meeting.status === "needs_summary") && (
              <>
                <Button variant="outline" size="sm" className="h-9 justify-start" asChild>
                  <Link href={`/meetings/result/${meeting.id}`}>
                    <FileText className="h-3.5 w-3.5 mr-2" />
                    Посмотреть результат
                  </Link>
                </Button>
                {meeting.hasRecording && (
                  <Button variant="outline" size="sm" className="h-9 justify-start" asChild>
                    <Link href="/meetings/upload">
                      <Upload className="h-3.5 w-3.5 mr-2" />
                      Загрузить запись
                    </Link>
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* AI Recommendation for meetings needing summary */}
        {meeting.status === "needs_summary" && (
          <div className="p-4 rounded-xl bg-ai/8 border border-ai/15">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-ai" />
              <span className="text-xs font-semibold text-ai">Рекомендация AI</span>
            </div>
            <p className="text-[13px] text-foreground/80 leading-relaxed mb-3">
              Эта встреча еще не обработана. Создать summary и задачи на основе записи?
            </p>
            <Button size="sm" className="w-full h-8 text-xs bg-ai/90 hover:bg-ai">
              Обработать встречу
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// Create Meeting Modal
function CreateMeetingModal({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Создать встречу
          </DialogTitle>
          <DialogDescription>
            Запланируйте новую встречу с участниками команды
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm">
              Название встречи
            </Label>
            <Input
              id="title"
              placeholder="Например: Еженедельный sync"
              className="bg-secondary/40"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm">
              Описание
            </Label>
            <Textarea
              id="description"
              placeholder="Добавьте описание или повестку встречи..."
              className="bg-secondary/40 min-h-[80px]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="link" className="text-sm">
              Ссылка на встречу
            </Label>
            <Input
              id="link"
              placeholder="https://meet.google.com/..."
              className="bg-secondary/40"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm">
                Дата
              </Label>
              <Input id="date" type="date" className="bg-secondary/40" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm">
                Время
              </Label>
              <Input id="time" type="time" className="bg-secondary/40" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="participants" className="text-sm">
              Участники
            </Label>
            <Input
              id="participants"
              placeholder="Добавить участников по email..."
              className="bg-secondary/40"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="comment" className="text-sm">
              Комментарий
            </Label>
            <Textarea
              id="comment"
              placeholder="Дополнительные заметки..."
              className="bg-secondary/40 min-h-[60px]"
            />
          </div>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30">
            <CalendarPlus className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-foreground/80">Добавить в календарь</span>
            <Select defaultValue="google">
              <SelectTrigger className="w-auto h-7 text-xs ml-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="google">Google Calendar</SelectItem>
                <SelectItem value="outlook">Outlook</SelectItem>
                <SelectItem value="apple">Apple Calendar</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Отмена
          </Button>
          <Button className="bg-primary hover:bg-primary/90">Создать</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Meeting Now Modal
function MeetingNowModal({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Video className="h-5 w-5 text-success" />
            Встреча сейчас
          </DialogTitle>
          <DialogDescription>
            Быстрый запуск встречи с записью. Начните прямо сейчас.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="now-title" className="text-sm">
              Название встречи
            </Label>
            <Input
              id="now-title"
              placeholder="Быстрая встреча"
              className="bg-secondary/40"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="now-participants" className="text-sm">
              Добавить участников (опционально)
            </Label>
            <Input
              id="now-participants"
              placeholder="email@example.com"
              className="bg-secondary/40"
            />
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-success/10 border border-success/20">
            <Mic className="h-5 w-5 text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Запись включена</p>
              <p className="text-xs text-muted-foreground">
                Встреча будет автоматически записана
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Отмена
          </Button>
          <Button className="bg-success hover:bg-success/90" asChild>
            <Link href="/meetings/live">
              <Play className="h-4 w-4 mr-2" />
              Начать встречу
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Meetings AI Panel
function MeetingsAIPanel() {
  const suggestedPrompts = [
    "Подготовь summary последней встречи",
    "Покажи встречи без результатов",
    "Найди встречи за эту неделю",
    "Какие встречи требуют действий?",
  ]

  return (
    <div className="rounded-xl bg-card/50 border border-border/60 p-5">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/15">
          <Sparkles className="h-4 w-4 text-ai" />
        </div>
        <div>
          <span className="text-sm font-semibold text-foreground">AI по встречам</span>
          <p className="text-[11px] text-muted-foreground/70">Анализ и рекомендации</p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="space-y-2 mb-4">
        {suggestedPrompts.map((prompt, index) => (
          <button
            key={index}
            className="w-full text-left px-3 py-2 text-[12px] text-foreground/80 bg-secondary/30 hover:bg-secondary/60 rounded-lg border border-transparent hover:border-border/40 transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* AI Recommendation */}
      <div className="p-3.5 rounded-xl bg-ai/8 border border-ai/15">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-3.5 w-3.5 text-ai" />
          <span className="text-[11px] font-semibold text-ai">Рекомендация</span>
        </div>
        <p className="text-[12px] text-foreground/80 leading-relaxed mb-3">
          У 2 встреч за последние 3 дня нет итоговых задач. Предлагаю проверить результаты и назначить ответственных.
        </p>
        <Button size="sm" className="w-full h-8 text-xs bg-ai/90 hover:bg-ai">
          Показать встречи
        </Button>
      </div>
    </div>
  )
}

// Export with wrapper
export function MeetingsPageWithAIPanel() {
  return (
    <div className="-m-5 lg:-m-8">
      <div className="p-5 lg:p-8">
        <MeetingsPage />
      </div>
    </div>
  )
}

export { MeetingsPage }
