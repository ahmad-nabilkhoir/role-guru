"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, AlertCircle, Edit2, Trash2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { format, isPast } from "date-fns"
import { id } from "date-fns/locale"

export default function TugasPage() {
  const [step, setStep] = useState<"form" | "list">("list")
  const [formData, setFormData] = useState({
    mataPelajaran: "",
    judulTugas: "",
    deskripsi: "",
    deadline: "",
  })
  const [tugas, setTugas] = useState([
    {
      id: 1,
      mataPelajaran: "Matematika",
      judul: "PR Bab 3 - Pecahan",
      deskripsi: "Kerjakan soal nomor 1-10 halaman 45",
      deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      status: "Aktif",
    },
    {
      id: 2,
      mataPelajaran: "Bahasa Indonesia",
      judul: "Menulis Cerita Pendek",
      deskripsi: 'Buat cerita pendek minimal 500 kata dengan tema "Petualangan"',
      deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: "Deadline Berakhir",
    },
    {
      id: 3,
      mataPelajaran: "IPA",
      judul: "Laporan Praktikum Air",
      deskripsi: "Buat laporan hasil praktikum perubahan wujud air",
      deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      status: "Aktif",
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.mataPelajaran && formData.judulTugas && formData.deskripsi && formData.deadline) {
      const newTugas = {
        id: tugas.length + 1,
        mataPelajaran: formData.mataPelajaran,
        judul: formData.judulTugas,
        deskripsi: formData.deskripsi,
        deadline: new Date(formData.deadline),
        status: isPast(new Date(formData.deadline)) ? "Deadline Berakhir" : "Aktif",
      }
      setTugas([...tugas, newTugas])
      setFormData({
        mataPelajaran: "",
        judulTugas: "",
        deskripsi: "",
        deadline: "",
      })
      setStep("list")
    }
  }

  const handleDelete = (id: number) => {
    setTugas(tugas.filter((t) => t.id !== id))
  }

  const isDeadlineExpired = (deadline: Date) => isPast(deadline)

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
          <h1 className="text-2xl font-bold">Informasi Tugas</h1>
          <p className="text-sm opacity-90">Kelola tugas siswa dan pantau deadline</p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {step === "form" && (
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Buat Tugas Baru</h2>
                <p className="text-sm text-muted-foreground mt-1">Isi form di bawah untuk membuat tugas baru</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Mata Pelajaran</Label>
                  <Select
                    value={formData.mataPelajaran}
                    onValueChange={(value) => setFormData({ ...formData, mataPelajaran: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih mata pelajaran" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="matematika">Matematika</SelectItem>
                      <SelectItem value="bahasa-indonesia">Bahasa Indonesia</SelectItem>
                      <SelectItem value="ipa">IPA</SelectItem>
                      <SelectItem value="ips">IPS</SelectItem>
                      <SelectItem value="pkn">PKN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Judul Tugas</Label>
                  <Input
                    value={formData.judulTugas}
                    onChange={(e) => setFormData({ ...formData, judulTugas: e.target.value })}
                    placeholder="Contoh: PR Bab 3"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Deskripsi Tugas</Label>
                <Textarea
                  value={formData.deskripsi}
                  onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                  placeholder="Jelaskan tugas secara detail..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Deadline Tugas</Label>
                <Input
                  type="datetime-local"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => setStep("list")}>
                  Batal
                </Button>
                <Button type="submit" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Simpan Tugas
                </Button>
              </div>
            </form>
          </Card>
        )}

        {step === "list" && (
          <div className="space-y-6">
            <Button onClick={() => setStep("form")} className="gap-2">
              <Plus className="h-4 w-4" />
              Buat Tugas Baru
            </Button>

            <div className="space-y-3">
              {tugas.map((t) => {
                const isExpired = isDeadlineExpired(t.deadline)
                return (
                  <Card
                    key={t.id}
                    className={`p-4 border-l-4 ${isExpired ? "border-l-destructive bg-destructive/5" : "border-l-accent"}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-base">{t.judul}</p>
                          {isExpired && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-destructive/10 text-destructive text-xs rounded-full">
                              <AlertCircle className="h-3 w-3" />
                              Expired
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{t.mataPelajaran}</p>
                        <p className="text-sm mt-2">{t.deskripsi}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Deadline: {format(t.deadline, "EEEE, dd MMMM yyyy HH:mm", { locale: id })}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium text-center whitespace-nowrap ${
                            isExpired ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"
                          }`}
                        >
                          {t.status}
                        </span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="gap-1">
                            <Edit2 className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDelete(t.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Link href="/">
                <Button variant="outline">Kembali ke Dashboard</Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
