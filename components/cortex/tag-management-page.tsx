"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  Download,
  ChevronDown,
  MoreHorizontal,
  Tag,
  Edit2,
  Trash2,
  X,
  CheckSquare,
  FileText,
  Calendar,
  ChevronRight,
  Palette,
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
import { cn } from "@/lib/utils"

// Types
type TagColor = "blue" | "green" | "amber" | "purple" | "teal" | "rose" | "slate" | "cyan"

interface TagData {
  id: string
  name: string
  color: TagColor
  description: string
  tasksCount: number
  documentsCount: number
  meetingsCount: number
  createdAt: string
}

interface LinkedObject {
  id: string
  type: "task" | "document" | "meeting"
  title: string
}

// Color configurations
const TAG_COLORS: { value: TagColor; label: string; bg: string; text: string; border: string }[] = [
  { value: "blue", label: "Синий", bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500/30" },
  { value: "green", label: "Зеленый", bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
  { value: "amber", label: "Янтарный", bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  { value: "purple", label: "Фиолетовый", bg: "bg-purple-500/20", text: "text-purple-400", border: "border-purple-500/30" },
  { value: "teal", label: "Бирюзовый", bg: "bg-teal-500/20", text: "text-teal-400", border: "border-teal-500/30" },
  { value: "rose", label: "Розовый", bg: "bg-rose-500/20", text: "text-rose-400", border: "border-rose-500/30" },
  { value: "slate", label: "Серый", bg: "bg-slate-500/20", text: "text-slate-400", border: "border-slate-500/30" },
  { value: "cyan", label: "Голубой", bg: "bg-cyan-500/20", text: "text-cyan-400", border: "border-cyan-500/30" },
]

// Mock data
const mockTags: TagData[] = [
  { id: "1", name: "Срочно", color: "rose", description: "Задачи требующие немедленного внимания", tasksCount: 8, documentsCount: 2, meetingsCount: 1, createdAt: "15.03.2026" },
  { id: "2", name: "Продажи", color: "blue", description: "Связано с продажами и клиентами", tasksCount: 24, documentsCount: 12, meetingsCount: 6, createdAt: "01.02.2026" },
  { id: "3", name: "Клиент", color: "green", description: "Работа с клиентами", tasksCount: 18, documentsCount: 8, meetingsCount: 4, createdAt: "05.01.2026" },
  { id: "4", name: "Согласование", color: "amber", description: "Требует согласования или утверждения", tasksCount: 12, documentsCount: 15, meetingsCount: 3, createdAt: "20.02.2026" },
  { id: "5", name: "Документы", color: "slate", description: "Работа с документацией", tasksCount: 6, documentsCount: 22, meetingsCount: 0, createdAt: "10.01.2026" },
  { id: "6", name: "Внедрение", color: "purple", description: "Проекты внедрения решений", tasksCount: 14, documentsCount: 9, meetingsCount: 5, createdAt: "25.01.2026" },
  { id: "7", name: "Важно", color: "amber", description: "Важные задачи и документы", tasksCount: 16, documentsCount: 4, meetingsCount: 2, createdAt: "08.02.2026" },
  { id: "8", name: "Маркетинг", color: "teal", description: "Маркетинговые активности", tasksCount: 10, documentsCount: 6, meetingsCount: 3, createdAt: "12.02.2026" },
  { id: "9", name: "Финансы", color: "green", description: "Финансовые вопросы и отчетность", tasksCount: 7, documentsCount: 18, meetingsCount: 2, createdAt: "18.01.2026" },
  { id: "10", name: "HR", color: "cyan", description: "Кадровые вопросы", tasksCount: 5, documentsCount: 3, meetingsCount: 1, createdAt: "22.02.2026" },
  { id: "11", name: "Разработка", color: "purple", description: "IT и разработка продукта", tasksCount: 22, documentsCount: 11, meetingsCount: 8, createdAt: "03.01.2026" },
  { id: "12", name: "Архив", color: "slate", description: "Архивные материалы", tasksCount: 0, documentsCount: 5, meetingsCount: 0, createdAt: "28.01.2026" },
]

const mockLinkedObjects: Record<string, LinkedObject[]> = {
  "1": [
    { id: "t1", type: "task", title: "Подготовить КП для клиента" },
    { id: "t2", type: "task", title: "Ответить на запрос партнера" },
    { id: "d1", type: "document", title: "Срочное коммерческое предложение" },
  ],
  "2": [
    { id: "t3", type: "task", title: "Провести презентацию продукта" },
    { id: "t4", type: "task", title: "Подготовить отчет по продажам" },
    { id: "d2", type: "document", title: "План продаж Q2" },
    { id: "m1", type: "meeting", title: "Встреча с клиентом Альфа" },
  ],
  "3": [
    { id: "t5", type: "task", title: "Согласовать договор с клиентом" },
    { id: "d3", type: "document", title: "Договор на внедрение" },
    { id: "m2", type: "meeting", title: "Kick-off проекта" },
  ],
}

function getColorConfig(color: TagColor) {
  return TAG_COLORS.find(c => c.value === color) || TAG_COLORS[0]
}

function TagPill({ name, color, size = "sm" }: { name: string; color: TagColor; size?: "sm" | "md" }) {
  const config = getColorConfig(color)
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border font-medium",
      config.bg, config.text, config.border,
      size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
    )}>
      <Tag className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {name}
    </span>
  )
}

function ObjectTypeIcon({ type }: { type: "task" | "document" | "meeting" }) {
  switch (type) {
    case "task":
      return <CheckSquare className="h-3.5 w-3.5 text-primary" />
    case "document":
      return <FileText className="h-3.5 w-3.5 text-amber-400" />
    case "meeting":
      return <Calendar className="h-3.5 w-3.5 text-emerald-400" />
  }
}

export function TagManagementPage() {
  const [tags] = useState<TagData[]>(mockTags)
  const [selectedTag, setSelectedTag] = useState<TagData | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [colorFilter, setColorFilter] = useState<string>("all")
  const [usageFilter, setUsageFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("name")
  
  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [tagToEdit, setTagToEdit] = useState<TagData | null>(null)
  const [tagToDelete, setTagToDelete] = useState<TagData | null>(null)
  
  // Form states
  const [newTagName, setNewTagName] = useState("")
  const [newTagColor, setNewTagColor] = useState<TagColor>("blue")
  const [newTagDescription, setNewTagDescription] = useState("")

  // Filter and sort tags
  const filteredTags = tags
    .filter(tag => {
      const matchesSearch = tag.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesColor = colorFilter === "all" || tag.color === colorFilter
      const totalUsage = tag.tasksCount + tag.documentsCount + tag.meetingsCount
      let matchesUsage = true
      if (usageFilter === "tasks") matchesUsage = tag.tasksCount > 0
      else if (usageFilter === "documents") matchesUsage = tag.documentsCount > 0
      else if (usageFilter === "unused") matchesUsage = totalUsage === 0
      return matchesSearch && matchesColor && matchesUsage
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "color") return a.color.localeCompare(b.color)
      if (sortBy === "usage") {
        const usageA = a.tasksCount + a.documentsCount + a.meetingsCount
        const usageB = b.tasksCount + b.documentsCount + b.meetingsCount
        return usageB - usageA
      }
      if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      return 0
    })

  // Stats
  const totalTags = tags.length
  const usedInTasks = tags.filter(t => t.tasksCount > 0).length
  const usedInDocs = tags.filter(t => t.documentsCount > 0).length
  const unusedTags = tags.filter(t => t.tasksCount + t.documentsCount + t.meetingsCount === 0).length

  const handleCreateTag = () => {
    // In real app, would create tag
    setShowCreateModal(false)
    setNewTagName("")
    setNewTagColor("blue")
    setNewTagDescription("")
  }

  const handleEditTag = () => {
    // In real app, would update tag
    setShowEditModal(false)
    setTagToEdit(null)
  }

  const handleDeleteTag = () => {
    // In real app, would delete tag
    setShowDeleteModal(false)
    setTagToDelete(null)
    if (selectedTag?.id === tagToDelete?.id) {
      setSelectedTag(null)
    }
  }

  const openEditModal = (tag: TagData) => {
    setTagToEdit(tag)
    setNewTagName(tag.name)
    setNewTagColor(tag.color)
    setNewTagDescription(tag.description)
    setShowEditModal(true)
  }

  const openDeleteModal = (tag: TagData) => {
    setTagToDelete(tag)
    setShowDeleteModal(true)
  }

  const linkedObjects = selectedTag ? mockLinkedObjects[selectedTag.id] || [] : []

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col gap-1 mb-6">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground/60">
          <Link href="/admin" className="hover:text-foreground/80 transition-colors">
            Администрирование
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground/80">Управление тегами</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground/95">Управление тегами</h1>
            <p className="text-[13px] text-muted-foreground/70 mt-0.5">
              Создание, редактирование и удаление тегов для задач, документов и рабочих объектов
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Download className="h-3.5 w-3.5" />
              Экспорт
            </Button>
            <Button size="sm" className="h-8 text-xs gap-1.5" onClick={() => setShowCreateModal(true)}>
              <Plus className="h-3.5 w-3.5" />
              Создать тег
            </Button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-4 px-4 py-3 rounded-xl bg-card border border-border/60">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
          <Input
            placeholder="Поиск тегов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-8 text-sm bg-secondary/40 border-border/50"
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Palette className="h-3.5 w-3.5" />
              Цвет
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => setColorFilter("all")}>
              <span className={cn(colorFilter === "all" && "font-medium")}>Все цвета</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {TAG_COLORS.map(color => (
              <DropdownMenuItem key={color.value} onClick={() => setColorFilter(color.value)}>
                <span className={cn(
                  "w-3 h-3 rounded-full mr-2",
                  color.bg.replace("/20", "")
                )} />
                <span className={cn(colorFilter === color.value && "font-medium")}>{color.label}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Tag className="h-3.5 w-3.5" />
              Использование
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => setUsageFilter("all")}>
              <span className={cn(usageFilter === "all" && "font-medium")}>Все</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setUsageFilter("tasks")}>
              <span className={cn(usageFilter === "tasks" && "font-medium")}>Используются в задачах</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setUsageFilter("documents")}>
              <span className={cn(usageFilter === "documents" && "font-medium")}>Используются в документах</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setUsageFilter("unused")}>
              <span className={cn(usageFilter === "unused" && "font-medium")}>Не используются</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              Сортировка
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => setSortBy("name")}>
              <span className={cn(sortBy === "name" && "font-medium")}>По названию</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("color")}>
              <span className={cn(sortBy === "color" && "font-medium")}>По цвету</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("usage")}>
              <span className={cn(sortBy === "usage" && "font-medium")}>По использованию</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("newest")}>
              <span className={cn(sortBy === "newest" && "font-medium")}>Сначала новые</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 min-h-0">
        {/* Tag List */}
        <div className="rounded-xl bg-card border border-border/60 overflow-hidden flex flex-col min-h-0">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_140px_200px_100px] gap-4 px-4 py-3 border-b border-border/50 bg-secondary/20 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide">
            <span>Название</span>
            <span>Цвет</span>
            <span>Использование</span>
            <span className="text-right">Действия</span>
          </div>

          {/* Tag Rows */}
          <div className="flex-1 overflow-y-auto">
            {filteredTags.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                {searchQuery || colorFilter !== "all" || usageFilter !== "all" ? (
                  <>
                    <Tag className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-sm text-muted-foreground/70 mb-1">По вашему запросу теги не найдены</p>
                    <p className="text-xs text-muted-foreground/50">Попробуйте изменить запрос или фильтры</p>
                  </>
                ) : (
                  <>
                    <Tag className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-sm text-muted-foreground/70 mb-1">Теги пока не созданы</p>
                    <p className="text-xs text-muted-foreground/50 mb-4">Создайте первый тег для структурирования задач и документов</p>
                    <Button size="sm" onClick={() => setShowCreateModal(true)}>
                      <Plus className="h-4 w-4 mr-1.5" />
                      Создать тег
                    </Button>
                  </>
                )}
              </div>
            ) : (
              filteredTags.map((tag) => {
                const isSelected = selectedTag?.id === tag.id
                const colorConfig = getColorConfig(tag.color)
                const totalUsage = tag.tasksCount + tag.documentsCount + tag.meetingsCount

                return (
                  <div
                    key={tag.id}
                    onClick={() => setSelectedTag(tag)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter") setSelectedTag(tag) }}
                    className={cn(
                      "grid grid-cols-[1fr_140px_200px_100px] gap-4 px-4 py-3.5 border-b border-border/30 cursor-pointer transition-colors select-none",
                      "hover:bg-secondary/40",
                      isSelected && "bg-secondary/60"
                    )}
                  >
                    {/* Name & Preview */}
                    <div className="flex items-center gap-3 min-w-0">
                      <TagPill name={tag.name} color={tag.color} />
                    </div>

                    {/* Color */}
                    <div className="flex items-center gap-2">
                      <span className={cn("w-3 h-3 rounded-full", colorConfig.bg.replace("/20", "/60"))} />
                      <span className="text-xs text-muted-foreground/70">{colorConfig.label}</span>
                    </div>

                    {/* Usage */}
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground/60">
                      {tag.tasksCount > 0 && (
                        <span className="flex items-center gap-1">
                          <CheckSquare className="h-3 w-3" />
                          {tag.tasksCount}
                        </span>
                      )}
                      {tag.documentsCount > 0 && (
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {tag.documentsCount}
                        </span>
                      )}
                      {tag.meetingsCount > 0 && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {tag.meetingsCount}
                        </span>
                      )}
                      {totalUsage === 0 && (
                        <span className="text-muted-foreground/40">Не используется</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-1">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => e.stopPropagation()}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditModal(tag)}>
                            <Edit2 className="h-4 w-4 mr-2" />
                            Редактировать
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => openDeleteModal(tag)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-4">
          {/* Stats Summary */}
          <div className="rounded-xl bg-card border border-border/60 p-4">
            <h3 className="text-[13px] font-medium text-foreground/90 mb-3">Сводка по тегам</h3>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground/70">Всего тегов</span>
                <span className="font-medium text-foreground/80">{totalTags}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground/70">Используются в задачах</span>
                <span className="font-medium text-foreground/80">{usedInTasks}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground/70">Используются в документах</span>
                <span className="font-medium text-foreground/80">{usedInDocs}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground/70">Не используются</span>
                <span className="font-medium text-warning">{unusedTags}</span>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground/50 mt-4 pt-3 border-t border-border/40">
              Поддерживайте набор тегов компактным, чтобы фильтры и отчеты оставались понятными.
            </p>
          </div>

          {/* Tag Details */}
          {selectedTag ? (
            <div className="rounded-xl bg-card border border-border/60 p-4 flex-1">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[13px] font-medium text-foreground/90">Детали тега</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setSelectedTag(null)}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>

              {/* Tag Preview */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/40">
                <TagPill name={selectedTag.name} color={selectedTag.color} size="md" />
              </div>

              {/* Basic Info */}
              <div className="mb-4">
                <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                  Основная информация
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-muted-foreground/70">Название</span>
                    <span className="text-foreground/80">{selectedTag.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-muted-foreground/70">Цвет</span>
                    <span className="text-foreground/80">{getColorConfig(selectedTag.color).label}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-muted-foreground/70">Создан</span>
                    <span className="text-foreground/80">{selectedTag.createdAt}</span>
                  </div>
                </div>
                {selectedTag.description && (
                  <p className="text-[12px] text-muted-foreground/60 mt-2 pt-2 border-t border-border/30">
                    {selectedTag.description}
                  </p>
                )}
              </div>

              {/* Usage */}
              <div className="mb-4">
                <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                  Использование
                </p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[12px]">
                    <CheckSquare className="h-3.5 w-3.5 text-primary" />
                    <span className="text-muted-foreground/70">Задачи:</span>
                    <span className="text-foreground/80">{selectedTag.tasksCount}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px]">
                    <FileText className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-muted-foreground/70">Документы:</span>
                    <span className="text-foreground/80">{selectedTag.documentsCount}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px]">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-muted-foreground/70">Встречи:</span>
                    <span className="text-foreground/80">{selectedTag.meetingsCount}</span>
                  </div>
                </div>
              </div>

              {/* Recent Objects */}
              {linkedObjects.length > 0 && (
                <div className="mb-4">
                  <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                    Последние объекты
                  </p>
                  <div className="space-y-1.5">
                    {linkedObjects.slice(0, 4).map(obj => (
                      <div key={obj.id} className="flex items-center gap-2 text-[12px]">
                        <ObjectTypeIcon type={obj.type} />
                        <span className="text-foreground/70 truncate">{obj.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="pt-3 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                  Действия
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 h-8 text-xs"
                    onClick={() => openEditModal(selectedTag)}
                  >
                    <Edit2 className="h-3.5 w-3.5 mr-1.5" />
                    Редактировать
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs text-destructive hover:text-destructive"
                    onClick={() => openDeleteModal(selectedTag)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-card border border-border/60 p-4 flex-1 flex items-center justify-center">
              <div className="text-center">
                <Tag className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground/50">Выберите тег для просмотра деталей</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Tag Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Создать тег</DialogTitle>
            <DialogDescription>
              Создайте новый тег для структурирования задач и документов
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tag-name">Название тега</Label>
              <Input
                id="tag-name"
                placeholder="Например: Срочно, Клиент, Продажи..."
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Цвет</Label>
              <div className="flex flex-wrap gap-2">
                {TAG_COLORS.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setNewTagColor(color.value)}
                    className={cn(
                      "w-8 h-8 rounded-lg border-2 transition-all",
                      color.bg,
                      newTagColor === color.value
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-transparent hover:border-border"
                    )}
                    title={color.label}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tag-description">Описание</Label>
              <Textarea
                id="tag-description"
                placeholder="Опишите назначение тега..."
                value={newTagDescription}
                onChange={(e) => setNewTagDescription(e.target.value)}
                rows={2}
              />
            </div>
            {/* Preview */}
            {newTagName && (
              <div className="pt-3 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                  Пример тега
                </p>
                <TagPill name={newTagName} color={newTagColor} size="md" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Отмена
            </Button>
            <Button onClick={handleCreateTag} disabled={!newTagName.trim()}>
              Создать
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Tag Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Редактировать тег</DialogTitle>
            <DialogDescription>
              Измените название, цвет или описание тега
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-tag-name">Название тега</Label>
              <Input
                id="edit-tag-name"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Цвет</Label>
              <div className="flex flex-wrap gap-2">
                {TAG_COLORS.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setNewTagColor(color.value)}
                    className={cn(
                      "w-8 h-8 rounded-lg border-2 transition-all",
                      color.bg,
                      newTagColor === color.value
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-transparent hover:border-border"
                    )}
                    title={color.label}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tag-description">Описание</Label>
              <Textarea
                id="edit-tag-description"
                value={newTagDescription}
                onChange={(e) => setNewTagDescription(e.target.value)}
                rows={2}
              />
            </div>
            {/* Preview */}
            {newTagName && (
              <div className="pt-3 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-2">
                  Пример тега
                </p>
                <TagPill name={newTagName} color={newTagColor} size="md" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Отмена
            </Button>
            <Button onClick={handleEditTag} disabled={!newTagName.trim()}>
              Сохранить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Удалить тег?</DialogTitle>
            <DialogDescription>
              Тег будет удален из системы. Если он уже используется в задачах или документах, его нужно будет заменить вручную или автоматически снять.
            </DialogDescription>
          </DialogHeader>
          {tagToDelete && (
            <div className="py-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/40 border border-border/40">
                <TagPill name={tagToDelete.name} color={tagToDelete.color} size="md" />
                <span className="text-xs text-muted-foreground/60">
                  {tagToDelete.tasksCount + tagToDelete.documentsCount + tagToDelete.meetingsCount} использований
                </span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Отмена
            </Button>
            <Button variant="destructive" onClick={handleDeleteTag}>
              Удалить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
