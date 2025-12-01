"use client"

import Link from "next/link"
import { ArrowLeft, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function JadwalPage() {
  const jadwalData = [
    {
      id: 1,
      hari: "Senin",
      jam: "08:00 - 09:00",
      mataPelajaran: "Matematika",
      kelas: "Kelas 3A",
      ruangan: "Ruang 3A",
    },
    {
      id: 2,
      hari: "Senin",
      jam: "09:00 - 10:00",
      mataPelajaran: "Bahasa Indonesia",
      kelas: "Kelas 3B",
      ruangan: "Ruang 3B",
    },
    {
      id: 3,
      hari: "Selasa",
      jam: "07:30 - 08:30",
      mataPelajaran: "Matematika",
      kelas: "Kelas 3A",
      ruangan: "Ruang 3A",
    },
    {
      id: 4,
      hari: "Selasa",
      jam: "10:00 - 11:00",
      mataPelajaran: "IPA",
      kelas: "Kelas 3C",
      ruangan: "Lab IPA",
    },
    {
      id: 5,
      hari: "Rabu",
      jam: "08:00 - 09:00",
      mataPelajaran: "Matematika",
      kelas: "Kelas 3A",
      ruangan: "Ruang 3A",
    },
    {
      id: 6,
      hari: "Kamis",
      jam: "09:00 - 10:00",
      mataPelajaran: "Bahasa Indonesia",
      kelas: "Kelas 3A",
      ruangan: "Ruang 3A",
    },
  ]

  const hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20 mb-4 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Dashboard
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">Jadwal Mengajar</h1>
          <p className="text-sm opacity-90">Lihat jadwal mengajar Anda sesuai dengan hari yang ditentukan admin</p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="space-y-8">
          {hari.map((h) => {
            const jadwalHari = jadwalData.filter((j) => j.hari === h)
            if (jadwalHari.length === 0) return null

            return (
              <div key={h}>
                <h3 className="font-semibold text-lg mb-3 text-primary">{h}</h3>
                <div className="space-y-3">
                  {jadwalHari.map((jadwal) => (
                    <Card key={jadwal.id} className="p-4 border-l-4 border-l-primary">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-base">{jadwal.mataPelajaran}</p>
                          <div className="flex flex-col gap-2 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {jadwal.jam}
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              {jadwal.kelas} - {jadwal.ruangan}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                            {jadwal.kelas}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex gap-2 justify-end mt-12 pt-4 border-t">
          <Link href="/">
            <Button variant="outline">Kembali ke Dashboard</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
