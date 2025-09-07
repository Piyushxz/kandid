"use client"

import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { cn } from "@/lib/utils"

interface HeaderProps {
  className?: string
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
}

const pathMap: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/leads": "Leads",
  "/campaigns": "Campaigns",
  "/settings": "Settings",
}

export function Header({ className, collapsed, setCollapsed }: HeaderProps) {
  const pathname = usePathname()
  
  const getCurrentPageName = () => {
    return pathMap[pathname] || "Dashboard"
  }

  return (
    <header className={cn("bg-background px-6 py-4", className)}>
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="size-10"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-10 w-10" />
          ) : (
            <PanelLeftClose className="h-10 w-10" />
          )}
        </Button>
        <div className="h-4 w-px bg-border" />
        <h1 className="text-lg  tracking-tight">
          {getCurrentPageName()}
        </h1>
      </div>
    </header>
  )
}