"use client"

import React from "react"

function SplashScreenWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center z-[9999]"
        style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%)" }}
      >
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div
            className="w-28 h-28 rounded-3xl flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(10px)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          >
            <svg className="w-14 h-14 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                fill="currentColor"
                fillOpacity="0.3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white">NoteHub</h1>
          {/* Simple spinner */}
          <div
            className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full"
            style={{ animation: "spin 0.8s linear infinite" }}
          />
        </div>
      </div>
    )
  }

  return <>{children}</>
}

export default SplashScreenWrapper
