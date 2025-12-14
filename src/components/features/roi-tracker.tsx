import { Card } from "../ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const roiData = [
  { month: "Jan", roi: 500, earnings: 2000 },
  { month: "Feb", roi: 750, earnings: 2500 },
  { month: "Mar", roi: 1000, earnings: 3200 },
  { month: "Apr", roi: 1250, earnings: 3800 },
  { month: "May", roi: 1500, earnings: 4500 },
  { month: "Jun", roi: 1850, earnings: 5200 },
]

export default function ROITracker() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">
          ROI Tracker
        </h2>
        <p className="text-muted-foreground mt-2">
          Monitor your return on investment over time
        </p>
      </div>

      <Card className="p-6 border-blue-100">
        <h3 className="text-lg font-bold text-foreground mb-4">
          Monthly ROI & Earnings
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={roiData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="roi"
              stroke="#0066cc"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="earnings"
              stroke="#00cc66"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-blue-100">
          <p className="text-sm text-muted-foreground mb-2">
            Total ROI Generated
          </p>
          <p className="text-3xl font-bold text-blue-600">
            ₹6,750
          </p>
          <p className="text-xs text-green-600 mt-2">
            +12.5% this month
          </p>
        </Card>

        <Card className="p-6 border-blue-100">
          <p className="text-sm text-muted-foreground mb-2">
            Average Monthly ROI
          </p>
          <p className="text-3xl font-bold text-green-600">
            ₹1,125
          </p>
          <p className="text-xs text-green-600 mt-2">
            Based on 6 months
          </p>
        </Card>

        <Card className="p-6 border-blue-100">
          <p className="text-sm text-muted-foreground mb-2">
            Projected Yearly ROI
          </p>
          <p className="text-3xl font-bold text-purple-600">
            ₹13,500
          </p>
          <p className="text-xs text-green-600 mt-2">
            At current rate
          </p>
        </Card>
      </div>
    </div>
  )
}
