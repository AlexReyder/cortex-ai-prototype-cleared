"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  CheckSquare,
  Calendar,
  Sparkles,
  MessageSquare,
  FileText,
  BarChart3,
  Users,
  Settings,
  LayoutDashboard,
  Shield,
  User,
  LogOut,
  ChevronLeft,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Menu items with inline labels - using suppressHydrationWarning on each span
const mainMenuItems: { label: string; href: string; icon: typeof Home }[] = [
  { label: "Главная", href: "/", icon: Home },
  { label: "Задачи", href: "/tasks", icon: CheckSquare },
  { label: "Встречи", href: "/meetings", icon: Calendar },
  { label: "AI-ассистент", href: "/ai", icon: Sparkles },
  { label: "Сообщения", href: "/messages", icon: MessageSquare },
  { label: "Документы", href: "/documents", icon: FileText },
  { label: "Отчёты", href: "/reports", icon: BarChart3 },
  { label: "Команда", href: "/team", icon: Users },
  { label: "Настройки", href: "/settings", icon: Settings },
]

const adminMenuItems: { label: string; href: string; icon: typeof Home }[] = [
  { label: "CEO Dashboard", href: "/ceo", icon: LayoutDashboard },
  { label: "Администрирование", href: "/admin", icon: Shield },
]

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border/60 bg-sidebar transition-all duration-200",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between px-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/90 shadow-sm shadow-primary/20">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-sidebar-foreground">Cortex AI</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/" className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary/90 shadow-sm shadow-primary/20">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className={cn(
            "h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/80",
            collapsed && "hidden"
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      {/* Main Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {mainMenuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn("h-[18px] w-[18px] flex-shrink-0", isActive ? "text-sidebar-primary" : "text-current")} />
                  {!collapsed && <span suppressHydrationWarning>{item.label}</span>}
                  {isActive && !collapsed && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-sidebar-primary" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Admin Section */}
        <div className="mt-8 pt-4 border-t border-sidebar-border/50">
          {!collapsed && (
            <p className="px-3 mb-3 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider" suppressHydrationWarning>
              Управление
            </p>
          )}
          <ul className="space-y-1">
            {adminMenuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                    )}
                  >
                    <item.icon className={cn("h-[18px] w-[18px] flex-shrink-0", isActive ? "text-sidebar-primary" : "text-current")} />
                    {!collapsed && <span suppressHydrationWarning>{item.label}</span>}
                    {isActive && !collapsed && (
                      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-sidebar-primary" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-sidebar-border/50 p-3">
        <Link
          href="/profile"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all duration-150"
        >
          <User className="h-[18px] w-[18px] flex-shrink-0" />
          {!collapsed && <span suppressHydrationWarning>Профиль</span>}
        </Link>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all duration-150"
        >
          <LogOut className="h-[18px] w-[18px] flex-shrink-0" />
          {!collapsed && <span suppressHydrationWarning>Выйти</span>}
        </button>
      </div>
    </aside>
  )
}

export function MobileSidebarTrigger({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="ghost" size="icon" onClick={onClick} className="lg:hidden h-8 w-8">
      <Menu className="h-5 w-5" />
    </Button>
  )
}

export function MobileSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex-1 overflow-y-auto py-4 px-3">
      <ul className="space-y-1">
        {mainMenuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn("h-[18px] w-[18px] flex-shrink-0", isActive ? "text-sidebar-primary" : "text-current")} />
                <span suppressHydrationWarning>{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 pt-4 border-t border-sidebar-border/50">
        <p className="px-3 mb-3 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider" suppressHydrationWarning>
          Управление
        </p>
        <ul className="space-y-1">
          {adminMenuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn("h-[18px] w-[18px] flex-shrink-0", isActive ? "text-sidebar-primary" : "text-current")} />
                  <span suppressHydrationWarning>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-8 pt-4 border-t border-sidebar-border/50">
        <Link
          href="/profile"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all duration-150"
        >
          <User className="h-[18px] w-[18px] flex-shrink-0" />
          <span suppressHydrationWarning>Профиль</span>
        </Link>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all duration-150"
        >
          <LogOut className="h-[18px] w-[18px] flex-shrink-0" />
          <span suppressHydrationWarning>Выйти</span>
        </button>
      </div>
    </nav>
  )
}
