import { type NextRequest, NextResponse } from "next/server"

// In a real app, this would be a database. For demo purposes, we'll use a global variable
// that persists during the server session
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
    const { name, email, password } = await request.json()

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = global.userDatabase!.find((user) => user.email === email)
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 })
    }

    // Create new user
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password, // In production, hash this password
      createdAt: new Date(),
    }

    global.userDatabase!.push(newUser)

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      message: "User registered successfully",
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
