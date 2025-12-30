"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import {
  Bell,
  Heart,
  MessageCircle,
  UserPlus,
  Star,
  TrendingUp,
  ArrowLeft,
  MoreHorizontal,
  X,
} from "lucide-react"
import Link from "next/link"

const initialNotifications = [
  {
    id: 1,
    type: "like",
    user: "Rahul Kumar",
    action: "liked your note",
    target: "Data Structures & Algorithms",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "comment",
    user: "Priya Sharma",
    action: "commented on your note",
    target: "Organic Chemistry Notes",
    time: "4 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "follow",
    user: "Amit Singh",
    action: "started following you",
    time: "1 day ago",
    read: true,
  },
  {
    id: 4,
    type: "star",
    user: "Sneha Patel",
    action: "gave 5 stars to your note",
    target: "Financial Accounting",
    time: "2 days ago",
    read: true,
  },
  {
    id: 5,
    type: "trending",
    action: "Your note is trending",
    target: "Machine Learning Basics",
    time: "3 days ago",
    read: true,
  },
]

function getNotificationIcon(type: string) {
  switch (type) {
    case "like":
      return <Heart className="w-5 h-5 text-red-500" />
    case "comment":
      return <MessageCircle className="w-5 h-5 text-blue-500" />
    case "follow":
      return <UserPlus className="w-5 h-5 text-green-500" />
    case "star":
      return <Star className="w-5 h-5 text-yellow-500" />
    case "trending":
      return <TrendingUp className="w-5 h-5 text-purple-500" />
    default:
      return <Bell className="w-5 h-5 text-gray-500" />
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications)

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter(notification => notification.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link href="/home">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-semibold">Notifications</h1>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4 space-y-3">
        {notifications.map((notification) => (
          <Card
            key={notification.id}
            className={`transition-colors hover:bg-muted/50 ${
              !notification.read ? "border-l-4 border-l-blue-500 bg-blue-50/50" : ""
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {notification.user && (
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="text-xs">
                          {notification.user.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {notification.user}
                      </span>{" "}
                      {notification.action}
                      {notification.target && (
                        <span className="font-medium text-foreground">
                          {" "}{notification.target}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {notification.time}
                    </p>
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <Badge variant="secondary" className="text-xs px-2 py-0.5">
                          New
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-6 h-6 rounded-full hover:bg-red-100 hover:text-red-600"
                        onClick={() => removeNotification(notification.id)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}