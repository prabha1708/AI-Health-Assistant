"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Camera, FileText, Stethoscope, Sparkles, Brain, ArrowLeft } from "lucide-react"
import { ImageUpload } from "@/components/image-upload"
import { useRouter } from "next/navigation"

export default function NewAnalysis() {
  const [symptoms, setSymptoms] = useState("")
  const [images, setImages] = useState<File[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
    }
  }, [router])

  const handleAnalyze = async () => {
    if (!symptoms.trim() && images.length === 0) {
      return
    }

    setIsAnalyzing(true)

    console.log("[v0] Starting analysis...")
    console.log("[v0] Symptoms:", symptoms)
    console.log("[v0] Images count:", images.length)

    // Simulate API call to health analysis service
    const formData = new FormData()
    formData.append("symptoms", symptoms)
    images.forEach((image, index) => {
      formData.append(`image_${index}`, image)
      console.log("[v0] Added image:", image.name, "size:", image.size)
    })

    try {
      console.log("[v0] Making API call to /api/analyze-health")

      const userData = localStorage.getItem("user")
      const user = userData ? JSON.parse(userData) : null

      const response = await fetch("/api/analyze-health", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user?.email || "authenticated-user"}`,
        },
        body: formData,
      })

      console.log("[v0] API response status:", response.status)
      console.log("[v0] API response ok:", response.ok)

      if (!response.ok) {
        const errorText = await response.text()
        console.error("[v0] API error response:", errorText)
        throw new Error(`API call failed: ${response.status}`)
      }

      const result = await response.json()
      console.log("[v0] API result:", result)

      if (!result || typeof result !== "object") {
        console.error("[v0] Invalid result structure:", result)
        throw new Error("Invalid response from API")
      }

      const analysisHistoryItem = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        symptoms: symptoms.trim(),
        imageCount: images.length,
        summary: result.summary || "Health analysis completed",
      }

      // Get existing history and add new item
      const existingHistory = localStorage.getItem("analysisHistory")
      const history = existingHistory ? JSON.parse(existingHistory) : []
      history.unshift(analysisHistoryItem) // Add to beginning of array

      // Keep only last 10 analyses
      if (history.length > 10) {
        history.splice(10)
      }

      localStorage.setItem("analysisHistory", JSON.stringify(history))
      console.log("[v0] Saved analysis to history:", analysisHistoryItem)

      // Store analysis result in sessionStorage and navigate to results page
      console.log("[v0] Storing result in sessionStorage")
      sessionStorage.setItem("healthAnalysis", JSON.stringify(result))

      console.log("[v0] Navigating to results page")
      router.push("/results")
    } catch (error) {
      console.error("[v0] Analysis failed:", error)
      alert("Analysis failed. Please try again or check your connection.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleClear = () => {
    setSymptoms("")
    setImages([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40 dark:from-gray-950 dark:via-blue-950/20 dark:to-emerald-950/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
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
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">New Health Analysis</h2>
        </div>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-lg opacity-30 animate-pulse" />
              <div className="relative p-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full shadow-xl">
                <Stethoscope className="h-10 w-10 text-white" />
              </div>
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent leading-tight">
                Start Fresh Analysis
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <Brain className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">AI-Powered Health Insights</span>
                <Sparkles className="h-4 w-4 text-emerald-500 animate-pulse" />
              </div>
            </div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Describe your symptoms and upload any relevant medical images for comprehensive AI analysis.
          </p>
        </div>

        <div className="space-y-8">
          {/* Symptoms Input */}
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                Describe Your Symptoms
              </CardTitle>
              <CardDescription className="text-base">
                Please provide detailed information about what you're experiencing. Be specific about duration,
                intensity, and location.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <Textarea
                placeholder="Describe your symptoms in detail... (e.g., persistent headache for 3 days with throbbing pain on the left side, accompanied by nausea and sensitivity to light, worsens in the morning...)"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="min-h-40 text-base border-2 border-gray-200 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-200 resize-none"
              />
              <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                {symptoms.length}/1000 characters • Be as detailed as possible for better analysis
              </div>
            </CardContent>
          </Card>

          {/* Image Upload */}
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <Camera className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                Upload Medical Images
              </CardTitle>
              <CardDescription className="text-base">
                Upload high-quality photos of affected areas, test results, X-rays, or other relevant medical images
                (Max 5 images, 10MB each)
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <ImageUpload images={images} setImages={setImages} />
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              onClick={handleAnalyze}
              disabled={(!symptoms.trim() && images.length === 0) || isAnalyzing}
              className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:opacity-50"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3" />
                  <span className="animate-pulse">Analyzing Health Data...</span>
                </>
              ) : (
                <>
                  <Stethoscope className="mr-3 h-6 w-6" />
                  Start AI Analysis
                </>
              )}
            </Button>

            {(symptoms.trim() || images.length > 0) && (
              <Button
                onClick={handleClear}
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg border-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 bg-transparent"
              >
                Clear All
              </Button>
            )}
          </div>

          {isAnalyzing && (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-950/50 dark:to-emerald-950/50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex space-x-2">
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <div
                      className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                  <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                    AI is analyzing your health data...
                  </span>
                </div>
                <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                  Processing symptoms • Analyzing images • Generating recommendations
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="mt-12 border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-lg flex-shrink-0">
                <Stethoscope className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">Medical Disclaimer</h3>
                <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                  This AI assistant provides general health information for educational purposes only and should not
                  replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare
                  providers for proper medical evaluation. In case of medical emergencies, contact emergency services
                  immediately.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
