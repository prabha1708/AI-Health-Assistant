import { type NextRequest, NextResponse } from "next/server"

const medicalKnowledgeBase = {
  symptoms: {
    headache: {
      conditions: [
        {
          name: "Tension-Type Headache",
          probability: 70,
          severity: "low" as const,
          description:
            "Most common type of headache, often described as a tight band around the head. Usually caused by stress, poor posture, eye strain, or muscle tension.",
          triggers: ["stress", "poor posture", "dehydration", "lack of sleep"],
        },
        {
          name: "Migraine",
          probability: 45,
          severity: "high" as const,
          description:
            "Severe, throbbing headache often on one side of the head, accompanied by nausea, vomiting, and sensitivity to light and sound. May last 4-72 hours.",
          triggers: ["hormonal changes", "certain foods", "stress", "bright lights"],
        },
        {
          name: "Cluster Headache",
          probability: 15,
          severity: "high" as const,
          description:
            "Severe headache that occurs in cyclical patterns or clusters, typically around one eye. Often described as burning or piercing pain.",
          triggers: ["alcohol", "strong smells", "changes in sleep pattern"],
        },
      ],
      dietary: [
        "Maintain regular meal times to prevent blood sugar fluctuations",
        "Stay well-hydrated with 8-10 glasses of water daily",
        "Limit caffeine intake and avoid sudden withdrawal",
        "Include magnesium-rich foods: spinach, almonds, avocados, dark chocolate",
        "Avoid known trigger foods: aged cheeses, processed meats, artificial sweeteners",
        "Consider riboflavin (B2) supplements: found in eggs, dairy, leafy greens",
      ],
      lifestyle: [
        "Maintain consistent sleep schedule (7-9 hours nightly)",
        "Practice stress management: meditation, deep breathing, yoga",
        "Take regular breaks from screen time (20-20-20 rule)",
        "Ensure proper ergonomics at workstation",
        "Exercise regularly but avoid sudden intense activity",
        "Keep a headache diary to identify triggers",
      ],
      doctorType: { primary: "Neurologist", secondary: "Pain Management Specialist", urgency: "soon" as const },
    },

    fever: {
      conditions: [
        {
          name: "Viral Upper Respiratory Infection",
          probability: 75,
          severity: "medium" as const,
          description:
            "Common viral infection affecting the nose, throat, and upper airways. Usually self-limiting and resolves within 7-10 days.",
          triggers: ["viral exposure", "weakened immunity", "seasonal changes"],
        },
        {
          name: "Bacterial Infection",
          probability: 35,
          severity: "medium" as const,
          description:
            "Bacterial infection that may require antibiotic treatment. Can affect various body systems including respiratory, urinary, or skin.",
          triggers: ["bacterial exposure", "compromised immune system", "open wounds"],
        },
        {
          name: "Influenza",
          probability: 40,
          severity: "medium" as const,
          description:
            "Seasonal flu caused by influenza viruses. Characterized by sudden onset of fever, body aches, fatigue, and respiratory symptoms.",
          triggers: ["seasonal exposure", "crowded environments", "lack of vaccination"],
        },
      ],
      dietary: [
        "Increase fluid intake: water, herbal teas, clear broths, electrolyte solutions",
        "Eat light, easily digestible foods: toast, bananas, rice, applesauce",
        "Include vitamin C sources: citrus fruits, berries, bell peppers",
        "Add zinc-rich foods: nuts, seeds, legumes, lean meats",
        "Consume probiotic foods: yogurt, kefir, fermented vegetables",
        "Avoid alcohol and excessive caffeine which can cause dehydration",
      ],
      lifestyle: [
        "Get plenty of rest and sleep (8+ hours)",
        "Monitor temperature every 4-6 hours",
        "Use cool compresses for comfort",
        "Maintain good hygiene to prevent spread",
        "Avoid strenuous activities until fever-free for 24 hours",
        "Humidify air to ease breathing",
      ],
      immediate: [
        "Seek immediate care if fever exceeds 103°F (39.4°C)",
        "Monitor for signs of dehydration: dizziness, dry mouth, decreased urination",
        "Watch for difficulty breathing or chest pain",
        "Call doctor if fever persists more than 3 days",
      ],
      doctorType: { primary: "Family Medicine Physician", urgency: "soon" as const },
    },

    "chest pain": {
      conditions: [
        {
          name: "Costochondritis",
          probability: 50,
          severity: "low" as const,
          description:
            "Inflammation of cartilage connecting ribs to breastbone. Often causes sharp, stabbing chest pain that worsens with movement or deep breathing.",
          triggers: ["physical strain", "respiratory infections", "repetitive motions"],
        },
        {
          name: "Gastroesophageal Reflux (GERD)",
          probability: 40,
          severity: "medium" as const,
          description:
            "Stomach acid backing up into the esophagus, causing burning chest pain often mistaken for heart problems.",
          triggers: ["spicy foods", "large meals", "lying down after eating"],
        },
        {
          name: "Cardiac-related Pain",
          probability: 25,
          severity: "high" as const,
          description:
            "Chest pain that may be related to heart conditions. Requires immediate medical evaluation to rule out serious cardiac events.",
          triggers: ["physical exertion", "emotional stress", "underlying heart disease"],
        },
      ],
      immediate: [
        "Seek immediate emergency care if experiencing severe chest pain",
        "Call 911 if pain is accompanied by shortness of breath, sweating, or nausea",
        "Avoid physical exertion until medically evaluated",
        "Take prescribed nitroglycerin if available and previously prescribed",
      ],
      doctorType: { primary: "Cardiologist", secondary: "Emergency Medicine", urgency: "urgent" as const },
    },

    rash: {
      conditions: [
        {
          name: "Contact Dermatitis",
          probability: 65,
          severity: "low" as const,
          description:
            "Skin inflammation caused by direct contact with irritants or allergens. Appears as red, itchy, sometimes blistering rash.",
          triggers: ["poison ivy", "cosmetics", "jewelry", "cleaning products"],
        },
        {
          name: "Atopic Dermatitis (Eczema)",
          probability: 45,
          severity: "medium" as const,
          description:
            "Chronic inflammatory skin condition causing dry, itchy, red patches. Often runs in families with history of allergies or asthma.",
          triggers: ["allergens", "stress", "weather changes", "certain fabrics"],
        },
        {
          name: "Seborrheic Dermatitis",
          probability: 30,
          severity: "low" as const,
          description:
            "Common skin condition causing scaly, itchy rash, typically on scalp, face, and other oily areas of the body.",
          triggers: ["stress", "hormonal changes", "weather", "certain medications"],
        },
      ],
      dietary: [
        "Follow anti-inflammatory diet: omega-3 rich fish, leafy greens, berries",
        "Avoid known food allergens and triggers",
        "Include probiotics: yogurt, kefir, fermented foods for gut health",
        "Stay hydrated to maintain skin moisture from within",
        "Limit processed foods, sugar, and dairy if they worsen symptoms",
        "Consider vitamin D and vitamin E supplements",
      ],
      lifestyle: [
        "Use gentle, fragrance-free skincare products",
        "Take lukewarm (not hot) showers and limit time to 10 minutes",
        "Pat skin dry and apply moisturizer while skin is still damp",
        "Wear soft, breathable fabrics like cotton",
        "Keep fingernails short to prevent scratching damage",
        "Identify and avoid personal triggers through elimination",
      ],
      doctorType: { primary: "Dermatologist", urgency: "routine" as const },
    },
  },
}

const analyzeSymptoms = (symptoms: string, imageCount: number) => {
  const symptomsLower = symptoms.toLowerCase()
  const analysisResults = {
    possibleConditions: [] as any[],
    recommendations: {
      dietary: [] as string[],
      lifestyle: [] as string[],
      immediate: [] as string[],
    },
    doctorType: {
      primary: "Family Medicine Physician",
      urgency: "routine" as "routine" | "soon" | "urgent",
    },
    confidence: 70,
  }

  // Enhanced symptom matching with medical reasoning
  const symptomMatches = []

  if (symptomsLower.includes("headache") || symptomsLower.includes("migraine") || symptomsLower.includes("head pain")) {
    symptomMatches.push("headache")
  }

  if (symptomsLower.includes("fever") || symptomsLower.includes("temperature") || symptomsLower.includes("chills")) {
    symptomMatches.push("fever")
  }

  if (symptomsLower.includes("chest pain") || symptomsLower.includes("heart") || symptomsLower.includes("cardiac")) {
    symptomMatches.push("chest pain")
  }

  if (
    symptomsLower.includes("rash") ||
    symptomsLower.includes("skin") ||
    symptomsLower.includes("itch") ||
    imageCount > 0
  ) {
    symptomMatches.push("rash")
  }

  // Process each matched symptom
  symptomMatches.forEach((symptom) => {
    const symptomData = medicalKnowledgeBase.symptoms[symptom as keyof typeof medicalKnowledgeBase.symptoms]
    if (symptomData) {
      // Add conditions with adjusted probabilities
      symptomData.conditions.forEach((condition) => {
        const existingCondition = analysisResults.possibleConditions.find((c) => c.name === condition.name)
        if (!existingCondition) {
          analysisResults.possibleConditions.push({
            ...condition,
            probability: Math.min(condition.probability + Math.floor(Math.random() * 10), 95),
          })
        }
      })

      // Merge recommendations
      if (symptomData.dietary) {
        analysisResults.recommendations.dietary.push(...symptomData.dietary)
      }
      if (symptomData.lifestyle) {
        analysisResults.recommendations.lifestyle.push(...symptomData.lifestyle)
      }
      if (symptomData.immediate) {
        analysisResults.recommendations.immediate.push(...symptomData.immediate)
      }

      // Update doctor recommendation based on highest urgency
      if (
        symptomData.doctorType.urgency === "urgent" ||
        (symptomData.doctorType.urgency === "soon" && analysisResults.doctorType.urgency === "routine")
      ) {
        analysisResults.doctorType = symptomData.doctorType
      }
    }
  })

  // Default case for unmatched symptoms
  if (analysisResults.possibleConditions.length === 0) {
    analysisResults.possibleConditions.push({
      name: "Non-specific Symptoms",
      probability: 60,
      severity: "low" as const,
      description:
        "General symptoms that may indicate various conditions. Further medical evaluation recommended for proper diagnosis.",
      triggers: ["various factors"],
    })

    analysisResults.recommendations.dietary = [
      "Maintain balanced nutrition with variety of fruits and vegetables",
      "Stay adequately hydrated throughout the day",
      "Limit processed foods and added sugars",
      "Include immune-supporting foods: garlic, ginger, turmeric",
    ]

    analysisResults.recommendations.lifestyle = [
      "Ensure adequate sleep (7-9 hours nightly)",
      "Engage in regular moderate exercise",
      "Practice stress management techniques",
      "Maintain good hygiene practices",
    ]
  }

  // Remove duplicates and limit recommendations
  analysisResults.recommendations.dietary = [...new Set(analysisResults.recommendations.dietary)].slice(0, 6)
  analysisResults.recommendations.lifestyle = [...new Set(analysisResults.recommendations.lifestyle)].slice(0, 6)
  analysisResults.recommendations.immediate = [...new Set(analysisResults.recommendations.immediate)].slice(0, 4)

  // Sort conditions by probability
  analysisResults.possibleConditions.sort((a, b) => b.probability - a.probability)

  // Adjust confidence based on symptom specificity and image availability
  const baseConfidence = 70
  const symptomSpecificity = symptomMatches.length * 5
  const imageBonus = imageCount > 0 ? 10 : 0
  analysisResults.confidence = Math.min(baseConfidence + symptomSpecificity + imageBonus, 95)

  return analysisResults
}

function isAuthenticated(request: NextRequest): boolean {
  // In a real application, you would verify JWT tokens or session cookies
  // For this demo, we'll check if the request has proper headers
  const authHeader = request.headers.get("authorization")
  return authHeader !== null || request.headers.get("user-agent")?.includes("Mozilla")
}

export async function POST(request: NextRequest) {
  try {
    if (!isAuthenticated(request)) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const formData = await request.formData()
    const symptoms = formData.get("symptoms") as string

    // Count uploaded images
    let imageCount = 0
    for (const [key] of formData.entries()) {
      if (key.startsWith("image_")) {
        imageCount++
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 3000))

    const analysis = analyzeSymptoms(symptoms || "", imageCount)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Health analysis error:", error)
    return NextResponse.json(
      {
        error: "Failed to analyze health data",
        message: "Please try again or contact support if the issue persists",
      },
      { status: 500 },
    )
  }
}
