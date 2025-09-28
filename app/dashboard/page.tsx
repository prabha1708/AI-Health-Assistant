"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Plus, History, LogOut, Activity, Calendar, FileText } from "lucide-react"
import Link from "next/link"

interface DashboardUser {
  id: string
  name: string
  email: string
}

interface AnalysisHistoryItem {
  id: string
  date: string
  symptoms: string
  imageCount: number
  summary: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<DashboardUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistoryItem[]>([])
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))

      const historyData = localStorage.getItem("analysisHistory")
      if (historyData) {
        setAnalysisHistory(JSON.parse(historyData))
      }
    } else {
      router.push("/auth/login")
    }
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/auth/login")
  }

  const handleViewHistory = () => {
    if (analysisHistory.length === 0) {
      alert("No analysis history found. Complete your first analysis to see it here!")
      return
    }

    // For now, show a simple alert with the history
    const historyText = analysisHistory
      .map(
        (item, index) =>
          `${index + 1}. ${item.date}: ${item.symptoms.substring(0, 50)}${item.symptoms.length > 50 ? "..." : ""}`,
      )
      .join("\n")

    alert(`Analysis History:\n\n${historyText}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-2 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                AI Health Assistant
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user.name}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-transparent"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">Manage your health analysis and get AI-powered insights</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* New Analysis Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/new-analysis">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Plus className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">New Analysis</CardTitle>
                    <CardDescription>Start a new health assessment</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Upload medical images and describe your symptoms to get AI-powered health insights.
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <button onClick={handleViewHistory} className="w-full text-left">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <History className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Analysis History</CardTitle>
                    <CardDescription>
                      {analysisHistory.length === 0
                        ? "No analyses yet"
                        : `${analysisHistory.length} analysis${analysisHistory.length === 1 ? "" : "es"} completed`}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {analysisHistory.length === 0 ? (
                  <p className="text-sm text-gray-600">Complete your first health analysis to see your history here.</p>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Recent analyses:</p>
                    {analysisHistory.slice(0, 2).map((item, index) => (
                      <div key={item.id} className="flex items-center space-x-2 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                        <span>•</span>
                        <span className="truncate">{item.symptoms.substring(0, 30)}...</span>
                      </div>
                    ))}
                    {analysisHistory.length > 2 && (
                      <p className="text-xs text-gray-400">+{analysisHistory.length - 2} more</p>
                    )}
                  </div>
                )}
              </CardContent>
            </button>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Activity className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{analysisHistory.length}</p>
                    <p className="text-sm text-gray-600">Total Analyses</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Stethoscope className="h-8 w-8 text-emerald-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">0</p>
                    <p className="text-sm text-gray-600">Doctor Consultations</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{analysisHistory.length > 0 ? "Recent" : "New"}</p>
                    <p className="text-sm text-gray-600">
                      {analysisHistory.length > 0 ? "Last Analysis" : "Member Since Today"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
