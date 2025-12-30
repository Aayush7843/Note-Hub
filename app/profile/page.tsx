"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BottomNav } from "@/components/bottom-nav"
import {
  Settings,
  TrendingUp,
  Users,
  Star,
  Trophy,
  Award,
  Target,
  IndianRupee,
  ChevronRight,
  Edit2,
} from "lucide-react"

const uploadedNotes = [
  { id: 1, title: "Linear Algebra Notes", sales: 45, earnings: 1125, rating: 4.7 },
  { id: 2, title: "Database Management Systems", sales: 67, earnings: 1675, rating: 4.9 },
  { id: 3, title: "Operating Systems Complete", sales: 34, earnings: 850, rating: 4.6 },
]

const badges = [
  { id: 1, name: "Top Seller", icon: Trophy, color: "from-amber-400 to-orange-500" },
  { id: 2, name: "100 Sales", icon: Target, color: "from-blue-400 to-indigo-500" },
  { id: 3, name: "5-Star Club", icon: Star, color: "from-purple-400 to-pink-500" },
  { id: 4, name: "First Upload", icon: Award, color: "from-emerald-400 to-teal-500" },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="gradient-primary px-6 pt-14 pb-20 rounded-b-[32px] shadow-card">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <Button size="icon" variant="ghost" className="w-10 h-10 text-white hover:bg-white/15 rounded-xl">
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* Profile Info */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Avatar className="w-24 h-24 border-4 border-white/30 shadow-card">
              <AvatarFallback className="bg-white text-indigo-600 text-2xl font-bold">PS</AvatarFallback>
            </Avatar>
            <Button
              size="icon"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white text-indigo-600 shadow-soft"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>
          <h2 className="text-xl font-bold text-white mb-0.5">Priya Sharma</h2>
          <p className="text-white/90 text-sm font-medium">B.Tech CSE - 3rd Year</p>
          <p className="text-white/70 text-sm">IIT Delhi</p>
        </div>
      </div>

      <div className="px-5 -mt-10 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-2">
                <Users className="w-5 h-5 text-white" />
              </div>
              <p className="text-xl font-bold text-slate-800">1,247</p>
              <p className="text-xs text-slate-500 font-medium">Followers</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-xl font-bold text-slate-800">892</p>
              <p className="text-xs text-slate-500 font-medium">Following</p>
            </CardContent>
          </Card>
        </div>

        {/* Wallet */}
        <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 border-0 rounded-2xl overflow-hidden shadow-card">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-white/90 mb-1 font-medium">Total Earnings</p>
                <p className="text-3xl font-bold flex items-center gap-1 text-white">
                  <IndianRupee className="w-6 h-6" />
                  3,650
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <Button size="lg" className="w-full h-12 rounded-xl bg-white text-emerald-600 hover:bg-white/95 font-bold">
              Withdraw to UPI
            </Button>
          </CardContent>
        </Card>

        {/* Badges */}
        <div>
          <h3 className="font-bold text-slate-800 mb-3">Badges Earned</h3>
          <div className="grid grid-cols-4 gap-3">
            {badges.map((badge) => {
              const Icon = badge.icon
              return (
                <div key={badge.id} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${badge.color} rounded-xl flex items-center justify-center shadow-soft active-scale transition-smooth`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-[10px] text-center text-slate-600 font-medium leading-tight">{badge.name}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Notes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800">My Notes</h3>
            <Button
              variant="ghost"
              className="text-indigo-600 font-semibold text-sm h-auto p-0 hover:bg-transparent flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {uploadedNotes.map((note) => (
              <Card key={note.id} className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1.5 text-slate-800">{note.title}</h4>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-bold text-slate-800">{note.rating}</span>
                      </div>
                    </div>
                    <div className="gradient-primary px-3 py-1 rounded-lg">
                      <span className="text-white font-bold text-sm">₹{note.earnings}</span>
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs text-slate-500 font-medium">
                    <span>{note.sales} sales</span>
                    <span>•</span>
                    <span>₹{note.earnings} earned</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
