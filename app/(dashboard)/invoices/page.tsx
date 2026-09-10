"use client"

import { Card } from "@/components/card"
import { Search, Filter, Eye, Download, Edit2, Trash2 } from "lucide-react"

export default function InvoicesPage() {
  const invoices = [
    {
      id: "#INV-0024",
      client: "Jane Doe",
      issued: "Oct 26, 2023",
      total: "$450.00",
      status: "Paid",
      statusColor: "bg-accent-success",
    },
    {
      id: "#INV-0023",
      client: "Samantha Blue",
      issued: "Oct 22, 2023",
      total: "$1,200.00",
      status: "Pending",
      statusColor: "bg-accent-warning",
    },
    {
      id: "#INV-0022",
      client: "Olivia Chen",
      issued: "Sep 15, 2023",
      total: "$300.00",
      status: "Overdue",
      statusColor: "bg-red-500",
    },
    {
      id: "#INV-0021",
      client: "Michael Brand",
      issued: "Sep 01, 2023",
      total: "$750.00",
      status: "Paid",
      statusColor: "bg-accent-success",
    },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-text-dark mb-2">Invoice History</h1>
        <p className="text-secondary-dark">Manage and track all client invoices.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-dark" />
          <input
            type="text"
            placeholder="Search by client name, invoice #"
            className="w-full bg-surface-dark border border-border-dark rounded-lg pl-10 pr-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
          />
        </div>
        <button className="px-4 py-3 bg-surface-dark border border-border-dark rounded-lg text-secondary-dark hover:text-text-dark transition-colors flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Status: All
        </button>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-dark/50 border-b border-border-dark">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Invoice #</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Client</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Date Issued</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Total</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-secondary-dark">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-surface-dark/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-text-dark">{invoice.id}</td>
                  <td className="px-6 py-4 text-text-dark">{invoice.client}</td>
                  <td className="px-6 py-4 text-secondary-dark">{invoice.issued}</td>
                  <td className="px-6 py-4 text-text-dark">{invoice.total}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${invoice.statusColor}/20 text-white`}
                    >
                      <span className={`w-2 h-2 rounded-full ${invoice.statusColor}`} />
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-primary/20 rounded-lg text-primary transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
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

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-secondary-dark">Showing 1 to 4 of 28 invoices</p>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded-lg border border-border-dark text-secondary-dark hover:text-text-dark transition-colors">
            ←
          </button>
          <button className="px-3 py-2 rounded-lg bg-primary/20 text-primary">1</button>
          <button className="px-3 py-2 rounded-lg text-secondary-dark hover:text-text-dark transition-colors">2</button>
          <button className="px-3 py-2 rounded-lg text-secondary-dark hover:text-text-dark transition-colors">3</button>
          <button className="px-3 py-2 rounded-lg border border-border-dark text-secondary-dark hover:text-text-dark transition-colors">
            →
          </button>
        </div>
      </div>
    </div>
  )
}
