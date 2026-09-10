"use client"

import { Card } from "@/components/card"
import { Button } from "@/components/button"
import { Search, Filter, Eye, Edit2, Trash2, Plus } from "lucide-react"
import Link from "next/link"

export default function OrdersPage() {
  const orders = [
    {
      id: 1,
      orderId: "#ORD-007",
      client: "Olivia Chen",
      date: "Nov 28, 2023",
      total: "$1,250",
      status: "Paid",
      statusColor: "bg-accent-success",
    },
    {
      id: 2,
      orderId: "#ORD-006",
      client: "Isabella Rossi",
      date: "Nov 28, 2023",
      total: "$850",
      status: "Pending",
      statusColor: "bg-accent-warning",
    },
    {
      id: 3,
      orderId: "#ORD-005",
      client: "Amelia Knight",
      date: "Nov 29, 2023",
      total: "$2,500",
      status: "Paid",
      statusColor: "bg-accent-success",
    },
    {
      id: 4,
      orderId: "#ORD-004",
      client: "Chloe Garcia",
      date: "Dec 01, 2023",
      total: "$780",
      status: "Paid",
      statusColor: "bg-accent-success",
    },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-text-dark">Orders</h1>
          <p className="text-secondary-dark">Manage all client orders and track payments</p>
        </div>
        <Link href="/orders/create">
          <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create New Order
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-dark" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full bg-surface-dark border border-border-dark rounded-lg pl-10 pr-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
          />
        </div>
        <button className="px-4 py-3 bg-surface-dark border border-border-dark rounded-lg text-secondary-dark hover:text-text-dark transition-colors flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-dark/50 border-b border-border-dark">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Order ID</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Client</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Date</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Total</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-secondary-dark">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-dark/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-text-dark">{order.orderId}</td>
                  <td className="px-6 py-4 text-secondary-dark">{order.client}</td>
                  <td className="px-6 py-4 text-secondary-dark">{order.date}</td>
                  <td className="px-6 py-4 text-text-dark font-medium">{order.total}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}/20 text-white`}
                    >
                      <span className={`w-2 h-2 rounded-full ${order.statusColor}`} />
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/orders/${order.id}`}>
                        <button className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </Link>
                      <Link href={`/orders/${order.id}/edit`}>
                        <button className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </Link>
                      <button className="p-2 hover:bg-red-500/20 rounded-lg text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
