"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex h-8 items-center rounded-lg bg-secondary/50 p-0.5">
        <div className="flex h-7 w-[72px] items-center justify-center rounded-md text-xs font-medium">
          <Moon className="h-3.5 w-3.5" />
        </div>
        <div className="flex h-7 w-[72px] items-center justify-center rounded-md text-xs font-medium">
          <Sun className="h-3.5 w-3.5" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-8 items-center rounded-lg bg-secondary/60 p-0.5 border border-border/40">
      <button
        onClick={() => setTheme("dark")}
        className={cn(
          "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-all duration-200",
          theme === "dark"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground/80"
        )}
      >
        <Moon className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Темная</span>
      </button>
      <button
        onClick={() => setTheme("light")}
        className={cn(
          "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-all duration-200",
          theme === "light"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground/80"
        )}
      >
        <Sun className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Светлая</span>
      </button>
    </div>
  )
}
