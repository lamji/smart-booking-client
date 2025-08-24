import React from 'react'
import { CalendarDays } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface TimeSelectionProps {
  selectedDate: number | null
  pricingType: string
  setPricingType: (type: string) => void
  children: React.ReactNode
}

export default function TimeSelection({
  selectedDate,
  pricingType,
  setPricingType,
  children
}: TimeSelectionProps) {
  return (
    <div className="space-y-4">
      {selectedDate ? (
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <CalendarDays className="h-4 w-4 text-emerald-600" />
            <span className="font-medium">January {selectedDate}, 2025</span>
          </div>

          <div className="space-y-4">
            <Label>Select Pricing Type</Label>
            <RadioGroup
              value={pricingType}
              onValueChange={setPricingType}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <Card className={pricingType === 'hourly' ? 'border-emerald-200 bg-emerald-50' : ''}>
                <CardContent className="pt-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hourly" id="hourly" />
                    <Label htmlFor="hourly" className="font-medium">Per Hour</Label>
                  </div>
                </CardContent>
              </Card>

              <Card className={pricingType === 'fixed' ? 'border-emerald-200 bg-emerald-50' : ''}>
                <CardContent className="pt-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="fixed" id="fixed" />
                    <Label htmlFor="fixed" className="font-medium">Fixed Rate</Label>
                  </div>
                </CardContent>
              </Card>

              <Card className={pricingType === 'appointment' ? 'border-emerald-200 bg-emerald-50' : ''}>
                <CardContent className="pt-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="appointment" id="appointment" />
                    <Label htmlFor="appointment" className="font-medium">Appointment</Label>
                  </div>
                </CardContent>
              </Card>
            </RadioGroup>

            {children}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          Please select a date to view available time slots
        </div>
      )}
    </div>
  )
}
