"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/card"
import { Button } from "@/components/button"
import Link from "next/link"

export default function AddClientPage() {
  const [formData, setFormData] = useState({
    brideName: "",
    groomName: "",
    primaryPhone: "",
    secondaryPhone: "",
    primaryAddress: "",
    secondaryAddress: "",
    brideparents: "",
    groomParents: "",
    ceremonyDate: "",
    receptionDate: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-text-dark mb-2">Add New Client</h1>
        <p className="text-secondary-dark">Fill in the details below to add a new client to your database.</p>
      </div>

      {/* Form */}
      <Card className="p-8 space-y-8">
        {/* Client Info Section */}
        <div>
          <h2 className="text-lg font-semibold text-text-dark mb-6">Client Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Bride's Name</label>
              <input
                type="text"
                name="brideName"
                placeholder="e.g., Jane Doe"
                value={formData.brideName}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Groom's Name</label>
              <input
                type="text"
                name="groomName"
                placeholder="e.g., John Smith"
                value={formData.groomName}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Primary Phone Number</label>
              <input
                type="tel"
                name="primaryPhone"
                placeholder="e.g., (123) 456-7890"
                value={formData.primaryPhone}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Secondary Phone Number</label>
              <input
                type="tel"
                name="secondaryPhone"
                placeholder="e.g., (098) 765-4321"
                value={formData.secondaryPhone}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Addresses */}
        <div>
          <h2 className="text-lg font-semibold text-text-dark mb-6">Addresses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Primary Address</label>
              <textarea
                name="primaryAddress"
                placeholder="e.g., 123 Main St, Anytown, USA 12345"
                value={formData.primaryAddress}
                onChange={handleChange}
                rows={3}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Secondary Address (Optional)</label>
              <textarea
                name="secondaryAddress"
                placeholder="e.g., 456 Oak Ave, Anytown, USA 12345"
                value={formData.secondaryAddress}
                onChange={handleChange}
                rows={3}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Parents Info */}
        <div>
          <h2 className="text-lg font-semibold text-text-dark mb-6">Parents' Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Bride's Parents' Names</label>
              <input
                type="text"
                name="brideparents"
                placeholder="e.g., Mr. & Mrs. Doe"
                value={formData.brideparents}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Groom's Parents' Names</label>
              <input
                type="text"
                name="groomParents"
                placeholder="e.g., Mr. & Mrs. Smith"
                value={formData.groomParents}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark placeholder-secondary-dark focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Event Dates */}
        <div>
          <h2 className="text-lg font-semibold text-text-dark mb-6">Event Dates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Ceremony Date</label>
              <input
                type="date"
                name="ceremonyDate"
                value={formData.ceremonyDate}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-2">Reception Date</label>
              <input
                type="date"
                name="receptionDate"
                value={formData.receptionDate}
                onChange={handleChange}
                className="w-full bg-surface-dark border border-border-dark rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-end pt-6 border-t border-border-dark">
          <Link href="/clients">
            <Button className="px-6 py-3 bg-transparent border border-border-dark text-text-dark hover:bg-surface-dark/50">
              Cancel
            </Button>
          </Link>
          <Button className="px-6 py-3 bg-primary hover:bg-primary/90 text-white">Add Client</Button>
        </div>
      </Card>
    </div>
  )
}
