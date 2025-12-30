"use client"

import type React from "react"
import Link from "next/link"
import { Home, MessageCircle, User, BookOpen, Upload, Plus } from "lucide-react"
import { usePathname } from "next/navigation"

export function BottomNav() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      {/* Professional floating container with proper button clearance */}
      <div className="relative mx-auto max-w-sm px-4 pb-6 pt-12">
        {/* Premium glassy navbar */}
        <div className="relative bg-white/70 backdrop-blur-2xl rounded-2xl border border-white/40 shadow-2xl overflow-hidden">
          {/* Enhanced frosted glass layers */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-white/10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5"></div>

          {/* Content with enhanced spacing for upload button */}
          <div className="relative flex items-center justify-around px-6 py-6">
            <NavItem href="/home" icon={Home} label="Home" active={pathname === "/home"} />
            <NavItem href="/feed" icon={BookOpen} label="Feed" active={pathname === "/feed"} />

            {/* Properly centered upload button */}
            <div className="relative -mt-8 pointer-events-auto flex items-center justify-center">
              <Link href="/upload" className="block group">
                <div className="relative">
                  {/* Enhanced professional glow */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/40 to-purple-500/40 blur-xl scale-110 group-hover:scale-130 transition-all duration-500"></div>

                  {/* Premium button design with perfect centering */}
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl border-4 border-white/95 transition-all duration-300 group-hover:shadow-3xl group-hover:scale-110 group-active:scale-95 mt-0.5">
                    {/* Advanced inner lighting effects */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/50 to-transparent opacity-80"></div>
                    <div className="absolute inset-1 rounded-full bg-gradient-to-t from-transparent via-white/20 to-white/40"></div>
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-transparent to-black/10"></div>

                    {/* Professional upload icon with enhanced animation */}
                    <Upload className="w-7 h-7 text-white relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-0.5 drop-shadow-sm" />

                    {/* Subtle pulse ring for premium feel */}
                    <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-gentle-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Subtle floating indicator */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-white/70 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm"></div>
                </div>
              </Link>
            </div>

            <NavItem href="/chat" icon={MessageCircle} label="Chat" active={pathname === "/chat"} />
            <NavItem href="/profile" icon={User} label="Profile" active={pathname === "/profile"} />
          </div>
        </div>

        {/* Subtle shadow for depth */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-2 bg-black/5 rounded-full blur-sm"></div>
      </div>

      {/* Safe area padding */}
      <div className="h-safe-area-inset-bottom"></div>
    </div>
  )
}

function NavItem({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`relative flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all duration-300 min-w-[60px] group pointer-events-auto ${
        active
          ? "transform scale-105"
          : "hover:scale-105 active:scale-95"
      }`}
    >
      {/* Professional active background */}
      {active && (
        <div className="absolute inset-0 bg-blue-500/20 rounded-xl backdrop-blur-sm border border-blue-400/30 shadow-lg"></div>
      )}

      {/* Subtle hover effect */}
      {!active && (
        <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      )}

      <div className="relative z-10">
        {/* Professional active indicator */}
        {active && (
          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full shadow-sm"></div>
        )}

        {/* Icon with professional colors */}
        <Icon className={`w-5 h-5 transition-all duration-300 ${
          active
            ? "text-blue-600 drop-shadow-sm"
            : "text-slate-600 group-hover:text-slate-800 group-hover:scale-110"
        }`} />
      </div>

      {/* Label with professional typography */}
      <span className={`relative z-10 text-[10px] font-medium leading-tight transition-all duration-300 ${
        active
          ? "text-blue-600 font-semibold"
          : "text-slate-600 group-hover:text-slate-800"
      }`}>
        {label}
      </span>

      {/* Subtle active glow */}
      {active && (
        <div className="absolute inset-0 rounded-xl bg-blue-500/10 blur-sm -z-10"></div>
      )}
    </Link>
  )
}
