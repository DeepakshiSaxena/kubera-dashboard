"use client"

import { useState } from "react"
import { Card } from "../ui/card"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import {
  User,
  Mail,
  Phone,
  Lock,
  UserPlus,
  Pencil,
} from "lucide-react"
import Logo from "../../assets/images/kubera-heading.png"

export default function ProfilePage() {
  // 🔹 SAME DATA STRUCTURE AS REGISTER PAGE
  const [profile, setProfile] = useState({
    sponsorUsername: "SPONSOR123",
    fullName: "Deepakshi",
    phone: "9876543210",
    email: "deepakshi0201@gmail.com",
    password: "",
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6">
      <div className="w-full max-w-lg mt-[-90px]">
        {/* Header */}
        <div className="flex justify-center items-center gap-3 mb-5">
          <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow">
            <img src={Logo} alt="Kubera Group" className="h-8 w-auto" />
          </div>
          <div>
            <h1 className="font-bold text-xl">Kubera Group</h1>
            <p className="text-blue-500 text-sm">Premium Real Estate</p>
          </div>
        </div>

        <Card className="p-8 shadow-xl border-blue-100">
          {/* Title + Edit */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">My Profile</h2>
              
            </div>

            {!isEditing && (
              <Button
                variant="outline"
                onClick={() => setIsEditing(true)}
                className="gap-2"
              >
                <Pencil size={16} />
                Edit Profile
              </Button>
            )}
          </div>

          {/* FORM */}
          <form className="space-y-5">
            {/* Sponsor Username */}
            <div>
              <label className="text-sm font-semibold mb-2 block">
                Sponsor Username
              </label>
              <div className="relative">
                <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  value={profile.sponsorUsername}
                  disabled
                  className="h-12 pl-12 bg-gray-100 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold mb-2 block">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  name="fullName"
                  value={profile.fullName}
                  disabled={!isEditing}
                  onChange={handleChange}
                  className="h-12 pl-12"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold mb-2 block">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  name="phone"
                  value={profile.phone}
                  disabled={!isEditing}
                  onChange={handleChange}
                  className="h-12 pl-12"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  value={profile.email}
                  disabled
                  className="h-12 pl-12 bg-gray-100 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Password (edit only) */}
            {isEditing && (
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  New Password (optional)
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    type="password"
                    name="password"
                    value={profile.password}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    className="h-12 pl-12"
                  />
                </div>
              </div>
            )}

            {/* Update Button */}
            {isEditing && (
              <Button
                type="button"
                onClick={() => setIsEditing(false)}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700"
              >
                Update Profile
              </Button>
            )}
          </form>
        </Card>
      </div>
    </div>
  )
}
