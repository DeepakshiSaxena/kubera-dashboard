// import { type NextRequest, NextResponse } from "next/server"

// interface UserProfile {
//   id: string
//   username: string
//   email: string
//   fullName: string
//   sponsorUsername: string
//   totalDeposit: number
//   totalROI: number
//   directIncome: number
//   status: string
// }

// export async function GET(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     // Decode token (in production, verify with JWT)
//     const decoded = JSON.parse(Buffer.from(token, "base64").toString())

//     // Mock user data - replace with database query
//     const userProfile: UserProfile = {
//       id: decoded.id,
//       username: decoded.username,
//       email: "user@example.com",
//       fullName: "User Name",
//       sponsorUsername: "admin",
//       totalDeposit: 10500,
//       totalROI: 1250.5,
//       directIncome: 3200,
//       status: "active",
//     }

//     return NextResponse.json(userProfile)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }

// export async function PUT(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     const body = await request.json()

//     // Mock update - replace with database update
//     const updatedUser = {
//       id: body.id,
//       fullName: body.fullName,
//       email: body.email,
//     }

//     return NextResponse.json(updatedUser)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
