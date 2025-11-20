"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Trophy, ArrowLeft, Medal } from "lucide-react"
import { cn } from "@/lib/utils"
import { HangingLantern } from "@/components/hanging-lantern"

interface LeaderboardViewProps {
  onBack: () => void
}

type Tab = "global" | "chapter"

export function LeaderboardView({ onBack }: LeaderboardViewProps) {
  const [activeTab, setActiveTab] = useState<Tab>("global")
  const [activeChapter, setActiveChapter] = useState(1)
  const [stars, setStars] = useState<{ top: string; left: string; size: number; opacity: number }[]>([])

  useEffect(() => {
    const newStars = Array.from({ length: 50 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.7 + 0.3,
    }))
    setStars(newStars)
  }, [])

  const globalScores = [
    { rank: 1, name: "Scheherazade", score: 2800, badge: "Legend" },
    { rank: 2, name: "Sinbad", score: 2650, badge: "Voyager" },
    { rank: 3, name: "Aladdin", score: 2400, badge: "Prince" },
    { rank: 4, name: "Ali Baba", score: 2100, badge: "Thief" },
    { rank: 5, name: "Jafar", score: 1950, badge: "Sorcerer" },
  ]

  const chapterScores = [
    { rank: 1, name: "Scheherazade", score: 700, badge: "Master" },
    { rank: 2, name: "Dunyzad", score: 680, badge: "Listener" },
    { rank: 3, name: "Shahryar", score: 650, badge: "King" },
  ]

  return (
    <div className="flex flex-col items-center min-h-screen p-4 md:p-8 animate-fade-in relative z-10">
      <div className="fixed inset-0 pointer-events-none z-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse-slow"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="fixed top-0 left-10 md:left-32 z-0 animate-swing origin-top hidden md:block">
        <div className="h-24 md:h-40 w-0.5 bg-amber-500/50 mx-auto"></div>
        <HangingLantern className="w-16 h-24 md:w-20 md:h-32 text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
      </div>
      <div
        className="fixed top-0 right-10 md:right-32 z-0 animate-swing origin-top hidden md:block"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="h-16 md:h-28 w-0.5 bg-amber-500/50 mx-auto"></div>
        <HangingLantern className="w-14 h-20 md:w-16 md:h-24 text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
      </div>

      <div className="w-full max-w-4xl relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="outline"
            onClick={onBack}
            className="border-amber-500/50 text-amber-100 hover:bg-amber-500/20 hover:text-white hover:border-amber-400 gap-2 transition-all duration-300 shadow-[0_0_10px_rgba(245,158,11,0.1)] bg-transparent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-amber-400 flex items-center gap-3">
            <Trophy className="w-8 h-8" />
            Royal Archives
          </h1>
          <div className="w-20" /> {/* Spacer */}
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden border-t border-white/10">
          {/* Tabs */}
          <div className="flex border-b border-white/5">
            <button
              onClick={() => setActiveTab("global")}
              className={cn(
                "flex-1 py-4 text-center font-serif font-bold transition-colors",
                activeTab === "global" ? "bg-amber-500/20 text-amber-400" : "text-slate-500 hover:text-slate-300",
              )}
            >
              Global Leaderboard
            </button>
            <button
              onClick={() => setActiveTab("chapter")}
              className={cn(
                "flex-1 py-4 text-center font-serif font-bold transition-colors",
                activeTab === "chapter" ? "bg-amber-500/20 text-amber-400" : "text-slate-500 hover:text-slate-300",
              )}
            >
              Chapter Rankings
            </button>
          </div>

          {/* Chapter Selector */}
          {activeTab === "chapter" && (
            <div className="flex justify-center gap-2 p-4 bg-slate-900/30 border-b border-white/5 overflow-x-auto">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setActiveChapter(num)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                    activeChapter === num
                      ? "bg-amber-500 text-slate-900"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700",
                  )}
                >
                  Chapter {num}
                </button>
              ))}
            </div>
          )}

          {/* List */}
          <div className="p-6 space-y-4">
            {(activeTab === "global" ? globalScores : chapterScores).map((entry) => (
              <div
                key={entry.rank}
                className={cn(
                  "flex items-center justify-between p-4 rounded-xl border transition-all hover:scale-[1.01]",
                  entry.rank === 1
                    ? "bg-amber-500/10 border-amber-500/30"
                    : "bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50",
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-8 h-8 flex items-center justify-center font-bold rounded-full",
                      entry.rank === 1
                        ? "bg-amber-500 text-slate-900"
                        : entry.rank === 2
                          ? "bg-slate-300 text-slate-900"
                          : entry.rank === 3
                            ? "bg-amber-700 text-amber-100"
                            : "bg-slate-700 text-slate-400",
                    )}
                  >
                    {entry.rank}
                  </div>
                  <div>
                    <div className="font-bold text-slate-200 text-lg">{entry.name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <Medal className="w-3 h-3" />
                      {entry.badge}
                    </div>
                  </div>
                </div>
                <div className="font-serif font-bold text-2xl text-amber-400">{entry.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
