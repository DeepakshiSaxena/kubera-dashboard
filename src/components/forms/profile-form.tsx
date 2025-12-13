"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"

interface User {
  id: string
  username: string
  email: string
  fullName: string
}

interface ProfileFormProps {
  user: User
  onSuccess?: () => void
}

export default function ProfileForm({ user, onSuccess }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    email: user.email,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Update failed")
      }

      setSuccess("Profile updated successfully!")
      onSuccess?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6 border-blue-100">
      <h3 className="text-lg font-bold text-foreground mb-4">Edit Profile</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Username</label>
          <Input type="text" value={user.username} disabled className="bg-gray-50" />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
          <Input
            type="text"
            name="fullName"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Email</label>
          <Input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
        {success && <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm">{success}</div>}

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </Card>
  )
}
