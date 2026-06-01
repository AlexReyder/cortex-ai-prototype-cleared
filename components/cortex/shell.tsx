"use client"

import { useState } from "react"
import { Sidebar, MobileSidebarTrigger, MobileSidebarContent } from "./sidebar"
import { Topbar } from "./topbar"
import { AIPanel } from "./ai-panel"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface ShellProps {
  children: React.ReactNode
  showAIPanel?: boolean
}

export function Shell({ children, showAIPanel = true }: ShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border">
            <div className="flex justify-end p-2">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <MobileSidebarContent onNavigate={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-200",
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-60"
        )}
      >
        {/* Topbar with mobile trigger */}
        <div className="flex items-center gap-2 lg:gap-0">
          <div className="lg:hidden pl-4 py-3">
            <MobileSidebarTrigger onClick={() => setMobileSidebarOpen(true)} />
          </div>
          <div className="flex-1">
            <Topbar />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-1 relative">
          <main className="flex-1 p-5 lg:p-8 overflow-auto">
            {children}
          </main>
          {showAIPanel && (
            <div className="hidden xl:block sticky top-0 h-screen">
              <AIPanel />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
