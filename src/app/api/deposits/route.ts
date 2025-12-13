// import { type NextRequest, NextResponse } from "next/server"

// interface Deposit {
//   id: string
//   userId: string
//   amount: number
//   package: string
//   roi: number
//   status: string
//   createdAt: string
// }

// export async function GET(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     // Mock deposits data - replace with database query
//     const deposits: Deposit[] = [
//       {
//         id: "1",
//         userId: "user1",
//         amount: 5000,
//         package: "Professional",
//         roi: 750,
//         status: "active",
//         createdAt: "2024-01-15",
//       },
//       {
//         id: "2",
//         userId: "user1",
//         amount: 3000,
//         package: "Starter",
//         roi: 300,
//         status: "active",
//         createdAt: "2024-02-20",
//       },
//       {
//         id: "3",
//         userId: "user1",
//         amount: 2500,
//         package: "Professional",
//         roi: 375,
//         status: "active",
//         createdAt: "2024-03-10",
//       },
//     ]

//     return NextResponse.json(deposits)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }

// export async function POST(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     const body = await request.json()

//     // Mock deposit creation - replace with database insert
//     const newDeposit: Deposit = {
//       id: Date.now().toString(),
//       userId: body.userId,
//       amount: body.amount,
//       package: body.package,
//       roi: body.amount * 0.15, // 15% ROI example
//       status: "pending",
//       createdAt: new Date().toISOString().split("T")[0],
//     }

//     return NextResponse.json(newDeposit, { status: 201 })
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
