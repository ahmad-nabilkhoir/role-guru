"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Edit2, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function NilaiPage() {
  const [step, setStep] = useState<"kelas" | "siswa" | "input">("kelas")
  const [selectedKelas, setSelectedKelas] = useState("")
  const [selectedSiswa, setSelectedSiswa] = useState<any>(null)

  const kelasOptions = [
    { id: "1", nama: "Kelas 1" },
    { id: "2", nama: "Kelas 2" },
    { id: "3", nama: "Kelas 3" },
    { id: "4", nama: "Kelas 4" },
    { id: "5", nama: "Kelas 5" },
    { id: "6", nama: "Kelas 6" },
  ]

  const siswaList = [
    { id: 1, nama: "Ahmad Pratama", nilai: { uts: 85, uas: 88, tugas: 90 } },
    { id: 2, nama: "Bella Kartika", nilai: { uts: 92, uas: 95, tugas: 98 } },
    { id: 3, nama: "Citra Dewi", nilai: { uts: 78, uas: 80, tugas: 82 } },
    { id: 4, nama: "Doni Setiawan", nilai: { uts: null, uas: null, tugas: 85 } },
  ]

  const [nilaiData, setNilaiData] = useState(siswaList)

  const handleSelectKelas = (kelas: string) => {
    setSelectedKelas(kelas)
    setStep("siswa")
  }

  const handleInputNilai = (siswaId: number) => {
    const siswa = nilaiData.find((s) => s.id === siswaId)
    setSelectedSiswa(siswa)
    setStep("input")
  }

  const handleSaveNilai = (values: any) => {
    setNilaiData(nilaiData.map((s) => (s.id === selectedSiswa.id ? { ...s, nilai: values } : s)))
    setStep("siswa")
  }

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
          <h1 className="text-2xl font-bold">Input Nilai</h1>
          <p className="text-sm opacity-90">Masukkan nilai siswa dari kelas pilihan</p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {step === "kelas" && (
          <Card className="max-w-2xl p-8 mx-auto">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Pilih Kelas</h2>
                <p className="text-sm text-muted-foreground mt-1">Pilih kelas untuk melihat daftar siswa</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {kelasOptions.map((kelas) => (
                  <Button
                    key={kelas.id}
                    variant="outline"
                    className="h-20 text-base hover:bg-primary hover:text-primary-foreground bg-transparent"
                    onClick={() => handleSelectKelas(kelas.id)}
                  >
                    {kelas.nama}
                  </Button>
                ))}
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Link href="/">
                  <Button variant="outline">Batal</Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        {step === "siswa" && (
          <Card className="max-w-3xl p-8 mx-auto">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Daftar Siswa</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Kelas: <strong>{kelasOptions.find((k) => k.id === selectedKelas)?.nama}</strong>
                </p>
              </div>

              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-sm font-medium">
                  Kelas yang dipilih:{" "}
                  <strong>{selectedKelas && kelasOptions.find((k) => k.id === selectedKelas)?.nama}</strong>
                </p>
              </div>

              <div className="space-y-3">
                {nilaiData.map((siswa) => (
                  <Card key={siswa.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{siswa.nama}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {siswa.nilai.uts ? `UTS: ${siswa.nilai.uts}` : "UTS: -"} |
                          {siswa.nilai.uas ? ` UAS: ${siswa.nilai.uas}` : " UAS: -"} |
                          {siswa.nilai.tugas ? ` Tugas: ${siswa.nilai.tugas}` : " Tugas: -"}
                        </p>
                      </div>
                      <Button size="sm" className="gap-2" onClick={() => handleInputNilai(siswa.id)}>
                        <Edit2 className="h-4 w-4" />
                        Input/Edit
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button variant="outline" onClick={() => setStep("kelas")}>
                  Kembali
                </Button>
                <Link href="/">
                  <Button variant="outline">Tutup</Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        {step === "input" && selectedSiswa && (
          <InputNilaiForm siswa={selectedSiswa} onSave={handleSaveNilai} onCancel={() => setStep("siswa")} />
        )}
      </main>
    </div>
  )
}

function InputNilaiForm({ siswa, onSave, onCancel }: any) {
  const [nilai, setNilai] = useState(siswa.nilai || { uts: "", uas: "", tugas: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(nilai)
  }

  return (
    <Card className="max-w-2xl p-8 mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-xl font-bold">Input Nilai Siswa</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Input nilai untuk: <strong>{siswa.nama}</strong>
          </p>
        </div>

        <div className="bg-primary/10 p-4 rounded-lg">
          <p className="text-sm font-medium">
            Input Nilai untuk: <strong>{siswa.nama}</strong>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="uts">Nilai UTS</Label>
            <Input
              id="uts"
              type="number"
              min="0"
              max="100"
              value={nilai.uts || ""}
              onChange={(e) => setNilai({ ...nilai, uts: e.target.value ? Number.parseInt(e.target.value) : null })}
              placeholder="0-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="uas">Nilai UAS</Label>
            <Input
              id="uas"
              type="number"
              min="0"
              max="100"
              value={nilai.uas || ""}
              onChange={(e) => setNilai({ ...nilai, uas: e.target.value ? Number.parseInt(e.target.value) : null })}
              placeholder="0-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tugas">Nilai Tugas</Label>
            <Input
              id="tugas"
              type="number"
              min="0"
              max="100"
              value={nilai.tugas || ""}
              onChange={(e) => setNilai({ ...nilai, tugas: e.target.value ? Number.parseInt(e.target.value) : null })}
              placeholder="0-100"
            />
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-4 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" className="gap-2">
            <Save className="h-4 w-4" />
            Simpan Nilai
          </Button>
        </div>
      </form>
    </Card>
  )
}
