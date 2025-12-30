"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, TrendingUp, Users, Eye } from "lucide-react"

export default function UploadSuccessPage() {
  return (
    <div className="min-h-screen gradient-bg flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 glass-card rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white">Notes Published!</h1>
          <p className="text-white/80">Your notes are now live on NoteHub</p>
        </div>

        {/* Celebration Stats */}
        <Card className="glass-card border-border/50 rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-white/80">Potential Earnings</p>
                <p className="text-xl font-bold text-white">₹2,000+</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-white/80">Estimated Reach</p>
                <p className="text-xl font-bold text-white">500+ Students</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-white/80">XP Earned</p>
                <p className="text-xl font-bold text-white">+50 XP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button asChild size="lg" className="w-full h-14 rounded-2xl bg-white text-primary hover:bg-white/90">
            <Link href="/profile">View My Profile</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full h-14 rounded-2xl bg-white/10 text-white border-white/30 hover:bg-white/20"
          >
            <Link href="/home">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
