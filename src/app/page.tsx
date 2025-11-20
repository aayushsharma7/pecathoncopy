"use client"

import { useState, useEffect } from "react"
import { LandingView } from "@/components/landing-view"
import { LevelSelectionView } from "@/components/level-selection-view"
import { QuizView } from "@/components/quiz-view"
import { ResultView } from "@/components/result-view"
import { LoginView } from "@/components/login-view"
import { LeaderboardView } from "@/components/leaderboard-view"
import { questionPool, type Question } from "@/lib/data"

type GameState = "landing" | "login" | "levels" | "quiz" | "result" | "leaderboard"

export default function Page() {
  const [gameState, setGameState] = useState<GameState>("landing")
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([])
  const [score, setScore] = useState(0)
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Question[]>([])
  const [userAnswers, setUserAnswers] = useState<{ questionId: number; selectedOption: number | null }[]>([])
  const [username, setUsername] = useState("")

  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1])
  const [currentLevel, setCurrentLevel] = useState<number>(1)

  useEffect(() => {
    const savedUser = localStorage.getItem("vizier_user")
    if (savedUser) {
      const user = JSON.parse(savedUser)
      setUsername(user.name)
    }
  }, [])

  const goToLogin = () => {
    if (username) {
      setGameState("levels")
    } else {
      setGameState("login")
    }
  }

  const handleLogin = (name: string) => {
    setUsername(name)
    setGameState("levels")
  }

  const handleLogout = () => {
    localStorage.removeItem("vizier_user")
    setUsername("")
    setGameState("landing")
  }

  const goToLevels = () => {
    setGameState("levels")
  }

  const goToLeaderboard = () => {
    setGameState("leaderboard")
  }

  const startLevel = (levelId: number) => {
    setCurrentLevel(levelId)
    const startIndex = (levelId - 1) * 7
    const levelQuestions = questionPool.slice(startIndex, startIndex + 7)

    setCurrentQuestions(levelQuestions)
    setScore(0)
    setBookmarkedQuestions([])
    setUserAnswers([])
    setGameState("quiz")
  }

  const handleQuizComplete = (
    finalScore: number,
    bookmarks: Question[],
    answers: { questionId: number; selectedOption: number | null }[],
  ) => {
    setScore(finalScore)
    setBookmarkedQuestions(bookmarks)
    setUserAnswers(answers)

    if (currentLevel < 4 && !unlockedLevels.includes(currentLevel + 1)) {
      setUnlockedLevels([...unlockedLevels, currentLevel + 1])
    }

    setGameState("result")
  }

  const goHome = () => {
    setGameState("landing")
  }

  const handleNextChapter = () => {
    if (currentLevel < 4) {
      startLevel(currentLevel + 1)
    }
  }

  return (
    <main className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black overflow-hidden relative">
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 rounded-full blur-[100px]"></div>
      </div>

      {gameState === "landing" && <LandingView onStart={goToLogin} onLeaderboard={goToLeaderboard} />}

      {/* Passed handleLogout to views that might need it, though currently not used in LoginView directly, 
          it's good practice. For now, we keep LoginView props as is. */}
      {gameState === "login" && <LoginView onLogin={handleLogin} onBack={goHome} />}

      {gameState === "leaderboard" && <LeaderboardView onBack={goHome} />}

      {gameState === "levels" && (
        <LevelSelectionView
          unlockedLevels={unlockedLevels}
          onSelectLevel={startLevel}
          onBack={goHome}
          onLogout={handleLogout}
        />
      )}

      {gameState === "quiz" && (
        <QuizView questions={currentQuestions} onComplete={handleQuizComplete} onExit={goToLevels} />
      )}

      {gameState === "result" && (
        <ResultView
          score={score}
          totalQuestions={currentQuestions.length}
          bookmarkedQuestions={bookmarkedQuestions}
          userAnswers={userAnswers}
          questions={currentQuestions}
          onRestart={() => startLevel(currentLevel)}
          onHome={goToLevels}
          onLeaderboard={goToLeaderboard}
          onNextChapter={currentLevel < 4 ? handleNextChapter : undefined}
          chapterId={currentLevel}
        />
      )}
    </main>
  )
}
