// import { type NextRequest, NextResponse } from "next/server"

// // Mock database - replace with real database
// const users: any[] = [
//   {
//     id: "1",
//     username: "admin",
//     password: "admin123",
//     email: "admin@example.com",
//     fullName: "Admin User",
//     sponsorUsername: null,
//   },
// ]

// export async function POST(request: NextRequest) {
//   try {
//     const { sponsorUsername, fullName, username, email, password } = await request.json()

//     // Validation
//     if (!sponsorUsername || !username || !password) {
//       return NextResponse.json({ message: "Required fields are missing" }, { status: 400 })
//     }

//     // Check if username exists
//     if (users.find((u) => u.username === username)) {
//       return NextResponse.json({ message: "Username already exists" }, { status: 400 })
//     }

//     // Check if sponsor exists
//     if (!users.find((u) => u.username === sponsorUsername)) {
//       return NextResponse.json({ message: "Sponsor not found" }, { status: 400 })
//     }

//     // Create new user
//     const newUser = {
//       id: Date.now().toString(),
//       username,
//       password, // In production, hash this!
//       email: email || `${username}@kubera.com`,
//       fullName: fullName || username,
//       sponsorUsername,
//     }

//     users.push(newUser)

//     const token = Buffer.from(JSON.stringify({ id: newUser.id, username: newUser.username })).toString("base64")

//     return NextResponse.json({
//       token,
//       user: {
//         id: newUser.id,
//         username: newUser.username,
//         email: newUser.email,
//         fullName: newUser.fullName,
//         sponsorUsername: newUser.sponsorUsername,
//       },
//     })
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
