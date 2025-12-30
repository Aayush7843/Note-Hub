"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Shield, Eye, Lock, AlertTriangle } from "lucide-react"

export default function SecurityPage() {
  const router = useRouter()

  const handleFinish = () => {
    router.push("/home")
  }

  return (
    <div className="min-h-screen gradient-bg flex flex-col p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="glass-card rounded-3xl p-8 space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 glass-card rounded-3xl flex items-center justify-center">
              <Shield className="w-10 h-10 text-primary" />
            </div>
          </div>

          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-bold gradient-text">Content Protection</h1>
            <p className="text-sm text-muted-foreground">We protect creators and their work</p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3 p-4 glass-card rounded-2xl">
              <Eye className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm mb-1">Screenshot Protection</h3>
                <p className="text-xs text-muted-foreground">
                  Screenshots are automatically blocked to protect note creators
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 glass-card rounded-2xl">
              <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm mb-1">Watermarked Previews</h3>
                <p className="text-xs text-muted-foreground">
                  All preview pages are watermarked. Buy to get clean copies
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 glass-card rounded-2xl border-2 border-destructive/20">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm mb-1 text-destructive">Important</h3>
                <p className="text-xs text-muted-foreground">
                  Sharing purchased notes is strictly prohibited and may result in account termination
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button
              onClick={handleFinish}
              size="lg"
              className="w-full h-12 rounded-xl gradient-bg text-white hover:opacity-90"
            >
              I Understand, Let's Go!
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
