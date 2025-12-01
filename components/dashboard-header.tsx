"use client"

import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Guru</h1>
          <p className="text-sm opacity-90">SD NEGERI 001</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="font-semibold">Ibu Siti Nurhaliza</p>
            <p className="text-xs opacity-75">Guru Kelas 3A</p>
          </div>
          <Button variant="ghost" size="icon" className="hover:bg-primary-foreground hover:text-primary">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
