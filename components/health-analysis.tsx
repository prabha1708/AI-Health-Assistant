"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Stethoscope,
  Utensils,
  UserCheck,
  Clock,
  TrendingUp,
  Shield,
  Brain,
  Activity,
  Heart,
  Zap,
  Target,
  CheckCircle2,
} from "lucide-react"

interface HealthAnalysisProps {
  analysis: {
    possibleConditions: Array<{
      name: string
      probability: number
      severity: "low" | "medium" | "high"
      description: string
    }>
    recommendations: {
      dietary: string[]
      lifestyle: string[]
      immediate: string[]
    }
    doctorType: {
      primary: string
      secondary?: string
      urgency: "routine" | "soon" | "urgent"
    }
    confidence: number
  }
}

export function HealthAnalysis({ analysis }: HealthAnalysisProps) {
  const safeAnalysis = {
    possibleConditions: analysis?.possibleConditions || [],
    recommendations: {
      dietary: analysis?.recommendations?.dietary || [],
      lifestyle: analysis?.recommendations?.lifestyle || [],
      immediate: analysis?.recommendations?.immediate || [],
    },
    doctorType: analysis?.doctorType || {
      primary: "General Practitioner",
      urgency: "routine" as const,
    },
    confidence: analysis?.confidence || 0,
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "urgent":
        return "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
      case "soon":
        return "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20"
      case "routine":
        return "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20"
      default:
        return "border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/20"
    }
  }

  return (
    <div className="space-y-8">
      <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 via-purple-50 to-emerald-50 dark:from-blue-950/30 dark:via-purple-950/30 dark:to-emerald-950/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-emerald-500/5" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-3 text-2xl">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg">
              <Brain className="h-7 w-7 text-white" />
            </div>
            AI Health Analysis Complete
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            Comprehensive analysis based on your symptoms and medical images
          </CardDescription>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">AI Confidence Level</span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{safeAnalysis.confidence}%</span>
            </div>
            <Progress value={safeAnalysis.confidence} className="h-3" />
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Shield className="h-4 w-4" />
              <span>Analysis completed using advanced medical AI algorithms</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="border-0 shadow-xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Stethoscope className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            Possible Medical Conditions
          </CardTitle>
          <CardDescription className="text-base">
            Ranked by probability based on symptom analysis and image recognition
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {safeAnalysis.possibleConditions.length > 0 ? (
            safeAnalysis.possibleConditions.map((condition, index) => (
              <div
                key={index}
                className="relative border-2 border-gray-100 dark:border-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <Badge className={`${getSeverityColor(condition.severity)} font-semibold px-3 py-1`}>
                    {condition.severity.toUpperCase()}
                  </Badge>
                  <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full">
                    <Target className="h-3 w-3 text-blue-600" />
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{condition.probability}%</span>
                  </div>
                </div>

                <div className="pr-32">
                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {condition.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">{condition.description}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Activity className="h-4 w-4" />
                    <span>Probability Score: {condition.probability}% match with reported symptoms</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>
                No specific conditions identified. Please consult with a healthcare professional for further evaluation.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Dietary Recommendations */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Utensils className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              Dietary Recommendations
            </CardTitle>
            <CardDescription>Nutritional guidance to support your recovery</CardDescription>
          </CardHeader>
          <CardContent>
            {safeAnalysis.recommendations.dietary.length > 0 ? (
              <ul className="space-y-4">
                {safeAnalysis.recommendations.dietary.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-white/60 dark:bg-gray-800/60 rounded-lg">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No specific dietary recommendations at this time. Maintain a balanced, healthy diet.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Lifestyle Recommendations */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              Lifestyle Modifications
            </CardTitle>
            <CardDescription>Behavioral changes to improve your health</CardDescription>
          </CardHeader>
          <CardContent>
            {safeAnalysis.recommendations.lifestyle.length > 0 ? (
              <ul className="space-y-4">
                {safeAnalysis.recommendations.lifestyle.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-white/60 dark:bg-gray-800/60 rounded-lg">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Zap className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No specific lifestyle changes recommended at this time. Continue healthy habits.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {safeAnalysis.recommendations.immediate.length > 0 && (
        <Alert className="border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-lg flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <AlertDescription className="flex-1">
              <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-3 text-lg">Immediate Actions Required</h3>
              <ul className="space-y-2">
                {safeAnalysis.recommendations.immediate.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-amber-700 dark:text-amber-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </AlertDescription>
          </div>
        </Alert>
      )}

      <Card className={`border-0 shadow-xl ${getUrgencyColor(safeAnalysis.doctorType.urgency)} overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
              <UserCheck className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            Medical Consultation Recommended
          </CardTitle>
          <CardDescription className="text-base">
            Professional medical evaluation and treatment guidance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 relative">
          <div className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg">
            <Clock className="h-5 w-5 text-gray-500" />
            <div className="flex-1">
              <span className="font-medium text-gray-700 dark:text-gray-300">Consultation Urgency:</span>
              <Badge
                variant={safeAnalysis.doctorType.urgency === "urgent" ? "destructive" : "secondary"}
                className="ml-3 px-3 py-1 font-bold text-sm"
              >
                {safeAnalysis.doctorType.urgency.toUpperCase()}
              </Badge>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-indigo-500" />
                <span className="font-semibold text-gray-700 dark:text-gray-300">Primary Specialist:</span>
              </div>
              <p className="text-xl text-indigo-600 dark:text-indigo-400 font-bold pl-7">
                {safeAnalysis.doctorType.primary}
              </p>
            </div>

            {safeAnalysis.doctorType.secondary && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Secondary Consultation:</span>
                </div>
                <p className="text-lg text-purple-600 dark:text-purple-400 font-semibold pl-7">
                  {safeAnalysis.doctorType.secondary}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-950/50 rounded-lg">
            <p className="text-sm text-indigo-700 dark:text-indigo-300 leading-relaxed">
              <strong>Next Steps:</strong> Schedule an appointment with the recommended specialist. Bring this analysis
              report and any relevant medical history to your consultation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
