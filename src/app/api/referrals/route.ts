// import { type NextRequest, NextResponse } from "next/server"

// interface Referral {
//   id: string
//   userId: string
//   referredUsername: string
//   invested: number
//   commission: number
//   level: number
//   joinDate: string
// }

// export async function GET(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     // Mock referral data - replace with database query
//     const referrals: Referral[] = [
//       {
//         id: "1",
//         userId: "user1",
//         referredUsername: "user123",
//         invested: 2000,
//         commission: 200,
//         level: 1,
//         joinDate: "2024-01-15",
//       },
//       {
//         id: "2",
//         userId: "user1",
//         referredUsername: "john_doe",
//         invested: 5000,
//         commission: 500,
//         level: 1,
//         joinDate: "2024-02-10",
//       },
//       {
//         id: "3",
//         userId: "user1",
//         referredUsername: "jane_smith",
//         invested: 1500,
//         commission: 150,
//         level: 1,
//         joinDate: "2024-03-05",
//       },
//     ]

//     return NextResponse.json(referrals)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
