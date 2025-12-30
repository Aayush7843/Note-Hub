"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BottomNav } from "@/components/bottom-nav"
import { Search, MoreVertical, Edit3 } from "lucide-react"

const conversations = [
  {
    id: 1,
    name: "Rahul Kumar",
    lastMessage: "Thanks for the notes! They really helped.",
    time: "2m",
    unread: 2,
    avatar: "RK",
    online: true,
  },
  {
    id: 2,
    name: "Aisha Patel",
    lastMessage: "Can you share the PDF?",
    time: "1h",
    unread: 0,
    avatar: "AP",
    online: false,
  },
  { id: 3, name: "Arjun Singh", lastMessage: "Sent you the link", time: "3h", unread: 0, avatar: "AS", online: true },
  {
    id: 4,
    name: "Neha Kapoor",
    lastMessage: "Great notes, very helpful!",
    time: "1d",
    unread: 0,
    avatar: "NK",
    online: false,
  },
]

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="gradient-primary px-6 pt-14 pb-8 rounded-b-[28px] shadow-card">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-white">Messages</h1>
          <div className="flex gap-2">
            <Button size="icon" variant="ghost" className="w-10 h-10 text-white hover:bg-white/15 rounded-xl">
              <Edit3 className="w-5 h-5" />
            </Button>
            <Button size="icon" variant="ghost" className="w-10 h-10 text-white hover:bg-white/15 rounded-xl">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search conversations..."
            className="h-12 pl-12 rounded-xl bg-white border-0 text-slate-900 placeholder:text-slate-400 shadow-soft font-medium"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="px-5 pt-5 space-y-3">
        {conversations.map((conv) => (
          <Link key={conv.id} href={`/chat/${conv.id}`}>
            <Card className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth mb-3">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12 border-2 border-slate-100">
                      <AvatarFallback className="gradient-primary text-white font-bold">{conv.avatar}</AvatarFallback>
                    </Avatar>
                    {conv.online && (
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
                    )}
                    {conv.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 gradient-primary rounded-full flex items-center justify-center">
                        <span className="text-[10px] text-white font-bold">{conv.unread}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className={`font-semibold text-sm ${conv.unread > 0 ? "text-slate-900" : "text-slate-700"}`}>
                        {conv.name}
                      </h3>
                      <span className={`text-xs font-medium ${conv.unread > 0 ? "text-indigo-600" : "text-slate-400"}`}>
                        {conv.time}
                      </span>
                    </div>
                    <p
                      className={`text-sm truncate ${conv.unread > 0 ? "text-slate-700 font-medium" : "text-slate-500"}`}
                    >
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}
