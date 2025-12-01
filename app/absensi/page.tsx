"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, QrCode, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AbsensiPage() {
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

    const totalSiswa = 28
    const siswaHadir = siswaAbsen.length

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
                    <h1 className="text-2xl font-bold">Generate Absensi</h1>
                    <p className="text-sm opacity-90">Buat QR code absensi dan kelola daftar kehadiran siswa</p>
                </div>
            </header>

            {/* Content */}
            <main className="container mx-auto px-4 py-8">
                {step === "form" && (
                    <Card className="max-w-2xl p-8 mx-auto">
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-bold">Form Input Absensi</h2>
                                <p className="text-sm text-muted-foreground mt-1">Isi data berikut untuk generate QR code</p>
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

                            <div className="flex gap-2 justify-end pt-4">
                                <Link href="/">
                                    <Button variant="outline">Batal</Button>
                                </Link>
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
                    </Card>
                )}

                {step === "qr" && (
                    <div className="max-w-2xl mx-auto space-y-8">
                        <Card className="p-8">
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold">QR Code Absensi</h2>
                                    <p className="text-sm text-muted-foreground mt-1">Tampilkan atau unduh QR code di bawah ini</p>
                                </div>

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
                        </Card>
                    </div>
                )}

                {step === "daftar" && (
                    <div className="max-w-2xl mx-auto space-y-6">
                        <Card className="p-8">
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold">Daftar Absensi Siswa</h2>
                                    <p className="text-sm text-muted-foreground mt-1">Pantau siswa yang sudah melakukan absensi</p>
                                </div>

                                <div className="flex gap-2 items-center justify-between">
                                    <div className="flex gap-4">
                                        <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={() => setStep("qr")}>
                                            Kembali
                                        </Button>
                                    </div>
                                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                                        <RefreshCw className="h-4 w-4" />
                                        Refresh
                                    </Button>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                                        <p className="text-sm text-green-800 dark:text-green-200">Hadir</p>
                                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{siswaHadir}</p>
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-950 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
                                        <p className="text-sm text-amber-800 dark:text-amber-200">Total Siswa</p>
                                        <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{totalSiswa}</p>
                                    </div>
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
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${siswa.status === "Hadir"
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

                                <div className="flex gap-2 justify-end pt-4 border-t">
                                    <Link href="/">
                                        <Button variant="outline">Kembali ke Dashboard</Button>
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}
            </main>
        </div>
    )
}
