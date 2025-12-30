"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { BookOpen, Code, Briefcase, Heart, Microscope, Calculator, Globe, Palette, ArrowLeft } from "lucide-react"
import Link from "next/link"

const interests = [
  { id: "cs", label: "Computer Science", icon: Code },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "health", label: "Health Sciences", icon: Heart },
  { id: "science", label: "Natural Sciences", icon: Microscope },
  { id: "math", label: "Mathematics", icon: Calculator },
  { id: "humanities", label: "Humanities", icon: Globe },
  { id: "arts", label: "Arts & Design", icon: Palette },
  { id: "general", label: "General Studies", icon: BookOpen },
]

export default function InterestsPage() {
  const router = useRouter()
  const [selected, setSelected] = useState<string[]>([])

  const toggleInterest = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const handleContinue = () => {
    router.push("/signup/security")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 flex flex-col p-6 overflow-x-hidden">
      <div className="flex items-center mb-6 animate-in fade-in slide-in-from-left duration-500">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-700 hover:bg-slate-200/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm"
          asChild
        >
          <Link href="/signup">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
      </div>

      <div className="flex-1 flex flex-col max-w-md mx-auto w-full pb-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 space-y-6 shadow-xl border border-slate-200/50 animate-in slide-in-from-bottom fade-in zoom-in-95 duration-700">
          <div className="space-y-2 text-center animate-in fade-in slide-in-from-top duration-500 delay-200">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Select Your Interests</h1>
            <p className="text-sm text-slate-500">Choose subjects you're interested in (at least 2)</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {interests.map((interest, idx) => {
              const Icon = interest.icon
              const isSelected = selected.includes(interest.id)
              return (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`rounded-2xl p-5 flex flex-col items-center gap-3 transition-all duration-300 animate-in fade-in slide-in-from-bottom ${
                    isSelected
                      ? "bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30 scale-105 text-white"
                      : "bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 hover:scale-105 active:scale-95 text-slate-700"
                  }`}
                  style={{ animationDelay: `${300 + idx * 50}ms` }}
                >
                  <Icon className={`w-8 h-8 ${isSelected ? "text-white" : "text-blue-600"}`} />
                  <span className={`text-sm font-medium text-center ${isSelected ? "text-white" : "text-slate-700"}`}>
                    {interest.label}
                  </span>
                </button>
              )
            })}
          </div>

          <Button
            onClick={handleContinue}
            disabled={selected.length < 2}
            size="lg"
            className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg animate-in fade-in slide-in-from-bottom duration-500 delay-700"
          >
            Continue {selected.length > 0 && `(${selected.length} selected)`}
          </Button>
        </div>
      </div>
    </div>
  )
}
