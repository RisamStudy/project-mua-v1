"use client"

import { useState } from "react"
import { Card } from "@/components/card"
import { Button } from "@/components/button"

export default function CreateOrderPage() {
  const [selectedClient, setSelectedClient] = useState("Olivia Chen")
  const [items, setItems] = useState([
    { name: "Bridal Makeup Package (Gold)", qty: 1, price: 850.0 },
    { name: "Bridesmaid Makeup", qty: 2, price: 150.0 },
  ])

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0)
  const tax = subtotal * 0.05
  const total = subtotal + tax

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-text-dark mb-2">Create New Order</h1>
        <p className="text-secondary-dark">Fill out the form below to add a new order for a client.</p>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Client Section */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-dark mb-6">Client Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-2">Select Client</label>
                <select
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary"
                >
                  <option>Olivia Chen</option>
                  <option>Isabella Rossi</option>
                  <option>Amelia Knight</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-dark mb-6">Order Items</h2>
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-dark">{item.name}</p>
                  </div>
                  <div className="w-20">
                    <input
                      type="number"
                      defaultValue={item.qty}
                      className="w-full bg-surface-dark border border-border-dark rounded px-2 py-1 text-sm text-text-dark"
                    />
                  </div>
                  <div className="w-24 text-right text-text-dark">${item.price.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Wedding Details */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-dark mb-6">Wedding Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-2">Wedding Stage Color</label>
                <input
                  type="text"
                  placeholder="e.g., Cream & Gold"
                  className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-2 text-sm text-text-dark"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-2">Tent Color</label>
                <input
                  type="text"
                  placeholder="e.g., Maroon"
                  className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-2 text-sm text-text-dark"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 sticky top-8">
            <h3 className="text-lg font-semibold text-text-dark mb-6">Order Summary</h3>
            <div className="space-y-3 border-b border-border-dark pb-4 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-dark">Subtotal</span>
                <span className="text-text-dark font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-dark">Tax (5%)</span>
                <span className="text-text-dark font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between mb-6">
              <span className="font-semibold text-text-dark">Total</span>
              <span className="text-xl font-bold text-primary">${total.toFixed(2)}</span>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white">Create Order</Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
