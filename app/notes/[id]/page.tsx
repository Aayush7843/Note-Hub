"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Star, Heart, Share2, Shield, Sparkles, TrendingUp, Eye } from "lucide-react"

const mockReviews = [
  {
    id: 1,
    name: "Ananya R.",
    rating: 5,
    comment: "Super helpful notes! Helped me ace my exam.",
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Vikram S.",
    rating: 4,
    comment: "Good content, well organized.",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Neha K.",
    rating: 5,
    comment: "Best notes I've purchased. Worth every rupee!",
    date: "2 weeks ago",
  },
]

export default function NoteDetailPage() {
  const [liked, setLiked] = useState(false)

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
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="ghost"
              className={`text-white hover:bg-white/10 rounded-full ${liked ? "text-red-400" : ""}`}
              onClick={() => setLiked(!liked)}
            >
              <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
            </Button>
            <Button size="icon" variant="ghost" className="text-white hover:bg-white/10 rounded-full">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-white text-balance">Data Structures & Algorithms</h1>
          <div className="flex flex-wrap gap-2">
            <Badge className="glass-card bg-white/20 text-white border-0">Computer Science</Badge>
            <Badge className="glass-card bg-white/20 text-white border-0">Semester 3</Badge>
            <Badge className="glass-card bg-white/20 text-white border-0">Handwritten</Badge>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* AI Quality Score Card */}
        <Card className="glass-card border-2 border-primary/30 rounded-2xl overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">AI Quality Score</h3>
                <p className="text-xs text-muted-foreground">Verified by NoteHub AI</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium">Originality</span>
                  <span className="text-sm font-bold text-primary">98%</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium">Neatness</span>
                  <span className="text-sm font-bold text-primary">95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium">Completeness</span>
                  <span className="text-sm font-bold text-primary">92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Seller Info */}
        <Card className="glass-card border-border/50 rounded-2xl">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-primary">
                <AvatarFallback className="gradient-bg text-white">PS</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">Priya Sharma</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span>4.8 Rating</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>234 Sales</span>
                  </div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                Follow
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Pages */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            Preview Pages
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((page) => (
              <div key={page} className="relative aspect-[3/4] glass-card rounded-2xl overflow-hidden">
                <img
                  src={`/notes-page-.jpg?height=400&width=300&query=notes page ${page}`}
                  alt={`Preview page ${page}`}
                  className="w-full h-full object-cover blur-[2px]"
                />
                {/* Watermark overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="text-white/80 font-bold text-2xl rotate-[-25deg]">NoteHub</div>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge className="bg-background/90 text-foreground text-xs">Page {page}</Badge>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-center text-muted-foreground mt-3 flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            Previews are watermarked. Buy to get clean copies
          </p>
        </div>

        {/* Reviews */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Reviews (127)</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-bold">4.8</span>
            </div>
          </div>

          <div className="space-y-3">
            {mockReviews.map((review) => (
              <Card key={review.id} className="glass-card border-border/50 rounded-2xl">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-sm">{review.name}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-3 rounded-xl glass-card border-border/50 bg-transparent">
            See All Reviews
          </Button>
        </div>
      </div>

      {/* Bottom Buy Bar */}
      <div className="fixed bottom-0 left-0 right-0 glass-card border-t border-border/50 p-6">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Price</p>
            <p className="text-2xl font-bold">₹35</p>
          </div>
          <Button size="lg" className="flex-1 h-14 rounded-2xl gradient-bg text-white hover:opacity-90">
            Buy Notes
          </Button>
        </div>
      </div>
    </div>
  )
}
