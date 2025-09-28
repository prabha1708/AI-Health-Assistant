import { type NextRequest, NextResponse } from "next/server"

declare global {
  var userDatabase:
    | Array<{
        id: string
        name: string
        email: string
        password: string
        createdAt: Date
      }>
    | undefined
}

// Initialize global user database if it doesn't exist
if (!global.userDatabase) {
  global.userDatabase = []
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user in global database
    const user = global.userDatabase!.find((u) => u.email === email)
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Check password (in production, compare hashed passwords)
    if (user.password !== password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      message: "Login successful",
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
