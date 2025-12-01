"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { QrCode, Download, RefreshCw } from "lucide-react"

interface AbsensiModalProps {
  onClose: () => void
}

export function AbsensiModal({ onClose }: AbsensiModalProps) {
  const [step, setStep] = useState<"form" | "qr" | "daftar">("form")
  const [formData, setFormData] = useState({
    mataPelajaran: "",
    namaGuru: "Ibu Siti Nurhaliza",
    waktuMulai: "",
    waktuSelesai: "",
  })
  const [qrCode, setQrCode] = useState<string>("")
  const [siswaAbsen, setSiswaAbsen] = useState([
    { id: 1, nama: "Ahmad Pratama", waktuScan: "08:15", status: "Hadir" },
    { id: 2, nama: "Bella Kartika", waktuScan: "08:18", status: "Hadir" },
    { id: 3, nama: "Citra Dewi", waktuScan: "08:22", status: "Terlambat" },
  ])

  const handleGenerateQR = () => {
    if (formData.mataPelajaran && formData.waktuMulai && formData.waktuSelesai) {
      const qrData = `ABSENSI:${formData.mataPelajaran}:${Date.now()}`
      setQrCode(qrData)
      setStep("qr")
    }
  }

  const handleAddSiswa = () => {
    setSiswaAbsen([
      ...siswaAbsen,
      {
        id: siswaAbsen.length + 1,
        nama: `Siswa ${siswaAbsen.length + 1}`,
        waktuScan: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        status: "Hadir",
      },
    ])
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate Absensi</DialogTitle>
          <DialogDescription>Buat QR code absensi dan kelola daftar kehadiran siswa</DialogDescription>
        </DialogHeader>

        {step === "form" && (
          <div className="space-y-6">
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
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Nama Guru</Label>
                <Input value={formData.namaGuru} disabled className="bg-muted" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Waktu Mulai</Label>
                <Input
                  type="time"
                  value={formData.waktuMulai}
                  onChange={(e) => setFormData({ ...formData, waktuMulai: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Waktu Selesai</Label>
                <Input
                  type="time"
                  value={formData.waktuSelesai}
                  onChange={(e) => setFormData({ ...formData, waktuSelesai: e.target.value })}
                />
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Total Siswa: <strong>28 siswa</strong> | Sudah Absen: <strong>3 siswa</strong>
              </p>
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={onClose}>
                Batal
              </Button>
              <Button
                onClick={handleGenerateQR}
                className="gap-2"
                disabled={!formData.mataPelajaran || !formData.waktuMulai || !formData.waktuSelesai}
              >
                <QrCode className="h-4 w-4" />
                Generate QR Code
              </Button>
            </div>
          </div>
        )}

        {step === "qr" && (
          <div className="space-y-6">
            <div className="bg-card border-2 border-primary rounded-lg p-8 flex flex-col items-center justify-center gap-4">
              <div className="w-48 h-48 bg-gradient-to-br from-primary/10 to-primary/20 rounded-lg flex items-center justify-center">
                <QrCode className="h-24 w-24 text-primary opacity-50" />
              </div>
              <p className="text-sm text-muted-foreground">
                {formData.mataPelajaran.toUpperCase()} - {formData.waktuMulai}
              </p>
            </div>

            <div className="flex gap-2 justify-center">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Unduh QR Code
              </Button>
              <Button className="gap-2" onClick={() => setStep("daftar")}>
                Lihat Daftar Absen
              </Button>
            </div>
          </div>
        )}

        {step === "daftar" && (
          <div className="space-y-6">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={() => setStep("qr")}>
                Kembali
              </Button>
              <Button variant="outline" size="sm" className="gap-2 ml-auto bg-transparent">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>

            <div className="space-y-3">
              {siswaAbsen.map((siswa) => (
                <Card key={siswa.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{siswa.nama}</p>
                      <p className="text-sm text-muted-foreground">Scan: {siswa.waktuScan}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          siswa.status === "Hadir"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200"
                        }`}
                      >
                        {siswa.status}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
