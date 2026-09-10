"use client"

import { useState } from "react"
import { Card } from "@/components/card"
import { Button } from "@/components/button"
import { Search, Filter, Edit2, Trash2, Plus } from "lucide-react"
import Link from "next/link"

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const clients = [
    { id: 1, bride: "Olivia Chen", groom: "Ethan Lee", phone: "0812-3456-7890", ceremony: "Nov 28, 2023" },
    { id: 2, bride: "Isabella Rossi", groom: "Marco Bianchi", phone: "0812-1122-3344", ceremony: "Nov 28, 2023" },
    { id: 3, bride: "Amelia Knight", groom: "James Smith", phone: "0812-5566-7788", ceremony: "Nov 29, 2023" },
    { id: 4, bride: "Chloe Garcia", groom: "Mateo Hernandez", phone: "0812-9900-1122", ceremony: "Dec 01, 2023" },
    { id: 5, bride: "Sophia Miller", groom: "David Wilson", phone: "0813-1234-5678", ceremony: "Oct 15, 2023" },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-text-dark">Clients</h1>
          <p className="text-secondary-dark">Manage your client database</p>
        </div>
        <Link href="/clients/add">
          <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add New Client
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-dark" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Bride's Name</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Groom's Name</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Phone</th>
                <th className="px-6 py-4 text-left font-semibold text-secondary-dark">Ceremony Date</th>
                <th className="px-6 py-4 text-right font-semibold text-secondary-dark">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-surface-dark/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-text-dark">{client.bride}</td>
                  <td className="px-6 py-4 text-secondary-dark">{client.groom}</td>
                  <td className="px-6 py-4 text-secondary-dark">{client.phone}</td>
                  <td className="px-6 py-4 text-secondary-dark">{client.ceremony}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/clients/${client.id}/edit`}>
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
