"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  Sparkles,
  Send,
  Mic,
  Paperclip,
  MoreHorizontal,
  Pin,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Calendar,
  FileText,
  MessageSquare,
  BarChart3,
  AlertTriangle,
  Clock,
  Users,
  ChevronRight,
  ListChecks,
  Zap,
  History,
  Play,
  Square,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

// Types
type ViewMode = "chat" | "history" | "new"

interface AIChat {
  id: string
  title: string
  preview: string
  date: string
  dateGroup: "today" | "yesterday" | "week" | "earlier"
  isPinned?: boolean
}

interface AIMessage {
  id: string
  role: "user" | "assistant"
  content: string
  time: string
  actions?: AIAction[]
}

interface AIAction {
  id: string
  type: "task" | "meeting" | "document" | "report"
  title: string
  href: string
}

// Mock data
const mockChats: AIChat[] = [
  {
    id: "1",
    title: "Summary встречи с клиентом",
    preview: "На встрече обсудили обновление коммерческого предложения...",
    date: "10:42",
    dateGroup: "today",
    isPinned: true,
  },
  {
    id: "2",
    title: "Задачи на неделю",
    preview: "Показал 8 задач с высоким приоритетом на эту неделю...",
    date: "09:15",
    dateGroup: "today",
  },
  {
    id: "3",
    title: "Документы на согласовании",
    preview: "3 документа ожидают согласования более 2 дней...",
    date: "Вчера",
    dateGroup: "yesterday",
  },
  {
    id: "4",
    title: "Команда продаж — статус",
    preview: "Текущая загрузка команды продаж составляет 78%...",
    date: "Вчера",
    dateGroup: "yesterday",
  },
  {
    id: "5",
    title: "Подготовить КП",
    preview: "Создал черновик коммерческого предложения для клиента...",
    date: "20.03",
    dateGroup: "week",
  },
  {
    id: "6",
    title: "Что я пропустил",
    preview: "За время отсутствия: 5 новых задач, 2 встречи...",
    date: "18.03",
    dateGroup: "week",
  },
  {
    id: "7",
    title: "Риски по проекту",
    preview: "Выделил 3 зоны риска по текущему проекту внедрения...",
    date: "15.03",
    dateGroup: "earlier",
  },
]

const mockMessages: AIMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Подготовь summary последней встречи с клиентом.",
    time: "10:30",
  },
  {
    id: "2",
    role: "assistant",
    content: "На встрече обсудили обновление коммерческого предложения, бюджетный сценарий и следующий шаг по пилоту. Зафиксированы 3 потенциальные задачи: обновить КП, согласовать бюджетный вариант и назначить follow-up встречу.",
    time: "10:30",
  },
  {
    id: "3",
    role: "user",
    content: "Создай задачи по итогам.",
    time: "10:35",
  },
  {
    id: "4",
    role: "assistant",
    content: "Подготовил 3 задачи по итогам встречи. Могу сразу назначить ответственных и сроки.",
    time: "10:35",
    actions: [
      { id: "a1", type: "task", title: "Обновить КП для клиента", href: "/tasks" },
      { id: "a2", type: "task", title: "Согласовать бюджетный вариант", href: "/tasks" },
      { id: "a3", type: "meeting", title: "Follow-up встреча с клиентом", href: "/meetings" },
    ],
  },
  {
    id: "5",
    role: "user",
    content: "Покажи, что требует внимания сегодня.",
    time: "10:40",
  },
  {
    id: "6",
    role: "assistant",
    content: "Сегодня требуют внимания 3 задачи с высоким приоритетом, 1 встреча без итогового summary и 1 документ на согласовании более 2 дней.",
    time: "10:42",
    actions: [
      { id: "a4", type: "task", title: "3 задачи с высоким приоритетом", href: "/tasks?priority=high" },
      { id: "a5", type: "meeting", title: "Встреча без summary", href: "/meetings" },
      { id: "a6", type: "document", title: "Документ на согласовании", href: "/documents" },
    ],
  },
]

const suggestedPrompts = [
  "Что важно сегодня?",
  "Подготовь summary последней встречи",
  "Покажи просроченные задачи",
  "Создай задачу из заметки",
  "Какие документы требуют согласования?",
]

const quickStartCategories = [
  {
    id: "tasks",
    icon: ListChecks,
    title: "Задачи",
    description: "Помочь с постановкой, контролем и дедлайнами",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    id: "meetings",
    icon: Calendar,
    title: "Встречи",
    description: "Подготовить summary, выделить задачи, назначить follow-up",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    id: "documents",
    icon: FileText,
    title: "Документы",
    description: "Выделить главное, найти риски, подготовить черновик",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    id: "communications",
    icon: MessageSquare,
    title: "Коммуникации",
    description: "Узнать, что пропустил, улучшить сообщение, выделить действия",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  {
    id: "reports",
    icon: BarChart3,
    title: "Отчеты",
    description: "Показать важное за период, риски и загрузку команды",
    color: "text-teal-400",
    bgColor: "bg-teal-400/10",
  },
]

export function AIAssistantPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("chat")
  const [selectedChat, setSelectedChat] = useState<AIChat | null>(mockChats[0])
  const [messages, setMessages] = useState<AIMessage[]>(mockMessages)
  const [inputValue, setInputValue] = useState("")
  const [historySearch, setHistorySearch] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [showRenameDialog, setShowRenameDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [chatToEdit, setChatToEdit] = useState<AIChat | null>(null)
  const [renameChatTitle, setRenameChatTitle] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Filter chats based on search
  const filteredChats = mockChats.filter((chat) =>
    chat.title.toLowerCase().includes(historySearch.toLowerCase()) ||
    chat.preview.toLowerCase().includes(historySearch.toLowerCase())
  )

  // Group chats by date
  const groupedChats = {
    today: filteredChats.filter((c) => c.dateGroup === "today"),
    yesterday: filteredChats.filter((c) => c.dateGroup === "yesterday"),
    week: filteredChats.filter((c) => c.dateGroup === "week"),
    earlier: filteredChats.filter((c) => c.dateGroup === "earlier"),
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const newMessage: AIMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: inputValue,
      time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, newMessage])
    setInputValue("")

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: AIMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: "Анализирую ваш запрос и готовлю ответ на основе данных из системы...",
        time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  const handleNewChat = () => {
    setViewMode("new")
    setSelectedChat(null)
    setMessages([])
  }

  const handleSelectChat = (chat: AIChat) => {
    setSelectedChat(chat)
    setMessages(mockMessages)
    setViewMode("chat")
  }

  const handlePromptClick = (prompt: string) => {
    setInputValue(prompt)
    if (viewMode === "new") {
      setViewMode("chat")
      // Simulate starting a new chat
      const newChat: AIChat = {
        id: `new-${Date.now()}`,
        title: prompt.substring(0, 30) + (prompt.length > 30 ? "..." : ""),
        preview: "",
        date: "Сейчас",
        dateGroup: "today",
      }
      setSelectedChat(newChat)
    }
  }

  const handleRenameChat = () => {
    if (chatToEdit && renameChatTitle.trim()) {
      // In a real app, this would update the chat title
      setShowRenameDialog(false)
      setChatToEdit(null)
      setRenameChatTitle("")
    }
  }

  const handleDeleteChat = () => {
    if (chatToEdit) {
      // In a real app, this would delete the chat
      setShowDeleteDialog(false)
      setChatToEdit(null)
      if (selectedChat?.id === chatToEdit.id) {
        setSelectedChat(null)
        setViewMode("new")
      }
    }
  }

  const getActionIcon = (type: string) => {
    switch (type) {
      case "task":
        return ListChecks
      case "meeting":
        return Calendar
      case "document":
        return FileText
      case "report":
        return BarChart3
      default:
        return ArrowRight
    }
  }

  const getActionColor = (type: string) => {
    switch (type) {
      case "task":
        return "text-primary bg-primary/10"
      case "meeting":
        return "text-success bg-success/10"
      case "document":
        return "text-amber-500 bg-amber-500/10"
      case "report":
        return "text-teal-400 bg-teal-400/10"
      default:
        return "text-muted-foreground bg-secondary"
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground/70 mb-1">
            <span>AI-ассистент</span>
          </div>
          <h1 className="text-xl font-semibold text-foreground">AI-ассистент</h1>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Личный рабочий AI-помощник для задач, встреч, документов и коммуникаций
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "history" ? "secondary" : "outline"}
            size="sm"
            className="h-9"
            onClick={() => setViewMode(viewMode === "history" ? "chat" : "history")}
          >
            <History className="h-4 w-4 mr-2" />
            История чатов
          </Button>
          <Button size="sm" className="h-9" onClick={handleNewChat}>
            <Plus className="h-4 w-4 mr-2" />
            Новый чат
          </Button>
        </div>
      </div>

      {/* Main Content - 3 Column Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-4 min-h-0">
        {/* LEFT COLUMN - Chat History */}
        <div className="hidden lg:flex flex-col rounded-xl bg-card border border-border/60 overflow-hidden">
          {/* History Header */}
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">Чаты</h2>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleNewChat}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
              <Input
                placeholder="Поиск по чатам..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="pl-9 h-9 bg-secondary/40 border-border/50"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto p-2">
            {filteredChats.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <MessageSquare className="h-10 w-10 text-muted-foreground/30 mb-3" />
                {historySearch ? (
                  <>
                    <p className="text-sm font-medium text-muted-foreground/70">Чаты не найдены</p>
                    <p className="text-xs text-muted-foreground/50 mt-1">Попробуйте изменить запрос</p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium text-muted-foreground/70">История чатов пуста</p>
                    <p className="text-xs text-muted-foreground/50 mt-1">
                      Начните новый диалог, чтобы Cortex AI помог с задачами
                    </p>
                    <Button variant="outline" size="sm" className="mt-4" onClick={handleNewChat}>
                      <Plus className="h-4 w-4 mr-2" />
                      Новый чат
                    </Button>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Today */}
                {groupedChats.today.length > 0 && (
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider px-2 mb-1">
                      Сегодня
                    </p>
                    <div className="space-y-0.5">
                      {groupedChats.today.map((chat) => (
                        <ChatHistoryItem
                          key={chat.id}
                          chat={chat}
                          isSelected={selectedChat?.id === chat.id}
                          onSelect={() => handleSelectChat(chat)}
                          onRename={() => {
                            setChatToEdit(chat)
                            setRenameChatTitle(chat.title)
                            setShowRenameDialog(true)
                          }}
                          onDelete={() => {
                            setChatToEdit(chat)
                            setShowDeleteDialog(true)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Yesterday */}
                {groupedChats.yesterday.length > 0 && (
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider px-2 mb-1">
                      Вчера
                    </p>
                    <div className="space-y-0.5">
                      {groupedChats.yesterday.map((chat) => (
                        <ChatHistoryItem
                          key={chat.id}
                          chat={chat}
                          isSelected={selectedChat?.id === chat.id}
                          onSelect={() => handleSelectChat(chat)}
                          onRename={() => {
                            setChatToEdit(chat)
                            setRenameChatTitle(chat.title)
                            setShowRenameDialog(true)
                          }}
                          onDelete={() => {
                            setChatToEdit(chat)
                            setShowDeleteDialog(true)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* This Week */}
                {groupedChats.week.length > 0 && (
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider px-2 mb-1">
                      На этой неделе
                    </p>
                    <div className="space-y-0.5">
                      {groupedChats.week.map((chat) => (
                        <ChatHistoryItem
                          key={chat.id}
                          chat={chat}
                          isSelected={selectedChat?.id === chat.id}
                          onSelect={() => handleSelectChat(chat)}
                          onRename={() => {
                            setChatToEdit(chat)
                            setRenameChatTitle(chat.title)
                            setShowRenameDialog(true)
                          }}
                          onDelete={() => {
                            setChatToEdit(chat)
                            setShowDeleteDialog(true)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Earlier */}
                {groupedChats.earlier.length > 0 && (
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider px-2 mb-1">
                      Ранее
                    </p>
                    <div className="space-y-0.5">
                      {groupedChats.earlier.map((chat) => (
                        <ChatHistoryItem
                          key={chat.id}
                          chat={chat}
                          isSelected={selectedChat?.id === chat.id}
                          onSelect={() => handleSelectChat(chat)}
                          onRename={() => {
                            setChatToEdit(chat)
                            setRenameChatTitle(chat.title)
                            setShowRenameDialog(true)
                          }}
                          onDelete={() => {
                            setChatToEdit(chat)
                            setShowDeleteDialog(true)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* CENTER COLUMN - Main Chat / New Chat / History View */}
        <div className="flex flex-col rounded-xl bg-card border border-border/60 overflow-hidden min-h-0">
          {viewMode === "new" ? (
            // NEW CHAT STATE
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="px-5 py-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Новый чат</h2>
                    <p className="text-xs text-muted-foreground/60">Начните диалог с Cortex AI</p>
                  </div>
                </div>
              </div>

              {/* New Chat Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-2xl mx-auto">
                  {/* Welcome */}
                  <div className="text-center mb-8">
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">Чем могу помочь?</h2>
                    <p className="text-sm text-muted-foreground/70">
                      Я работаю с вашими задачами, встречами, документами и коммуникациями
                    </p>
                  </div>

                  {/* Quick Start Categories */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {quickStartCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handlePromptClick(`Помоги с ${category.title.toLowerCase()}`)}
                        className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all text-left group"
                      >
                        <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0", category.bgColor)}>
                          <category.icon className={cn("h-5 w-5", category.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {category.title}
                          </p>
                          <p className="text-xs text-muted-foreground/60 mt-0.5 line-clamp-2">
                            {category.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Suggested Prompts */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                      Популярные запросы
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedPrompts.map((prompt, i) => (
                        <button
                          key={i}
                          onClick={() => handlePromptClick(prompt)}
                          className="px-3 py-1.5 rounded-full bg-secondary/40 hover:bg-secondary/60 border border-border/40 text-xs text-muted-foreground hover:text-foreground transition-all"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-border/50">
                <div className="max-w-2xl mx-auto">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Напишите, чем вам помочь..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        className="pr-20 h-11 bg-secondary/40 border-border/50"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground/50 hover:text-muted-foreground">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={cn(
                            "h-7 w-7",
                            isRecording ? "text-destructive" : "text-muted-foreground/50 hover:text-muted-foreground"
                          )}
                          onClick={() => setIsRecording(!isRecording)}
                        >
                          {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    <Button size="icon" className="h-11 w-11" onClick={handleSendMessage} disabled={!inputValue.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  {isRecording && (
                    <div className="mt-3 flex items-center justify-center gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <div className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
                      <span className="text-sm text-destructive">Идет запись запроса...</span>
                      <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setIsRecording(false)}>
                        Отмена
                      </Button>
                      <Button variant="destructive" size="sm" className="h-7 text-xs" onClick={() => setIsRecording(false)}>
                        Отправить
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : viewMode === "history" ? (
            // HISTORY VIEW STATE
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="px-5 py-4 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-secondary/60 flex items-center justify-center">
                      <History className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-foreground">История чатов</h2>
                      <p className="text-xs text-muted-foreground/60">{filteredChats.length} чатов</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setViewMode("chat")}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Search */}
              <div className="px-5 py-3 border-b border-border/30">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
                  <Input
                    placeholder="Поиск по истории..."
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    className="pl-9 h-9 bg-secondary/40 border-border/50"
                  />
                </div>
              </div>

              {/* History List */}
              <div className="flex-1 overflow-y-auto p-4">
                {filteredChats.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    {historySearch ? (
                      <>
                        <p className="text-sm font-medium text-muted-foreground/70">Чаты не найдены</p>
                        <p className="text-xs text-muted-foreground/50 mt-1">Попробуйте изменить запрос</p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-muted-foreground/70">История чатов пуста</p>
                        <p className="text-xs text-muted-foreground/50 mt-1 max-w-xs">
                          Начните новый диалог, чтобы Cortex AI помог с задачами, встречами, документами и сообщениями
                        </p>
                        <Button variant="outline" size="sm" className="mt-4" onClick={handleNewChat}>
                          <Plus className="h-4 w-4 mr-2" />
                          Новый чат
                        </Button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Today */}
                    {groupedChats.today.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                          Сегодня
                        </p>
                        <div className="space-y-2">
                          {groupedChats.today.map((chat) => (
                            <HistoryCard
                              key={chat.id}
                              chat={chat}
                              onOpen={() => handleSelectChat(chat)}
                              onRename={() => {
                                setChatToEdit(chat)
                                setRenameChatTitle(chat.title)
                                setShowRenameDialog(true)
                              }}
                              onDelete={() => {
                                setChatToEdit(chat)
                                setShowDeleteDialog(true)
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Yesterday */}
                    {groupedChats.yesterday.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                          Вчера
                        </p>
                        <div className="space-y-2">
                          {groupedChats.yesterday.map((chat) => (
                            <HistoryCard
                              key={chat.id}
                              chat={chat}
                              onOpen={() => handleSelectChat(chat)}
                              onRename={() => {
                                setChatToEdit(chat)
                                setRenameChatTitle(chat.title)
                                setShowRenameDialog(true)
                              }}
                              onDelete={() => {
                                setChatToEdit(chat)
                                setShowDeleteDialog(true)
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Week */}
                    {groupedChats.week.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                          На этой неделе
                        </p>
                        <div className="space-y-2">
                          {groupedChats.week.map((chat) => (
                            <HistoryCard
                              key={chat.id}
                              chat={chat}
                              onOpen={() => handleSelectChat(chat)}
                              onRename={() => {
                                setChatToEdit(chat)
                                setRenameChatTitle(chat.title)
                                setShowRenameDialog(true)
                              }}
                              onDelete={() => {
                                setChatToEdit(chat)
                                setShowDeleteDialog(true)
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Earlier */}
                    {groupedChats.earlier.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                          Ранее
                        </p>
                        <div className="space-y-2">
                          {groupedChats.earlier.map((chat) => (
                            <HistoryCard
                              key={chat.id}
                              chat={chat}
                              onOpen={() => handleSelectChat(chat)}
                              onRename={() => {
                                setChatToEdit(chat)
                                setRenameChatTitle(chat.title)
                                setShowRenameDialog(true)
                              }}
                              onDelete={() => {
                                setChatToEdit(chat)
                                setShowDeleteDialog(true)
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            // CHAT VIEW STATE
            <div className="flex-1 flex flex-col min-h-0">
              {/* Chat Header */}
              <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">
                      {selectedChat?.title || "Cortex AI"}
                    </h2>
                    <p className="text-xs text-muted-foreground/60">Рабочий AI-ассистент</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => {
                      if (selectedChat) {
                        setChatToEdit(selectedChat)
                        setRenameChatTitle(selectedChat.title)
                        setShowRenameDialog(true)
                      }
                    }}>
                      <Pencil className="h-4 w-4 mr-2" />
                      Переименовать чат
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Pin className="h-4 w-4 mr-2" />
                      Закрепить
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <X className="h-4 w-4 mr-2" />
                      Очистить чат
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => {
                        if (selectedChat) {
                          setChatToEdit(selectedChat)
                          setShowDeleteDialog(true)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Удалить чат
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      message.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.role === "assistant" && (
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[70%] rounded-xl px-4 py-3",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary/60"
                      )}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      {message.actions && message.actions.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.actions.map((action) => {
                            const ActionIcon = getActionIcon(action.type)
                            return (
                              <Link
                                key={action.id}
                                href={action.href}
                                className={cn(
                                  "flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:opacity-80",
                                  getActionColor(action.type)
                                )}
                              >
                                <ActionIcon className="h-4 w-4" />
                                <span className="text-xs font-medium">{action.title}</span>
                                <ChevronRight className="h-3 w-3 ml-auto" />
                              </Link>
                            )
                          })}
                        </div>
                      )}
                      <p className={cn(
                        "text-[10px] mt-2",
                        message.role === "user" ? "text-primary-foreground/60" : "text-muted-foreground/50"
                      )}>
                        {message.time}
                      </p>
                    </div>
                    {message.role === "user" && (
                      <div className="h-8 w-8 rounded-lg bg-secondary/60 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-muted-foreground">ВЫ</span>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Prompts */}
              <div className="px-5 pb-2">
                <div className="flex flex-wrap gap-2">
                  {suggestedPrompts.slice(0, 3).map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => handlePromptClick(prompt)}
                      className="px-3 py-1.5 rounded-full bg-secondary/40 hover:bg-secondary/60 border border-border/40 text-xs text-muted-foreground hover:text-foreground transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Спросите Cortex AI о задачах, встречах, документах или действиях..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      className="pr-20 h-11 bg-secondary/40 border-border/50"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground/50 hover:text-muted-foreground">
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-7 w-7",
                          isRecording ? "text-destructive" : "text-muted-foreground/50 hover:text-muted-foreground"
                        )}
                        onClick={() => setIsRecording(!isRecording)}
                      >
                        {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <Button size="icon" className="h-11 w-11" onClick={handleSendMessage} disabled={!inputValue.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                {isRecording && (
                  <div className="mt-3 flex items-center justify-center gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <div className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
                    <span className="text-sm text-destructive">Идет запись запроса...</span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setIsRecording(false)}>
                      Отмена
                    </Button>
                    <Button variant="destructive" size="sm" className="h-7 text-xs" onClick={() => setIsRecording(false)}>
                      Отправить
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN - Context & Quick Actions */}
        <div className="hidden lg:flex flex-col rounded-xl bg-card border border-border/60 overflow-hidden">
          <div className="p-4 border-b border-border/50">
            <h2 className="text-sm font-semibold text-foreground">Быстрые действия</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* AI Actions */}
            <div>
              <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                Действия AI
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/tasks/create"
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all text-center"
                >
                  <ListChecks className="h-5 w-5 text-primary" />
                  <span className="text-[11px] font-medium text-muted-foreground">Создать задачу</span>
                </Link>
                <Link
                  href="/meetings/create"
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all text-center"
                >
                  <Calendar className="h-5 w-5 text-success" />
                  <span className="text-[11px] font-medium text-muted-foreground">Назначить встречу</span>
                </Link>
                <Link
                  href="/documents"
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all text-center"
                >
                  <FileText className="h-5 w-5 text-amber-500" />
                  <span className="text-[11px] font-medium text-muted-foreground">Подготовить документ</span>
                </Link>
                <Link
                  href="/reports"
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all text-center"
                >
                  <BarChart3 className="h-5 w-5 text-teal-400" />
                  <span className="text-[11px] font-medium text-muted-foreground">Открыть отчеты</span>
                </Link>
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-2 h-8 text-xs text-muted-foreground">
                <AlertTriangle className="h-3.5 w-3.5 mr-2 text-amber-500" />
                Выделить риски
              </Button>
            </div>

            {/* Recommendation */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-primary" />
                <p className="text-xs font-semibold text-primary">Рекомендация AI</p>
              </div>
              <p className="text-xs text-muted-foreground/80 leading-relaxed mb-3">
                После встречи с клиентом не созданы задачи по двум договоренностям. Предлагаю сформировать их автоматически и назначить ответственных.
              </p>
              <Button size="sm" className="w-full h-8 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 mr-2" />
                Создать задачи
              </Button>
            </div>

            {/* Context */}
            <div>
              <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider mb-3">
                Контекст
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/40">
                  <div className="flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Активных задач</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">12</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/40">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-success" />
                    <span className="text-xs text-muted-foreground">Встреч на неделе</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">4</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/40">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-amber-500" />
                    <span className="text-xs text-muted-foreground">Документов в работе</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">3</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <span className="text-xs text-amber-500/80">Зона риска</span>
                  </div>
                  <Badge className="text-[10px] bg-amber-500/20 text-amber-500 border-amber-500/30">1</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rename Dialog */}
      <Dialog open={showRenameDialog} onOpenChange={setShowRenameDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Переименовать чат</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder="Название чата"
              value={renameChatTitle}
              onChange={(e) => setRenameChatTitle(e.target.value)}
              className="h-10"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRenameDialog(false)}>
              Отмена
            </Button>
            <Button onClick={handleRenameChat} disabled={!renameChatTitle.trim()}>
              Сохранить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить чат?</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              Чат &quot;{chatToEdit?.title}&quot; будет удален без возможности восстановления.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Отмена
            </Button>
            <Button variant="destructive" onClick={handleDeleteChat}>
              Удалить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Chat History Item Component
function ChatHistoryItem({
  chat,
  isSelected,
  onSelect,
  onRename,
  onDelete,
}: {
  chat: AIChat
  isSelected: boolean
  onSelect: () => void
  onRename: () => void
  onDelete: () => void
}) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onSelect() }}
      className={cn(
        "group flex items-start gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
        isSelected ? "bg-primary/10" : "hover:bg-secondary/50"
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          {chat.isPinned && <Pin className="h-3 w-3 text-primary flex-shrink-0" />}
          <p className={cn(
            "text-xs font-medium truncate",
            isSelected ? "text-primary" : "text-foreground/90"
          )}>
            {chat.title}
          </p>
        </div>
        <p className="text-[10px] text-muted-foreground/50 truncate mt-0.5">
          {chat.preview}
        </p>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <span className="text-[10px] text-muted-foreground/40">{chat.date}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onRename() }}>
              <Pencil className="h-4 w-4 mr-2" />
              Переименовать
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
              <Pin className="h-4 w-4 mr-2" />
              Закрепить
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={(e) => { e.stopPropagation(); onDelete() }}>
              <Trash2 className="h-4 w-4 mr-2" />
              Удалить
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

// History Card Component
function HistoryCard({
  chat,
  onOpen,
  onRename,
  onDelete,
}: {
  chat: AIChat
  onOpen: () => void
  onRename: () => void
  onDelete: () => void
}) {
  return (
    <div className="group p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-border/40 transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {chat.isPinned && <Pin className="h-3.5 w-3.5 text-primary flex-shrink-0" />}
            <p className="text-sm font-medium text-foreground truncate">{chat.title}</p>
          </div>
          <p className="text-xs text-muted-foreground/60 line-clamp-2">{chat.preview}</p>
          <p className="text-[10px] text-muted-foreground/40 mt-2">{chat.date}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onOpen}>
              <ChevronRight className="h-4 w-4 mr-2" />
              Открыть
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onRename}>
              <Pencil className="h-4 w-4 mr-2" />
              Переименовать
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={onDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Удалить
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="sm" className="h-7 text-xs flex-1" onClick={onOpen}>
          Открыть
        </Button>
      </div>
    </div>
  )
}
