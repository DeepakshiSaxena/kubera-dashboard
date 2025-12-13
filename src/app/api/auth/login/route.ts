// import { type NextRequest, NextResponse } from "next/server"

// // Mock database - replace with real database
// const users = [
//   {
//     id: "1",
//     username: "testuser",
//     password: "password123",
//     email: "test@example.com",
//     fullName: "Test User",
//     sponsorUsername: "admin",
//   },
// ]

// export async function POST(request: NextRequest) {
//   try {
//     const { username, password } = await request.json()

//     if (!username || !password) {
//       return NextResponse.json({ message: "Username and password are required" }, { status: 400 })
//     }

//     // Find user (replace with database query)
//     const user = users.find((u) => u.username === username && u.password === password)

//     if (!user) {
//       return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
//     }

//     // In production, create a real JWT token
//     const token = Buffer.from(JSON.stringify({ id: user.id, username: user.username })).toString("base64")

//     return NextResponse.json({
//       token,
//       user: {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//         fullName: user.fullName,
//         sponsorUsername: user.sponsorUsername,
//       },
//     })
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
