// import { type NextRequest, NextResponse } from "next/server"

// interface IncomeData {
//   totalDirectIncome: number
//   totalProfitSharing: number
//   totalHarmonyIncome: number
//   totalEcosystemIncome: number
//   thisMonthIncome: number
//   dailyCap: number
//   todayEarnings: number
// }

// export async function GET(request: NextRequest) {
//   try {
//     const token = request.headers.get("Authorization")?.replace("Bearer ", "")

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
//     }

//     // Mock income data - replace with database query
//     const incomeData: IncomeData = {
//       totalDirectIncome: 8500,
//       totalProfitSharing: 2300,
//       totalHarmonyIncome: 1200,
//       totalEcosystemIncome: 500,
//       thisMonthIncome: 5250,
//       dailyCap: 250,
//       todayEarnings: 185,
//     }

//     return NextResponse.json(incomeData)
//   } catch (error) {
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 })
//   }
// }
