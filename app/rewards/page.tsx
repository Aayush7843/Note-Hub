"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BottomNav } from "@/components/bottom-nav"
import { ArrowLeft, Trophy, Flame, Zap, Star, Upload, ShoppingBag, Sparkles, Target, CheckCircle2 } from "lucide-react"

const missions = [
  {
    id: 1,
    title: "Upload 1 note",
    reward: "+20 coins",
    xp: 10,
    completed: true,
    icon: Upload,
  },
  {
    id: 2,
    title: "Make 1 sale",
    reward: "+10 XP",
    xp: 10,
    completed: true,
    icon: ShoppingBag,
  },
  {
    id: 3,
    title: "Review someone's notes",
    reward: "+5 XP",
    xp: 5,
    completed: false,
    icon: Star,
  },
  {
    id: 4,
    title: "7-day login streak",
    reward: "+50 XP",
    xp: 50,
    completed: false,
    icon: Flame,
  },
]

const redeemItems = [
  {
    id: 1,
    title: "Free Note Credit",
    description: "Get any note for free",
    cost: 100,
    icon: Star,
  },
  {
    id: 2,
    title: "Premium Badge",
    description: "Stand out with premium badge",
    cost: 200,
    icon: Trophy,
  },
  {
    id: 3,
    title: "Profile Boost",
    description: "7-day visibility boost",
    cost: 150,
    icon: Zap,
  },
  {
    id: 4,
    title: "Custom Theme",
    description: "Unlock exclusive themes",
    cost: 300,
    icon: Sparkles,
  },
]

export default function RewardsPage() {
  const currentLevel = 7
  const currentXP = 450
  const nextLevelXP = 600
  const xpProgress = (currentXP / nextLevelXP) * 100
  const coins = 87

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="gradient-bg p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full" asChild>
            <Link href="/home">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <h1 className="text-xl font-bold text-white">Rewards</h1>
          <div className="w-10" />
        </div>

        {/* Level Card */}
        <Card className="glass-card border-2 border-white/30 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-white/80 text-sm mb-1">Your Level</p>
                  <p className="text-3xl font-bold text-white">{currentLevel}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-sm mb-1">Coins</p>
                <Badge className="bg-white text-primary px-3 py-1.5 rounded-xl text-lg font-bold">{coins}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/80">XP Progress</span>
                <span className="text-white font-semibold">
                  {currentXP} / {nextLevelXP}
                </span>
              </div>
              <Progress value={xpProgress} className="h-3" />
              <p className="text-xs text-white/60 text-center">
                {nextLevelXP - currentXP} XP to Level {currentLevel + 1}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* Streak Calendar */}
        <Card className="glass-card border-border/50 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Daily Streak</h3>
              <Badge className="ml-auto gradient-bg text-white px-2 py-1 rounded-lg">12 days</Badge>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-semibold ${
                    i < 12 ? "gradient-bg text-white" : "glass-card text-muted-foreground"
                  }`}
                >
                  {i < 7 ? ["M", "T", "W", "T", "F", "S", "S"][i] : i - 6}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Daily Missions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Daily Missions
            </h3>
          </div>

          <div className="space-y-3">
            {missions.map((mission) => {
              const Icon = mission.icon
              return (
                <Card
                  key={mission.id}
                  className={`glass-card border-border/50 rounded-2xl ${mission.completed ? "border-2 border-primary/30" : ""}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${mission.completed ? "gradient-bg" : "bg-muted"}`}
                      >
                        {mission.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-white" />
                        ) : (
                          <Icon className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">{mission.title}</h4>
                        <p className="text-xs text-muted-foreground">{mission.reward}</p>
                      </div>
                      {mission.completed ? (
                        <Badge className="bg-primary/10 text-primary border-0">Completed</Badge>
                      ) : (
                        <Button size="sm" className="gradient-bg text-white rounded-lg">
                          Start
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Redeem Store */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Redeem Store
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {redeemItems.map((item) => {
              const Icon = item.icon
              return (
                <Card key={item.id} className="glass-card border-border/50 rounded-2xl">
                  <CardContent className="p-4">
                    <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full rounded-lg glass-card border-border/50 bg-transparent"
                    >
                      {item.cost} coins
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
