"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Scroll, User, Lock, Mail, ArrowRight, Loader2, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface LoginViewProps {
  onLogin: (username: string) => void
  onBack: () => void
}

export function LoginView({ onLogin, onBack }: LoginViewProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [error, setError] = useState("")

  // The parent component checks for session on mount. If we are here, we likely need to login/signup.

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    setTimeout(() => {
      try {
        const usersStr = localStorage.getItem("vizier_users")
        const users = usersStr ? JSON.parse(usersStr) : []

        if (isLogin) {
          // Login Logic
          if (!formData.email || !formData.password) {
            throw new Error("Please enter both email and password.")
          }

          const user = users.find((u: any) => u.email === formData.email && u.password === formData.password)

          if (user) {
            localStorage.setItem("vizier_user", JSON.stringify(user))
            onLogin(user.name)
          } else {
            throw new Error("Invalid email or password.")
          }
        } else {
          // Signup Logic
          if (!formData.name || !formData.email || !formData.password) {
            throw new Error("All fields are required for registration.")
          }

          if (users.find((u: any) => u.email === formData.email)) {
            throw new Error("Email already registered.")
          }

          const newUser = {
            name: formData.name,
            email: formData.email,
            password: formData.password, // In a real app, never store plain passwords!
            joinedAt: new Date().toISOString(),
          }

          users.push(newUser)
          localStorage.setItem("vizier_users", JSON.stringify(users))
          localStorage.setItem("vizier_user", JSON.stringify(newUser))
          onLogin(newUser.name)
        }
      } catch (err: any) {
        setError(err.message)
        setIsLoading(false)
      }
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/arabian-nights-desert-palace-night-background-magi.jpg"
          alt="Background"
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent" />
      </div>

      <div className="flex w-full max-w-4xl glass-panel rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl relative z-10 flex-col md:flex-row min-h-[auto] md:min-h-[600px]">
        <div className="hidden md:flex flex-col justify-between w-1/2 bg-slate-900/60 p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/islamic-geometric-pattern-dark.jpg')] opacity-10" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 font-serif tracking-widest text-sm">THE THOUSAND & ONE TRIVIA</span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-white leading-tight">
              Unlock the <span className="text-amber-500">Mysteries</span> of the East
            </h1>
          </div>

          <div className="relative z-10 flex justify-center my-8">
            <Image
              src="/golden-magic-lamp-3d-style-glowing.jpg"
              alt="Magic Lamp"
              width={250}
              height={250}
              className="drop-shadow-[0_0_30px_rgba(245,158,11,0.4)] animate-float"
            />
          </div>

          <div className="relative z-10">
            <p className="text-slate-300 italic text-sm border-l-2 border-amber-500 pl-4">
              "Open the gates of mystery. Test your wisdom against the ancient djinns."
            </p>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center bg-slate-950/80 backdrop-blur-xl relative">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50" />

          <div className="mb-6 md:mb-8 text-center md:text-left">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.1)] mb-4 mx-auto md:mx-0 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Scroll className="w-6 h-6 md:w-8 md:h-8 text-amber-400" />
            </div>

            <h2 className="font-serif text-2xl md:text-3xl font-bold text-amber-100 mb-2">
              {isLogin ? "Welcome Back" : "Begin Journey"}
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              {isLogin ? "Enter your credentials to resume your quest." : "Create your profile to record your wisdom."}
            </p>
          </div>

          <div className="flex gap-2 mb-8 p-1 bg-slate-900 rounded-lg border border-slate-800">
            <button
              onClick={() => setIsLogin(true)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                isLogin
                  ? "bg-amber-600 text-white shadow-lg"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800",
              )}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                !isLogin
                  ? "bg-amber-600 text-white shadow-lg"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800",
              )}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs text-slate-400 uppercase tracking-wider ml-1 font-bold">Vizier Name</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                  <Input
                    type="text"
                    placeholder="Ali Baba"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-10 bg-slate-900/50 border-slate-700 text-slate-100 focus:border-amber-500/50 h-12 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs text-slate-400 uppercase tracking-wider ml-1 font-bold">Email Scroll</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                <Input
                  type="email"
                  placeholder="vizier@arabiannights.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 bg-slate-900/50 border-slate-700 text-slate-100 focus:border-amber-500/50 h-12 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400 uppercase tracking-wider ml-1 font-bold">Secret Word</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 bg-slate-900/50 border-slate-700 text-slate-100 focus:border-amber-500/50 h-12 transition-all"
                />
              </div>
            </div>

            {error && (
              <p className="text-rose-400 text-sm text-center animate-shake bg-rose-950/30 p-2 rounded border border-rose-500/20">
                {error}
              </p>
            )}

            <div className="pt-4 space-y-3">
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-serif tracking-wider h-12 text-lg group shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all duration-300"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {isLogin ? "Enter the Gates" : "Begin Adventure"}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={onBack}
                className="w-full text-slate-500 hover:text-slate-300 hover:bg-slate-900"
                disabled={isLoading}
              >
                Return to Entrance
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
