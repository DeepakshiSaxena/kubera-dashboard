"use client"

import { Card } from "../ui/card"
import { Button } from "../ui/button"
import { Copy, Share2 } from "lucide-react"
import { useState } from "react"

export default function Referral() {
  const [copied, setCopied] = useState(false)
  const referralLink = "https://kubera.com/ref/your_username"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">
          Referral Program
        </h2>
        <p className="text-muted-foreground mt-2">
          Grow your network and earn commissions
        </p>
      </div>

      <Card className="p-8 border-blue-100 bg-gradient-to-br from-blue-50 to-white">
        <h3 className="text-2xl font-bold text-foreground mb-6">
          Your Referral Link
        </h3>

        <div className="mb-6 p-4 bg-white border-2 border-blue-200 rounded-lg">
          <p className="text-sm text-muted-foreground mb-2">
            Share this link with others:
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 px-4 py-2 bg-transparent text-foreground font-mono text-sm"
            />
            <Button
              onClick={copyToClipboard}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Copy size={16} className="mr-2" />
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </div>

        <Button
  className="w-full mb-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-2"
  onClick={async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join me on Kubera!",
          text: "Grow your network and earn commissions with Kubera.",
          url: referralLink,
        });
        console.log("Shared successfully");
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      alert("Sharing not supported on this device. You can copy the link instead.");
    }
  }}
>
  <Share2 size={18} className="mr-2" />
  Share on Social Media
</Button>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 bg-blue-50 border-blue-100">
            <p className="text-sm text-muted-foreground mb-2">
              Total Referred
            </p>
            <p className="text-3xl font-bold text-blue-600">25</p>
          </Card>

          <Card className="p-4 bg-blue-50 border-blue-100">
            <p className="text-sm text-muted-foreground mb-2">
              Active Referrals
            </p>
            <p className="text-3xl font-bold text-green-600">18</p>
          </Card>

          <Card className="p-4 bg-blue-50 border-blue-100">
            <p className="text-sm text-muted-foreground mb-2">
              Commission Earned
            </p>
            <p className="text-3xl font-bold text-purple-600">
              ₹4,250
            </p>
          </Card>
        </div>
      </Card>

      {/* Commission Structure */}
      <Card className="p-6 border-blue-100">
        <h3 className="text-lg font-bold text-foreground mb-4">
          Commission Structure
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
            <span className="font-medium text-foreground">
              Level 1 Commission
            </span>
            <span className="font-bold text-blue-600">10%</span>
          </div>
          <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
            <span className="font-medium text-foreground">
              Level 2 Commission
            </span>
            <span className="font-bold text-blue-600">5%</span>
          </div>
          <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
            <span className="font-medium text-foreground">
              Level 3 Commission
            </span>
            <span className="font-bold text-blue-600">2%</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
