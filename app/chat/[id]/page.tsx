"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Send, Paperclip, MoreVertical, ExternalLink } from "lucide-react"

const messages = [
  {
    id: 1,
    text: "Hi! I'm interested in your Data Structures notes",
    sender: "them",
    time: "10:30 AM",
  },
  {
    id: 2,
    text: "Here's the link to the notes",
    sender: "me",
    time: "10:32 AM",
  },
  {
    id: 3,
    text: "",
    sender: "me",
    time: "10:32 AM",
    noteLink: {
      title: "Data Structures & Algorithms",
      price: 35,
      thumbnail: "/handwritten-notes-data-structures.jpg",
    },
  },
  {
    id: 4,
    text: "Thanks for the notes!",
    sender: "them",
    time: "10:45 AM",
  },
]

export default function ChatConversationPage() {
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (message.trim()) {
      // Send message logic
      setMessage("")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="glass-card border-b border-border/50 p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hover:bg-muted rounded-full" asChild>
            <Link href="/chat">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>

          <Avatar className="w-10 h-10 border-2 border-primary/30">
            <AvatarFallback className="gradient-bg text-white">RK</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h2 className="font-semibold">Rahul Kumar</h2>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>

          <Button size="icon" variant="ghost" className="hover:bg-muted rounded-full">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
            {msg.noteLink ? (
              <Card
                className={`glass-card border-border/50 rounded-2xl max-w-xs ${msg.sender === "me" ? "border-primary/30" : ""}`}
              >
                <CardContent className="p-3">
                  <div className="flex gap-3 mb-2">
                    <div className="w-16 h-16 bg-muted rounded-xl flex-shrink-0">
                      <img
                        src={msg.noteLink.thumbnail || "/placeholder.svg"}
                        alt={msg.noteLink.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-1">{msg.noteLink.title}</h4>
                      <Badge className="gradient-bg text-white px-2 py-0.5 rounded-lg text-xs">
                        ₹{msg.noteLink.price}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full rounded-lg text-xs bg-transparent">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    View Note
                  </Button>
                  <p className="text-[10px] text-muted-foreground text-right mt-2">{msg.time}</p>
                </CardContent>
              </Card>
            ) : (
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  msg.sender === "me" ? "gradient-bg text-white" : "glass-card"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 text-right ${msg.sender === "me" ? "text-white/70" : "text-muted-foreground"}`}
                >
                  {msg.time}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="glass-card border-t border-border/50 p-4">
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" className="hover:bg-muted rounded-full flex-shrink-0">
            <Paperclip className="w-5 h-5" />
          </Button>

          <Input
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 h-11 rounded-2xl glass-card border-border/50"
          />

          <Button size="icon" onClick={handleSend} className="gradient-bg text-white rounded-full flex-shrink-0">
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
