"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, User, Mail, Lock, GraduationCap, Building2, Calendar } from "lucide-react"

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
    college: "",
    year: "",
  })

  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/signup/interests")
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
          <Link href="/">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
      </div>

      <div className="flex-1 flex flex-col max-w-md mx-auto w-full pb-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 space-y-6 shadow-xl border border-slate-200/50 animate-in slide-in-from-bottom fade-in zoom-in-95 duration-700">
          <div className="space-y-2 text-center animate-in fade-in slide-in-from-top duration-500 delay-200">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Create Account</h1>
            <p className="text-slate-500 text-sm">Join thousands of students learning together</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[300ms]">
              <Label htmlFor="name" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <User className="w-4 h-4 text-blue-600" />
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  focusedField === "name"
                    ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                    : "hover:bg-slate-100/80"
                }`}
                required
              />
            </div>

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[350ms]">
              <Label htmlFor="email" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Mail className="w-4 h-4 text-blue-600" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  focusedField === "email"
                    ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                    : "hover:bg-slate-100/80"
                }`}
                required
              />
            </div>

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[400ms]">
              <Label htmlFor="password" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Lock className="w-4 h-4 text-blue-600" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  focusedField === "password"
                    ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                    : "hover:bg-slate-100/80"
                }`}
                required
              />
            </div>

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[450ms]">
              <Label htmlFor="course" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                Course
              </Label>
              <Input
                id="course"
                placeholder="B.Tech Computer Science"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                onFocus={() => setFocusedField("course")}
                onBlur={() => setFocusedField(null)}
                className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  focusedField === "course"
                    ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                    : "hover:bg-slate-100/80"
                }`}
                required
              />
            </div>

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[500ms]">
              <Label htmlFor="college" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Building2 className="w-4 h-4 text-blue-600" />
                College/University
              </Label>
              <Input
                id="college"
                placeholder="Your College Name"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                onFocus={() => setFocusedField("college")}
                onBlur={() => setFocusedField(null)}
                className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  focusedField === "college"
                    ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                    : "hover:bg-slate-100/80"
                }`}
                required
              />
            </div>

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-[550ms]">
              <Label htmlFor="year" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Calendar className="w-4 h-4 text-blue-600" />
                Year
              </Label>
              <Select onValueChange={(value) => setFormData({ ...formData, year: value })} required>
                <SelectTrigger
                  className={`h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-slate-900 transition-all duration-300 ${
                    focusedField === "year"
                      ? "scale-[1.02] border-blue-500 shadow-lg shadow-blue-500/20 bg-white"
                      : "hover:bg-slate-100/80"
                  }`}
                  onFocus={() => setFocusedField("year")}
                  onBlur={() => setFocusedField(null)}
                >
                  <SelectValue placeholder="Select your year" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="1">1st Year</SelectItem>
                  <SelectItem value="2">2nd Year</SelectItem>
                  <SelectItem value="3">3rd Year</SelectItem>
                  <SelectItem value="4">4th Year</SelectItem>
                  <SelectItem value="5">5th Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg animate-in fade-in slide-in-from-bottom duration-500 delay-[600ms]"
            >
              Continue
            </Button>
          </form>

          <div className="text-center animate-in fade-in duration-500 delay-[700ms]">
            <p className="text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
