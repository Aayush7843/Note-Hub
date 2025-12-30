"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { BottomNav } from "@/components/bottom-nav"
import { Search, SlidersHorizontal, Star, Flame, Sparkles, Bell } from "lucide-react"

const mockNotes = [
  {
    id: 1,
    title: "Data Structures & Algorithms",
    subject: "Computer Science",
    semester: "Semester 3",
    seller: "Priya Sharma",
    rating: 4.8,
    reviews: 127,
    price: 35,
    type: "Handwritten",
    thumbnail: "/handwritten-notes-data-structures.jpg",
  },
  {
    id: 2,
    title: "Organic Chemistry Notes",
    subject: "Chemistry",
    semester: "Semester 2",
    seller: "Rahul Kumar",
    rating: 4.9,
    reviews: 89,
    price: 25,
    type: "Typed",
    thumbnail: "/chemistry-notes-organic.jpg",
  },
  {
    id: 3,
    title: "Financial Accounting",
    subject: "Commerce",
    semester: "Semester 1",
    seller: "Aisha Patel",
    rating: 4.7,
    reviews: 156,
    price: 20,
    type: "Handwritten",
    thumbnail: "/accounting-notes-financial.jpg",
  },
  {
    id: 4,
    title: "Machine Learning Fundamentals",
    subject: "Computer Science",
    semester: "Semester 5",
    seller: "Arjun Singh",
    rating: 5.0,
    reviews: 203,
    price: 50,
    type: "Typed",
    thumbnail: "/machine-learning-notes.jpg",
  },
]

const filterChips = ["All Notes", "Handwritten", "Typed", "Top Rated", "Under ₹30"]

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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("All Notes")
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = searchSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5) // Limit to 5 suggestions
      setFilteredSuggestions(filtered)
    } else {
      setFilteredSuggestions([])
    }
  }, [searchQuery])

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    setFilteredSuggestions([])
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 overflow-x-hidden">
      {/* Header */}
      <div className="gradient-primary px-6 pt-14 pb-10 rounded-b-[28px] shadow-card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-indigo-200 text-sm font-medium mb-0.5">Welcome back</p>
            <h1 className="text-2xl font-bold text-white">Hello, Student!</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white/15 rounded-xl px-3 py-2 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-orange-300" />
              <span className="text-white font-bold text-sm">12</span>
            </div>
            <Link href="/notifications">
              <Button size="icon" variant="ghost" className="w-10 h-10 text-white hover:bg-white/15 rounded-xl">
                <Bell className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search notes, subjects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-13 pl-12 pr-14 rounded-xl bg-white border-0 text-slate-900 placeholder:text-slate-400 shadow-soft font-medium"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:bg-slate-100 rounded-lg w-9 h-9"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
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
      </div>

      <div className="px-5 -mt-4 space-y-5">
        {/* Daily Banner */}
        <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 border-0 rounded-2xl overflow-hidden shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-0.5 text-white">Free Resource Today!</h3>
                <p className="text-sm text-white/90">Python Cheat Sheet</p>
              </div>
              <Button
                size="sm"
                className="bg-white text-emerald-600 rounded-lg hover:bg-white/95 font-semibold px-4 shadow-soft"
              >
                Get
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5">
          {filterChips.map((filter) => (
            <Badge
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap cursor-pointer transition-smooth active-scale font-medium text-sm ${
                activeFilter === filter
                  ? "gradient-primary text-white border-0"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
              }`}
            >
              {filter}
            </Badge>
          ))}
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Popular Notes</h2>
          <Button variant="ghost" className="text-indigo-600 font-semibold text-sm h-auto p-0 hover:bg-transparent">
            See All
          </Button>
        </div>

        {/* Notes Grid */}
        <div className="space-y-3">
          {mockNotes.map((note) => (
            <Link key={note.id} href={`/notes/${note.id}`}>
              <Card className="bg-white border-0 rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-smooth active-scale mb-3">
                <CardContent className="p-0">
                  <div className="flex gap-3">
                    <div className="w-24 h-24 flex-shrink-0 bg-slate-100 relative overflow-hidden rounded-l-2xl">
                      <img
                        src={note.thumbnail || "/placeholder.svg"}
                        alt={note.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 left-2 bg-white/95 text-slate-700 text-[10px] px-2 py-0.5 font-semibold">
                        {note.type}
                      </Badge>
                    </div>

                    <div className="flex-1 py-3 pr-3 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-sm mb-1 line-clamp-1 text-slate-800">{note.title}</h3>
                        <p className="text-xs text-slate-500 mb-1 font-medium">
                          {note.subject} • {note.semester}
                        </p>
                        <p className="text-xs text-slate-400">by {note.seller}</p>
                      </div>

                      <div className="flex items-center justify-between mt-1.5">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-bold text-slate-800">{note.rating}</span>
                          <span className="text-xs text-slate-400">({note.reviews})</span>
                        </div>
                        <Badge className="gradient-primary text-white px-3 py-1 rounded-lg font-bold text-sm border-0">
                          ₹{note.price}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
