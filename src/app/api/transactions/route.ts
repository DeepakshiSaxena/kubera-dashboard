// import { type NextRequest, NextResponse } from "next/server"

// interface Transaction {
//   id: string
//   userId: string
//   type: "deposit" | "withdrawal" | "income"
//   amount: number
//   status: "completed" | "pending"
//   date: string
// }

// export async function GET(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     // Mock transactions - replace with database query
//     const transactions: Transaction[] = [
//       { id: "1", userId: "user1", type: "deposit", amount: 5000, status: "completed", date: "2024-03-15" },
//       { id: "2", userId: "user1", type: "withdrawal", amount: 2000, status: "completed", date: "2024-03-14" },
//       { id: "3", userId: "user1", type: "income", amount: 350, status: "completed", date: "2024-03-12" },
//     ]

//     return NextResponse.json(transactions)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
