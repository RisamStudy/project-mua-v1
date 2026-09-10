"use client"

import { Card } from "@/components/card"
import { BarChart, LineChart } from "lucide-react"

export default function DashboardPage() {
  const stats = [
    { label: "Total Clients", value: "142", change: "+12%", icon: "👥" },
    { label: "Active Orders", value: "28", change: "+5%", icon: "📋" },
    { label: "Revenue", value: "$12,450", change: "+18%", icon: "💰" },
    { label: "Appointments", value: "15", change: "+3%", icon: "📅" },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-text-dark mb-2">Dashboard</h1>
        <p className="text-secondary-dark">Welcome back! Here's your business overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{stat.icon}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-accent-success/20 text-accent-success">
                {stat.change}
              </span>
            </div>
            <p className="text-sm text-secondary-dark mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-text-dark">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-6 flex items-center gap-2">
            <LineChart className="w-5 h-5 text-primary" />
            Revenue Trend
          </h3>
          <div className="h-64 bg-surface-dark/50 rounded-lg flex items-center justify-center text-secondary-dark">
            Chart placeholder
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-6 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-primary" />
            Orders by Status
          </h3>
          <div className="h-64 bg-surface-dark/50 rounded-lg flex items-center justify-center text-secondary-dark">
            Chart placeholder
          </div>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-dark mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 pb-3 border-b border-border-dark last:border-0">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-lg">{"📝"}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-dark">New order created</p>
                <p className="text-xs text-secondary-dark">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
