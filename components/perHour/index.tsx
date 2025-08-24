import React, { useState, useEffect } from 'react'
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PerHourProps {
  selectedTime: { from: string; to: string }
  setSelectedTime: (time: { from: string; to: string }) => void
  generateTimeOptions: () => string[]
  isTimeBooked: (time: string) => boolean
  isTimeRangeAvailable: (from: string, to: string) => boolean
  getHourFromTime: (time: string) => number
  pricing: { hourly: number }
}

export default function PerHourComponent({
  selectedTime,
  setSelectedTime,
  generateTimeOptions,
  isTimeBooked,
  isTimeRangeAvailable,
  getHourFromTime,
  pricing
}: PerHourProps) {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTime.from && selectedTime.to) {
      const fromHour = getHourFromTime(selectedTime.from);
      const toHour = getHourFromTime(selectedTime.to);
      if (fromHour >= toHour) {
        setError('End time must be after start time.');
      } else {
        setError(null);
      }
    } else {
      setError(null);
    }
  }, [selectedTime, getHourFromTime]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>From</Label>
          <Select onValueChange={(value) => setSelectedTime({ ...selectedTime, from: value })} value={selectedTime.from}>
            <SelectTrigger>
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
        <div>
          <Label>To</Label>
          <Select onValueChange={(value) => setSelectedTime({ ...selectedTime, to: value })} value={selectedTime.to}>
            <SelectTrigger>
              <SelectValue placeholder="Select end time" />
            </SelectTrigger>
            <SelectContent>
              {generateTimeOptions().map(time => (
                                <SelectItem key={time} value={time} disabled={!!selectedTime.from && (getHourFromTime(time) <= getHourFromTime(selectedTime.from) || !isTimeRangeAvailable(selectedTime.from, time))}>
                  {time}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
      {selectedTime.from && selectedTime.to && (() => {
        const fromHour = getHourFromTime(selectedTime.from);
        const toHour = getHourFromTime(selectedTime.to);

        if (toHour <= fromHour) {
          return (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm font-medium text-center text-red-600">Start and end time cannot be the same.</p>
            </div>
          )
        }

        const hours = toHour - fromHour;
        const totalPrice = hours * pricing.hourly;

        return (
          <div className="p-4 border rounded-lg space-y-3 bg-gray-50">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-gray-500">Price per hour</span>
              <span className="font-semibold">{pricing.hourly} PHP</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-gray-500">Selected duration</span>
              <span className="font-semibold">{hours} hour(s)</span>
            </div>
            <div className="flex justify-between items-center border-t pt-3 mt-3">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-xl font-bold text-emerald-600">{totalPrice} PHP</span>
            </div>
          </div>
        )
      })()}
    </>
  )
}
