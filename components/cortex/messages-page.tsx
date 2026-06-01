"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Pin,
  Info,
  Paperclip,
  Mic,
  Send,
  Sparkles,
  ArrowRight,
  Plus,
  CheckCircle2,
  FileText,
  Play,
  X,
  Users,
  MessageSquare,
  ListChecks,
  Zap,
  Clock,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Types
interface Chat {
  id: string
  type: "personal" | "group"
  name: string
  avatar?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  participants?: number
}

interface Message {
  id: string
  senderId: string
  senderName: string
  senderInitials: string
  content: string
  time: string
  isVoice?: boolean
  voiceDuration?: string
  isMine?: boolean
}

// Mock data
const mockChats: Chat[] = [
  {
    id: "1",
    type: "group",
    name: "Команда продаж",
    lastMessage: "По встрече с клиентом AI уже собрал summary...",
    lastMessageTime: "10:42",
    unreadCount: 0,
    participants: 6,
  },
  {
    id: "2",
    type: "personal",
    name: "Алексей И.",
    lastMessage: "Возьму это сегодня, но нужен комментарий",
    lastMessageTime: "09:15",
    unreadCount: 2,
  },
  {
    id: "3",
    type: "personal",
    name: "Мария П.",
    lastMessage: "Тогда после этого обновим документ",
    lastMessageTime: "Вчера",
    unreadCount: 0,
  },
  {
    id: "4",
    type: "group",
    name: "Внедрение клиента",
    lastMessage: "Нужно согласовать график на следующую неделю",
    lastMessageTime: "Вчера",
    unreadCount: 0,
    participants: 4,
  },
  {
    id: "5",
    type: "group",
    name: "Операционный sync",
    lastMessage: "Все задачи закрыты, спасибо команде!",
    lastMessageTime: "Пн",
    unreadCount: 0,
    participants: 8,
  },
  {
    id: "6",
    type: "group",
    name: "Документы и согласование",
    lastMessage: "Договор загружен в систему",
    lastMessageTime: "Пн",
    unreadCount: 1,
    participants: 3,
  },
  {
    id: "7",
    type: "personal",
    name: "Ирина В.",
    lastMessage: "Я могу собрать вводные до 15:00",
    lastMessageTime: "20.03",
    unreadCount: 0,
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "maria",
    senderName: "Мария П.",
    senderInitials: "МП",
    content: "Коллеги, по КП для клиента нужен обновленный бюджетный сценарий. Текущий вариант уже устарел.",
    time: "09:32",
  },
  {
    id: "2",
    senderId: "alexey",
    senderName: "Алексей И.",
    senderInitials: "АИ",
    content: "Возьму это сегодня, но нужен комментарий от sales по маржинальности. Кто может помочь?",
    time: "09:45",
    isMine: true,
  },
  {
    id: "3",
    senderId: "irina",
    senderName: "Ирина В.",
    senderInitials: "ИВ",
    content: "Я могу собрать вводные до 15:00. У меня есть актуальные данные по марже от финансов.",
    time: "09:52",
  },
  {
    id: "4",
    senderId: "maria",
    senderName: "Мария П.",
    senderInitials: "МП",
    content: "Отлично! Тогда после этого обновим документ и отправим клиенту до конца дня.",
    time: "10:05",
  },
  {
    id: "5",
    senderId: "dmitry",
    senderName: "Дмитрий К.",
    senderInitials: "ДК",
    content: "",
    time: "10:18",
    isVoice: true,
    voiceDuration: "00:34",
  },
  {
    id: "6",
    senderId: "alexey",
    senderName: "Алексей И.",
    senderInitials: "АИ",
    content: "По встрече с клиентом AI уже собрал summary, можно посмотреть результат в разделе встреч.",
    time: "10:42",
    isMine: true,
  },
]

// Filter tabs
const filterTabs = [
  { id: "all", label: "Все" },
  { id: "personal", label: "Личные" },
  { id: "group", label: "Группы" },
  { id: "unread", label: "Непрочитанные" },
]

// Quick AI actions
const quickAIActions = [
  { label: "Узнать, что я пропустил", icon: Clock },
  { label: "Сформировать summary", icon: FileText },
  { label: "Выделить задачи", icon: ListChecks },
  { label: "Улучшить ответ", icon: Zap },
]

// Extracted actions
const extractedActions = [
  { type: "task", label: "Обновить бюджетный сценарий", href: "/tasks/create" },
  { type: "task", label: "Собрать вводные от sales", href: "/tasks/create" },
  { type: "document", label: "Черновик КП", href: "/documents/1" },
]

export function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(mockChats[0])
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [messageText, setMessageText] = useState("")
  const [showVoiceActions, setShowVoiceActions] = useState<string | null>(null)
  const [chatSearch, setChatSearch] = useState("")

  // Filter chats
  const filteredChats = mockChats.filter((chat) => {
    // Search filter
    if (chatSearch && !chat.name.toLowerCase().includes(chatSearch.toLowerCase())) {
      return false
    }
    // Tab filter
    if (activeFilter === "personal" && chat.type !== "personal") return false
    if (activeFilter === "group" && chat.type !== "group") return false
    if (activeFilter === "unread" && chat.unreadCount === 0) return false
    return true
  })

  const noSearchResults = chatSearch && filteredChats.length === 0

  return (
    <div className="flex h-[calc(100vh-3.5rem)] -m-5 lg:-m-8">
      {/* Left Column - Chat List */}
      <div className="w-80 flex-shrink-0 border-r border-border/50 flex flex-col bg-card/30">
        {/* Header */}
        <div className="p-4 border-b border-border/40">
          <h2 className="text-lg font-semibold text-foreground mb-3" suppressHydrationWarning>Сообщения</h2>
          
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
            <Input
              placeholder="Поиск по сообщениям..."
              value={chatSearch}
              onChange={(e) => setChatSearch(e.target.value)}
              className="pl-9 h-9 bg-secondary/40 border-border/40 text-sm placeholder:text-muted-foreground/50"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                  activeFilter === tab.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                <span suppressHydrationWarning>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {noSearchResults ? (
            <div className="flex flex-col items-center justify-center h-48 px-4 text-center">
              <Search className="h-8 w-8 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground/70 mb-1" suppressHydrationWarning>По вашему запросу сообщения не найдены</p>
              <p className="text-xs text-muted-foreground/50" suppressHydrationWarning>Попробуйте изменить запрос или перейти в другой раздел</p>
            </div>
          ) : (
            <div className="p-2">
              {filteredChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg transition-all mb-1",
                    selectedChat?.id === chat.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-secondary/50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold flex-shrink-0",
                      chat.type === "group" ? "bg-primary/15 text-primary" : "bg-secondary text-foreground/80"
                    )}>
                      {chat.type === "group" ? <Users className="h-4 w-4" /> : chat.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[13px] font-medium text-foreground/90 truncate" suppressHydrationWarning>
                          {chat.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground/60 flex-shrink-0" suppressHydrationWarning>
                          {chat.lastMessageTime}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-muted-foreground/70 truncate" suppressHydrationWarning>
                          {chat.lastMessage}
                        </p>
                        {chat.unreadCount > 0 && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground px-1.5">
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* New Chat Button */}
        <div className="p-3 border-t border-border/40">
          <Button variant="outline" size="sm" className="w-full h-9 text-xs">
            <Plus className="h-4 w-4 mr-2" />
            <span suppressHydrationWarning>Новый чат</span>
          </Button>
        </div>
      </div>

      {/* Center Column - Conversation */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col min-w-0">
          {/* Conversation Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border/40 bg-card/50">
            <div className="flex items-center gap-3">
              <div className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold",
                selectedChat.type === "group" ? "bg-primary/15 text-primary" : "bg-secondary text-foreground/80"
              )}>
                {selectedChat.type === "group" ? <Users className="h-4 w-4" /> : selectedChat.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground" suppressHydrationWarning>{selectedChat.name}</h3>
                <p className="text-xs text-muted-foreground/60" suppressHydrationWarning>
                  {selectedChat.type === "group" ? `${selectedChat.participants} участников` : "Личный чат"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/70 hover:text-foreground">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/70 hover:text-foreground">
                <Pin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/70 hover:text-foreground">
                <Info className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {mockMessages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.isMine && "flex-row-reverse"
                )}
              >
                {/* Avatar */}
                {!message.isMine && (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-foreground/70 flex-shrink-0">
                    {message.senderInitials}
                  </div>
                )}

                {/* Message Content */}
                <div className={cn(
                  "max-w-[70%] space-y-1",
                  message.isMine && "text-right"
                )}>
                  {!message.isMine && (
                    <p className="text-[11px] font-medium text-muted-foreground/70" suppressHydrationWarning>
                      {message.senderName}
                    </p>
                  )}
                  
                  {message.isVoice ? (
                    <div className="relative">
                      <button
                        onClick={() => setShowVoiceActions(showVoiceActions === message.id ? null : message.id)}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm",
                          message.isMine
                            ? "bg-primary/15 text-foreground"
                            : "bg-secondary/60 text-foreground"
                        )}
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                          <Play className="h-3.5 w-3.5 text-primary ml-0.5" />
                        </div>
                        <div className="flex-1">
                          <div className="h-1 w-24 bg-muted-foreground/20 rounded-full">
                            <div className="h-full w-1/3 bg-primary/60 rounded-full" />
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground/60" suppressHydrationWarning>{message.voiceDuration}</span>
                      </button>
                      
                      {/* Voice Actions Popup */}
                      {showVoiceActions === message.id && (
                        <div className="absolute top-full left-0 mt-2 p-2 bg-card border border-border/60 rounded-lg shadow-lg z-10 min-w-[180px]">
                          <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-wider px-2 mb-2" suppressHydrationWarning>
                            AI-действия
                          </p>
                          {["Транскрибировать", "Сформировать summary", "Выделить задачи"].map((action) => (
                            <button
                              key={action}
                              className="w-full text-left px-2 py-1.5 text-xs text-foreground/80 hover:bg-secondary/60 rounded transition-colors"
                              onClick={() => setShowVoiceActions(null)}
                            >
                              <span suppressHydrationWarning>{action}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={cn(
                      "px-4 py-2.5 rounded-xl text-[13px] leading-relaxed",
                      message.isMine
                        ? "bg-primary/15 text-foreground"
                        : "bg-secondary/60 text-foreground"
                    )}>
                      <span suppressHydrationWarning>{message.content}</span>
                    </div>
                  )}
                  
                  <p className={cn(
                    "text-[10px] text-muted-foreground/50",
                    message.isMine ? "text-right" : "text-left"
                  )} suppressHydrationWarning>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Composer */}
          <div className="p-4 border-t border-border/40 bg-card/30">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <Input
                  placeholder="Напишите сообщение..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="pr-24 h-11 bg-secondary/40 border-border/40 text-sm placeholder:text-muted-foreground/50 rounded-xl"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground/50 hover:text-foreground">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground/50 hover:text-foreground">
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Button size="icon" className="h-11 w-11 rounded-xl bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <button className="flex items-center gap-1.5 mt-2 text-xs text-ai/80 hover:text-ai transition-colors">
              <Sparkles className="h-3 w-3" />
              <span suppressHydrationWarning>AI-помощь</span>
            </button>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/50 mb-4">
            <MessageSquare className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2" suppressHydrationWarning>Выберите диалог</h3>
          <p className="text-sm text-muted-foreground/70 max-w-xs mb-4" suppressHydrationWarning>
            Откройте личный или групповой чат, чтобы продолжить работу
          </p>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            <span suppressHydrationWarning>Начать новый чат</span>
          </Button>
        </div>
      )}

      {/* Right Column - AI Panel */}
      <div className="w-80 flex-shrink-0 border-l border-border/50 flex flex-col bg-card/30 hidden xl:flex">
        {/* Header */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border/40">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/15">
            <Sparkles className="h-4 w-4 text-ai" />
          </div>
          <div>
            <span className="text-sm font-semibold text-foreground" suppressHydrationWarning>AI по переписке</span>
            <p className="text-[11px] text-muted-foreground/70" suppressHydrationWarning>Анализ и действия</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-5">
          {/* Quick AI Actions */}
          <div className="pt-4">
            <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1 mb-2.5" suppressHydrationWarning>
              Быстрые действия
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickAIActions.map((action) => (
                <button
                  key={action.label}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-border/40 transition-all text-center"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/10 mb-2">
                    <action.icon className="h-4 w-4 text-ai/80" />
                  </div>
                  <span className="text-[10px] font-medium text-foreground/80 leading-tight" suppressHydrationWarning>{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Thread Summary */}
          <div>
            <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1 mb-2.5" suppressHydrationWarning>
              Резюме обсуждения
            </p>
            <div className="p-3.5 rounded-xl bg-secondary/30 border border-border/30">
              <p className="text-[13px] text-foreground/80 leading-relaxed" suppressHydrationWarning>
                В переписке обсуждается обновление коммерческого предложения для клиента. Основная развилка — бюджетный сценарий и вводные от sales. Следующее действие — собрать комментарии до 15:00 и обновить документ.
              </p>
            </div>
          </div>

          {/* Extracted Actions */}
          <div>
            <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1 mb-2.5" suppressHydrationWarning>
              Что можно сделать
            </p>
            <div className="space-y-2">
              {extractedActions.map((action, i) => (
                <Link
                  key={i}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-border/40 transition-all group"
                >
                  <div className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg flex-shrink-0",
                    action.type === "task" ? "bg-primary/10" : "bg-warning/10"
                  )}>
                    {action.type === "task" ? (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    ) : (
                      <FileText className="h-4 w-4 text-warning" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-muted-foreground/60 mb-0.5" suppressHydrationWarning>
                      {action.type === "task" ? "Создать задачу" : "Открыть документ"}
                    </p>
                    <p className="text-xs font-medium text-foreground/90 truncate" suppressHydrationWarning>{action.label}</p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>

          {/* AI Recommendation */}
          <div>
            <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider px-1 mb-2.5" suppressHydrationWarning>
              Рекомендация AI
            </p>
            <div className="p-4 rounded-xl bg-ai/8 border border-ai/15">
              <div className="flex items-center gap-2 mb-2.5">
                <Sparkles className="h-3.5 w-3.5 text-ai" />
                <span className="text-xs font-semibold text-ai" suppressHydrationWarning>Рекомендация</span>
              </div>
              <p className="text-[13px] text-foreground/80 leading-relaxed mb-4" suppressHydrationWarning>
                В обсуждении уже есть 2 договоренности, которые лучше зафиксировать как задачи, чтобы не потерять их в переписке.
              </p>
              <Button size="sm" className="w-full h-9 text-xs font-medium bg-ai/90 hover:bg-ai text-ai-foreground shadow-sm">
                <span suppressHydrationWarning>Создать задачи</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Shell variant
export function MessagesPageWithShell() {
  return <MessagesPage />
}
