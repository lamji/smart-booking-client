import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface BookingFormProps {
  selectedDate: Date | null
  selectedTime: { from: string; to: string }
  customerInfo: {
    name: string
    email: string
    phone: string
    notes: string
  }
  setCustomerInfo: (info: {
    name: string
    email: string
    phone: string
    notes: string
  }) => void
  onBackClick: () => void
  onSubmit: () => void
}

export default function BookingForm({
  selectedDate,
  selectedTime,
  customerInfo,
  setCustomerInfo,
  onBackClick,
  onSubmit
}: BookingFormProps) {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl">Complete Your Booking</CardTitle>
        <div className="bg-emerald-50 p-4 rounded-lg">
          <div className="text-sm space-y-1">
            <div>
              <strong>Date:</strong> {selectedDate?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
            <div>
              <strong>Time:</strong> {selectedTime ? `${selectedTime.from} - ${selectedTime.to}` : ''}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={customerInfo.name}
              onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
              placeholder="Enter your name"
            />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={customerInfo.email}
              onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
              placeholder="Enter your email"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            value={customerInfo.phone}
            onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
            placeholder="Enter your phone number"
          />
        </div>
        <div>
          <Label htmlFor="notes">Special Notes (Optional)</Label>
          <Textarea
            id="notes"
            value={customerInfo.notes}
            onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
            placeholder="Any special requests or notes..."
            rows={3}
          />
        </div>
        <div className="flex space-x-3 pt-4">
          <Button variant="outline" onClick={onBackClick} className="flex-1">
            Back to Calendar
          </Button>
          <Button
            onClick={onSubmit}
            disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700"
          >
            Confirm Booking
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
