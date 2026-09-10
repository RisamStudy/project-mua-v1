"use client"

import { Card } from "@/components/card"
import { Button } from "@/components/button"
import { SettingsIcon, Bell, Lock, Users } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-text-dark mb-2 flex items-center gap-2">
          <SettingsIcon className="w-8 h-8" />
          Settings
        </h1>
        <p className="text-secondary-dark">Manage your account and application settings</p>
      </div>

      {/* Business Info */}
      <Card className="p-6 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-text-dark mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Business Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Business Name</label>
              <input
                type="text"
                defaultValue="RORO MUA"
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-2 text-text-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Email</label>
              <input
                type="email"
                defaultValue="roro@mua.com"
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-2 text-text-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Phone</label>
              <input
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-2 text-text-dark focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-text-dark flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notifications
        </h3>
        <div className="space-y-3">
          {[
            { label: "Email notifications", desc: "Receive emails for order updates" },
            { label: "SMS alerts", desc: "Get SMS for urgent matters" },
            { label: "Calendar reminders", desc: "Remind me of upcoming appointments" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-dark">{item.label}</p>
                <p className="text-xs text-secondary-dark">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-primary border-primary" />
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-text-dark flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Security
        </h3>
        <Button className="w-full bg-surface-dark border border-border-dark text-text-dark hover:bg-surface-dark/50">
          Change Password
        </Button>
      </Card>

      {/* Save */}
      <Button className="w-full bg-primary hover:bg-primary/90 text-white py-3">Save Changes</Button>
    </div>
  )
}
