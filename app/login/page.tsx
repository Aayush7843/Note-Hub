"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Mail, Lock } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/home")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 flex flex-col p-6 overflow-x-hidden">
      <div className="flex items-center mb-8 animate-in fade-in slide-in-from-left duration-500">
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

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 space-y-6 shadow-xl border border-slate-200/50 animate-in slide-in-from-bottom fade-in zoom-in-95 duration-700">
          <div className="space-y-2 text-center animate-in fade-in slide-in-from-top duration-500 delay-200">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Welcome Back</h1>
            <p className="text-slate-500 text-sm">Log in to continue your journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-300">
              <Label htmlFor="email" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Mail className="w-4 h-4 text-blue-600" />
                Email or Phone
              </Label>
              <Input
                id="email"
                type="text"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <div className="space-y-2 animate-in fade-in slide-in-from-right duration-500 delay-400">
              <Label htmlFor="password" className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                <Lock className="w-4 h-4 text-blue-600" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            <div className="text-right animate-in fade-in duration-500 delay-500">
              <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg animate-in fade-in slide-in-from-bottom duration-500 delay-600"
            >
              Log In
            </Button>
          </form>

          <div className="text-center animate-in fade-in duration-500 delay-700">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link href="/signup" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
