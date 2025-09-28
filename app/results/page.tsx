"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Plus } from "lucide-react"
import { HealthAnalysis } from "@/components/health-analysis"

export default function Results() {
  const [analysis, setAnalysis] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    console.log("[v0] Results page loading...")

    const userData = localStorage.getItem("user")
    console.log("[v0] User data:", userData)

    if (!userData) {
      console.log("[v0] No user data, redirecting to login")
      router.push("/auth/login")
      return
    }

    // Get analysis result from sessionStorage
    const storedAnalysis = sessionStorage.getItem("healthAnalysis")
    console.log("[v0] Stored analysis:", storedAnalysis)

    if (storedAnalysis) {
      try {
        const parsedAnalysis = JSON.parse(storedAnalysis)
        console.log("[v0] Parsed analysis:", parsedAnalysis)
        setAnalysis(parsedAnalysis)
      } catch (error) {
        console.error("[v0] Error parsing analysis:", error)
        router.push("/dashboard")
      }
    } else {
      console.log("[v0] No analysis found, redirecting to dashboard")
      router.push("/dashboard")
    }
    setLoading(false)
  }, [router])

  const handleNewAnalysis = () => {
    // Clear stored analysis and navigate to new analysis page
    sessionStorage.removeItem("healthAnalysis")
    router.push("/new-analysis")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40 dark:from-gray-950 dark:via-blue-950/20 dark:to-emerald-950/20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40 dark:from-gray-950 dark:via-blue-950/20 dark:to-emerald-950/20 flex items-center justify-center">
        <Card className="p-8 text-center">
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">No analysis results found.</p>
            <Button onClick={() => router.push("/dashboard")} variant="outline">
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40 dark:from-gray-950 dark:via-blue-950/20 dark:to-emerald-950/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 py-12 max-w-5xl">
        {/* Header with navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => router.push("/dashboard")}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Button>
            <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Analysis Results</h2>
          </div>

          <Button
            onClick={handleNewAnalysis}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700"
          >
            <Plus className="h-4 w-4" />
            New Analysis
          </Button>
        </div>

        {/* Results Section */}
        <div className="space-y-8">
          <HealthAnalysis analysis={analysis} />
        </div>
      </div>
    </div>
  )
}
