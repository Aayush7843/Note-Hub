"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Upload, Sparkles, TrendingUp, IndianRupee } from "lucide-react"

const categories = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Commerce",
  "Economics",
  "English Literature",
  "History",
]

export default function UploadPage() {
  const router = useRouter()
  const [price, setPrice] = useState([25])
  const [files, setFiles] = useState<File[]>([])
  const [formData, setFormData] = useState({ title: "", description: "", subject: "", semester: "", type: "" })

  const estimatedEarnings = Math.floor(price[0] * 0.8 * 100)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/upload/success")
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 overflow-x-hidden">
      <div className="gradient-primary px-6 pt-14 pb-8 rounded-b-[28px] shadow-card">
        <div className="flex items-center gap-3 mb-2">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/15 rounded-xl" asChild>
            <Link href="/home">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">Upload Notes</h1>
            <p className="text-white/80 text-sm">Share your knowledge and earn</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-5 -mt-4 space-y-4">
        {/* Upload Area */}
        <Card className="bg-white border-2 border-dashed border-indigo-300 rounded-2xl shadow-soft">
          <CardContent className="p-5">
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center shadow-soft">
                  <Upload className="w-7 h-7 text-white" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-slate-800 mb-0.5">Upload PDF or Images</p>
                  <p className="text-sm text-slate-500">Tap to browse files</p>
                </div>
                {files.length > 0 && (
                  <Badge className="bg-indigo-100 text-indigo-700 border-indigo-300">
                    {files.length} file(s) selected
                  </Badge>
                )}
              </div>
              <input
                id="file-upload"
                type="file"
                multiple
                accept=".pdf,image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </CardContent>
        </Card>

        {/* Auto-detect */}
        {files.length > 0 && (
          <Card className="bg-white border-0 rounded-xl shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Auto-detected: Handwritten</p>
                  <p className="text-xs text-slate-500">AI detected handwriting in your notes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Details */}
        <Card className="bg-white border-0 rounded-xl shadow-soft">
          <CardContent className="p-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-800">
                Note Title
              </Label>
              <Input
                id="title"
                placeholder="e.g., Data Structures & Algorithms"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-slate-800">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Brief description of your notes..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="rounded-xl bg-slate-50 border-slate-200 text-slate-900 min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-slate-800">Subject</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, subject: value })} required>
                  <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-800">Semester</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, semester: value })} required>
                  <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <SelectItem key={sem} value={String(sem)}>
                        Sem {sem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price */}
        <Card className="bg-white border-0 rounded-xl shadow-soft">
          <CardContent className="p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-slate-800">Set Price</Label>
                <Badge className="gradient-primary text-white px-3 py-1 rounded-lg text-base">₹{price[0]}</Badge>
              </div>
              <Slider value={price} onValueChange={setPrice} min={3} max={50} step={1} className="w-full" />
              <div className="flex justify-between text-xs text-slate-500">
                <span>₹3</span>
                <span>₹50</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Earnings */}
        <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 border-0 rounded-xl overflow-hidden shadow-card">
          <CardContent className="p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Earnings Estimator</h3>
                <p className="text-xs text-white/80">Based on average sales</p>
              </div>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <p className="text-sm text-white/90 mb-1">If 100 students buy at ₹{price[0]}</p>
              <p className="text-2xl font-bold flex items-center gap-1 text-white">
                <IndianRupee className="w-5 h-5" />
                {estimatedEarnings.toLocaleString()}
              </p>
              <p className="text-xs text-white/80 mt-0.5">You earn 80% commission</p>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <Button
          type="submit"
          size="lg"
          disabled={files.length === 0}
          className="w-full h-14 rounded-xl gradient-primary text-white shadow-card active-scale transition-smooth disabled:opacity-50"
        >
          Publish Notes
        </Button>
      </form>
    </div>
  )
}
