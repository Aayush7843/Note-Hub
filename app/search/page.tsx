"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BottomNav } from "@/components/bottom-nav"
import { Search, TrendingUp, Clock, Users, X, BookOpen, Beaker, Calculator, Code } from "lucide-react"

const trendingSearches = ["Machine Learning", "Organic Chemistry", "Financial Accounting", "Data Structures"]
const recentSearches = ["Python Programming", "Statistics", "Database Systems"]

const searchSuggestions = [
  "Machine Learning",
  "Data Structures & Algorithms",
  "Organic Chemistry",
  "Financial Accounting",
  "Python Programming",
  "Statistics",
  "Database Systems",
  "Calculus",
  "Physics",
  "Computer Networks",
  "Operating Systems",
  "Discrete Mathematics",
  "Linear Algebra",
  "Thermodynamics",
  "Microeconomics",
  "Macroeconomics",
  "Java Programming",
  "Web Development",
  "Mobile App Development",
  "Artificial Intelligence",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Blockchain",
  "Cybersecurity",
  "Cloud Computing",
  "DevOps",
  "Data Science",
  "Big Data",
  "Internet of Things",
]

const suggestedFriends = [
  { id: 1, name: "Rahul Kumar", course: "B.Tech CSE", college: "IIT Delhi", avatar: "RK", mutualFriends: 12 },
  { id: 2, name: "Aisha Patel", course: "B.Com", college: "Delhi University", avatar: "AP", mutualFriends: 8 },
  { id: 3, name: "Arjun Singh", course: "B.Sc Physics", college: "IIT Bombay", avatar: "AS", mutualFriends: 5 },
]

const categories = [
  { name: "Computer Science", count: "2,847", icon: Code, color: "from-blue-500 to-cyan-500" },
  { name: "Mathematics", count: "1,923", icon: Calculator, color: "from-purple-500 to-pink-500" },
  { name: "Physics", count: "1,456", icon: Beaker, color: "from-orange-500 to-red-500" },
  { name: "Commerce", count: "2,134", icon: BookOpen, color: "from-emerald-500 to-teal-500" },
]

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [activeTab, setActiveTab] = useState<"notes" | "people">("notes")
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (query.length > 0) {
      const filtered = searchSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5) // Limit to 5 suggestions
      setFilteredSuggestions(filtered)
    } else {
      setFilteredSuggestions([])
    }
  }, [query])

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    setFilteredSuggestions([])
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="gradient-primary px-6 pt-14 pb-8 rounded-b-[28px] shadow-card">
        <h1 className="text-2xl font-bold text-white mb-5">Discover</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search notes, subjects, people..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-13 pl-12 pr-12 rounded-xl bg-white border-0 text-slate-900 placeholder:text-slate-400 shadow-soft font-medium"
          />
          {query && (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:bg-slate-100 rounded-lg w-9 h-9"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          {/* Auto-suggestions dropdown */}
          {filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-soft border-0 z-50 max-h-60 overflow-y-auto">
              {filteredSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors first:rounded-t-xl last:rounded-b-xl flex items-center gap-3"
                >
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-white/15 rounded-xl">
          <Button
            onClick={() => setActiveTab("notes")}
            className={`flex-1 h-10 rounded-lg font-semibold transition-smooth ${
              activeTab === "notes" ? "bg-white text-indigo-600 shadow-soft" : "bg-transparent text-white/90"
            }`}
          >
            Notes
          </Button>
          <Button
            onClick={() => setActiveTab("people")}
            className={`flex-1 h-10 rounded-lg font-semibold transition-smooth ${
              activeTab === "people" ? "bg-white text-indigo-600 shadow-soft" : "bg-transparent text-white/90"
            }`}
          >
            People
          </Button>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-5">
        {activeTab === "notes" ? (
          <>
            {/* Trending */}
            <Card className="bg-white border-0 rounded-2xl shadow-soft">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800">Trending</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((search) => (
                    <Button
                      key={search}
                      variant="outline"
                      size="sm"
                      className="rounded-lg bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 transition-smooth font-medium"
                      asChild
                    >
                      <Link href={`/search?q=${encodeURIComponent(search)}`}>{search}</Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <h3 className="font-bold text-slate-800">Recent</h3>
                </div>
                <Button
                  variant="ghost"
                  className="text-indigo-600 font-semibold text-sm h-auto p-0 hover:bg-transparent"
                >
                  Clear
                </Button>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search) => (
                  <Card
                    key={search}
                    className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth"
                  >
                    <CardContent className="p-3">
                      <Link
                        href={`/search?q=${encodeURIComponent(search)}`}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                            <Clock className="w-4 h-4 text-slate-400" />
                          </div>
                          <span className="text-sm font-medium text-slate-700">{search}</span>
                        </div>
                        <Search className="w-4 h-4 text-slate-300" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-bold text-slate-800 mb-3">Browse Categories</h3>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <Card
                      key={category.name}
                      className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth"
                    >
                      <CardContent className="p-4">
                        <div
                          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-2`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-semibold text-sm mb-0.5 text-slate-800">{category.name}</h4>
                        <p className="text-xs text-slate-500 font-medium">{category.count} notes</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </>
        ) : (
          /* People */
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-800">Suggested Friends</h3>
            </div>
            <div className="space-y-3">
              {suggestedFriends.map((friend) => (
                <Card
                  key={friend.id}
                  className="bg-white border-0 rounded-xl shadow-soft active-scale transition-smooth"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 border-2 border-indigo-100">
                        <AvatarFallback className="gradient-primary text-white font-bold">
                          {friend.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-slate-800">{friend.name}</h4>
                        <p className="text-xs text-slate-500">{friend.course}</p>
                        <p className="text-xs text-slate-400">{friend.college}</p>
                        <p className="text-xs text-indigo-500 font-medium mt-0.5">
                          {friend.mutualFriends} mutual friends
                        </p>
                      </div>
                      <Button size="sm" className="gradient-primary text-white rounded-lg font-semibold px-4">
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
