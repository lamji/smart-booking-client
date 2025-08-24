import React from 'react'
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FixedRateProps {
  selectedPricing: number | null
  setSelectedPricing: (price: number | null) => void
  selectedTime: { from: string; to: string }
  setSelectedTime: (time: { from: string; to: string }) => void
  generateTimeOptions: () => string[]
  isTimeBooked: (time: string) => boolean
  pricing: {
    fixed: Array<{
      hours: number
      price: number
      label: string
    }>
  }
}

export default function FixedRateComponent({
  selectedPricing,
  setSelectedPricing,
  selectedTime,
  setSelectedTime,
  generateTimeOptions,
  isTimeBooked,
  pricing
}: FixedRateProps) {
  return (
    <div className="space-y-4">
      <RadioGroup
        value={selectedPricing ? String(selectedPricing) : ""}
        onValueChange={(value) => setSelectedPricing(value ? Number(value) : null)}
      >
        {pricing.fixed.map((option) => (
          <div key={option.price} className="py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value={String(option.price)}
                  id={`price-${option.price}`}
                  className="border border-gray-300"
                />
                <Label htmlFor={`price-${option.price}`}>{option.label}</Label>
              </div>
              <p className="text-sm sm:text-base font-semibold text-emerald-600">{option.price} PHP</p>
            </div>
            <p className="text-sm text-gray-500 ml-6">{option.hours} hours access</p>
          </div>
        ))}
      </RadioGroup>
      {selectedPricing && (
        <div className="mt-4 border-red">
          <Label className="block text-sm font-medium text-gray-700">Start Time</Label>
          <Select 
            onValueChange={(value) => setSelectedTime({ ...selectedTime, from: value })} 
            value={selectedTime.from}
          >
            <SelectTrigger className="border border-gray-300">
              <SelectValue placeholder="Select start time" />
            </SelectTrigger>
            <SelectContent>
              {generateTimeOptions().map(time => (
                <SelectItem key={time} value={time} disabled={isTimeBooked(time)}>
                  {time}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  )
}
