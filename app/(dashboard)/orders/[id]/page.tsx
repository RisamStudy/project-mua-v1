"use client"

import { Card } from "@/components/card"
import { Button } from "@/components/button"
import Link from "next/link"
import { ArrowLeft, FileText, Edit2 } from "lucide-react"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <Link href="/orders" className="flex items-center gap-1 text-primary hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Link>
          <h1 className="text-4xl font-black text-text-dark mb-2">Order #{params.id}</h1>
          <p className="text-secondary-dark">Detailed view of order for Olivia Chen.</p>
        </div>
        <div className="flex gap-3">
          <Link href={`/orders/${params.id}/edit`}>
            <Button className="flex items-center gap-2 bg-surface-dark border border-border-dark text-text-dark hover:bg-surface-dark/50">
              <Edit2 className="w-4 h-4" />
              Edit Order
            </Button>
          </Link>
          <Link href={`/orders/${params.id}/invoice`}>
            <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white">
              <FileText className="w-4 h-4" />
              Generate Invoice
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-border-dark">
              <h3 className="text-lg font-semibold text-text-dark">Order Items</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-dark/50 border-b border-border-dark">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-secondary-dark">Item</th>
                    <th className="px-6 py-3 text-left font-semibold text-secondary-dark">Qty</th>
                    <th className="px-6 py-3 text-left font-semibold text-secondary-dark">Price</th>
                    <th className="px-6 py-3 text-right font-semibold text-secondary-dark">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  <tr>
                    <td className="px-6 py-4 font-medium text-text-dark">Bridal Makeup Package</td>
                    <td className="px-6 py-4 text-secondary-dark">1</td>
                    <td className="px-6 py-4 text-secondary-dark">$850.00</td>
                    <td className="px-6 py-4 text-right font-medium text-text-dark">$850.00</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-text-dark">Bridesmaid Makeup</td>
                    <td className="px-6 py-4 text-secondary-dark">2</td>
                    <td className="px-6 py-4 text-secondary-dark">$150.00</td>
                    <td className="px-6 py-4 text-right font-medium text-text-dark">$300.00</td>
                  </tr>
                </tbody>
                <tfoot className="bg-surface-dark/30 border-t border-border-dark">
                  <tr>
                    <td colSpan={3} className="px-6 py-3 text-right font-semibold text-text-dark">
                      Subtotal
                    </td>
                    <td className="px-6 py-3 text-right font-semibold text-text-dark">$1,150.00</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="px-6 py-3 text-right text-secondary-dark">
                      Tax (5%)
                    </td>
                    <td className="px-6 py-3 text-right text-secondary-dark">$57.50</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="px-6 py-3 text-right font-bold text-text-dark">
                      Total
                    </td>
                    <td className="px-6 py-3 text-right font-bold text-text-dark text-lg">$1,207.50</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Client Details */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-dark mb-4">Client Details</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-secondary-dark mb-1">Bride</p>
                <p className="font-medium text-text-dark">Olivia Chen</p>
              </div>
              <div>
                <p className="text-secondary-dark mb-1">Groom</p>
                <p className="font-medium text-text-dark">Liam Davis</p>
              </div>
              <div>
                <p className="text-secondary-dark mb-1">Email</p>
                <a href="mailto:olivia.chen@example.com" className="text-primary hover:underline">
                  olivia.chen@example.com
                </a>
              </div>
              <div>
                <p className="text-secondary-dark mb-1">Phone</p>
                <p className="font-medium text-text-dark">+1 (555) 123-4567</p>
              </div>
            </div>
          </Card>

          {/* Payment Status */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-dark mb-4">Payment Status</h3>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-accent-success" />
              <span className="font-medium text-accent-success">Paid</span>
            </div>
            <p className="text-sm text-secondary-dark">Full payment received on Nov 20, 2023 via Stripe.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
