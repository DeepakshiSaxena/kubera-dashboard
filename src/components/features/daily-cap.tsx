"use client"

import { Card } from "../ui/card"

export default function DailyCap() {
  const dailyCap = 250
  const todayEarnings = 185
  const progress = (todayEarnings / dailyCap) * 100

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Daily Earning Cap</h2>
        <p className="text-muted-foreground mt-2">
          Track your daily earning limits and progress
        </p>
      </div>

      <Card className="p-8 border-blue-100">
        <div className="text-center mb-8">
          <p className="text-muted-foreground mb-2">Today's Cap Status</p>
          <p className="text-5xl font-bold text-blue-600">
            ₹{todayEarnings}
          </p>
          <p className="text-lg text-muted-foreground">
            of ₹{dailyCap} Daily Cap
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-blue-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-blue-400 h-full transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="text-center mt-2 text-sm font-semibold text-blue-600">
            {progress.toFixed(1)}% Complete
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-blue-50 border-blue-100">
            <p className="text-sm text-muted-foreground">Remaining Today</p>
            <p className="text-2xl font-bold text-green-600">
              ₹{(dailyCap - todayEarnings).toFixed(2)}
            </p>
          </Card>
          <Card className="p-4 bg-blue-50 border-blue-100">
            <p className="text-sm text-muted-foreground">Monthly Total</p>
            <p className="text-2xl font-bold text-blue-600">
              ₹7,500
            </p>
          </Card>
        </div>
      </Card>

      {/* Daily Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 border-blue-100">
          <h3 className="font-bold text-foreground mb-4">Today's Activity</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Direct Income</span>
              <span className="font-semibold text-foreground">₹80</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Referral Bonus</span>
              <span className="font-semibold text-foreground">₹65</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Passive Income</span>
              <span className="font-semibold text-foreground">₹40</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <h3 className="font-bold text-foreground mb-4">This Week</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mon</span>
              <span className="font-semibold text-foreground">₹240</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tue</span>
              <span className="font-semibold text-foreground">₹235</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Today</span>
              <span className="font-semibold text-foreground">₹185</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
