"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Brain, Sparkles, Users, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      router.push("/dashboard")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-lg opacity-30 animate-pulse" />
              <div className="relative p-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full shadow-xl">
                <Stethoscope className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="text-left">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent leading-tight">
                AI Health Assistant
              </h1>
              <div className="flex items-center gap-2 mt-3">
                <Brain className="h-5 w-5 text-blue-500" />
                <span className="text-lg font-medium text-blue-600">Powered by Advanced AI</span>
                <Sparkles className="h-5 w-5 text-emerald-500 animate-pulse" />
              </div>
            </div>
          </div>

          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light mb-8">
            Get instant AI-powered health insights, personalized recommendations, and specialist referrals. Upload
            medical images and describe symptoms for comprehensive analysis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/auth/register">
              <Button
                size="lg"
                className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                variant="outline"
                size="lg"
                className="px-12 py-4 text-lg border-2 hover:bg-gray-50 transition-all duration-200 bg-transparent"
              >
                Sign In
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span>AI-Powered Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              <span>Instant Results</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 bg-blue-100 rounded-full w-fit group-hover:scale-110 transition-transform duration-200">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">AI-Powered Analysis</CardTitle>
              <CardDescription className="text-base">
                Advanced machine learning algorithms analyze your symptoms and medical images for accurate insights.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 bg-emerald-100 rounded-full w-fit group-hover:scale-110 transition-transform duration-200">
                <Zap className="h-8 w-8 text-emerald-600" />
              </div>
              <CardTitle className="text-xl">Instant Results</CardTitle>
              <CardDescription className="text-base">
                Get comprehensive health analysis, dietary recommendations, and specialist referrals in seconds.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 bg-purple-100 rounded-full w-fit group-hover:scale-110 transition-transform duration-200">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Secure & Private</CardTitle>
              <CardDescription className="text-base">
                Your health data is encrypted and protected with enterprise-grade security and HIPAA compliance.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Healthcare Professionals</h2>
          <p className="text-lg text-gray-600 mb-12">Join thousands of users getting AI-powered health insights</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-emerald-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Dr. Sarah Johnson</h3>
                    <p className="text-sm text-gray-600">Family Medicine Physician</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "This AI assistant helps my patients better understand their symptoms before appointments. It's a
                  valuable tool for preliminary health assessment."
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-blue-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Stethoscope className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Michael Chen</h3>
                    <p className="text-sm text-gray-600">Health Tech Researcher</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "The accuracy of symptom analysis and specialist recommendations is impressive. It's like having a
                  medical expert available 24/7."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-amber-100 rounded-lg flex-shrink-0">
                <Stethoscope className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-amber-800 mb-2">Medical Disclaimer</h3>
                <p className="text-sm text-amber-700 leading-relaxed">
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
