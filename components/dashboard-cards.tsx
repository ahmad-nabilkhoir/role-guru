"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QrCode, BookOpen, Calendar, FileText } from "lucide-react"

export function DashboardCards() {
  const menuItems = [
    {
      id: "absensi",
      title: "Generate Absensi",
      description: "Buat QR code absensi siswa",
      icon: QrCode,
      color: "bg-blue-500",
      href: "/absensi",
    },
    {
      id: "nilai",
      title: "Input Nilai",
      description: "Masukkan nilai siswa per kelas",
      icon: BookOpen,
      color: "bg-green-500",
      href: "/nilai",
    },
    {
      id: "jadwal",
      title: "Lihat Jadwal Mengajar",
      description: "Tampilkan jadwal mengajar Anda",
      icon: Calendar,
      color: "bg-amber-500",
      href: "/jadwal",
    },
    {
      id: "tugas",
      title: "Input Informasi Tugas",
      description: "Berikan tugas kepada siswa",
      icon: FileText,
      color: "bg-purple-500",
      href: "/tugas",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Selamat datang kembali!</h2>
        <p className="text-muted-foreground">Pilih menu di bawah untuk memulai</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.id} href={item.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden h-full">
                <div className={`h-2 ${item.color}`} />
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <CardDescription className="mt-1">{item.description}</CardDescription>
                    </div>
                    <div className={`p-3 rounded-lg ${item.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-primary hover:bg-primary/90">Buka</Button>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
