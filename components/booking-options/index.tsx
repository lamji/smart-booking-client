import React from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { CalendarDays } from "lucide-react"
import PerHourComponent from "@/components/perHour"
import FixedRateComponent from "@/components/fixed-rate"
import AppointmentComponent from "@/components/appointment"

interface BookingOptionsProps {
  selectedDate: Date | null
  pricingType: 'hourly' | 'fixed' | 'appointment'
  setPricingType: (type: 'hourly' | 'fixed' | 'appointment') => void
  selectedTime: { from: string; to: string }
  setSelectedTime: (time: { from: string; to: string }) => void
  generateTimeOptions: () => string[]
  isTimeBooked: (time: string) => boolean
  isTimeRangeAvailable: (from: string, to: string) => boolean
  getHourFromTime: (time: string) => number
  selectedPricing: number | null
  setSelectedPricing: (price: number | null) => void
  business: {
    pricing: {
      hourly: number
      fixed: Array<{
        hours: number
        price: number
        label: string
      }>
      appointment: number
    }
  }
}

export default function BookingOptions({
  selectedDate,
  pricingType,
  setPricingType,
  selectedTime,
  setSelectedTime,
  generateTimeOptions,
  isTimeBooked,
  isTimeRangeAvailable,
  getHourFromTime,
  selectedPricing,
  setSelectedPricing,
  business
}: BookingOptionsProps) {
  const router = useRouter();
  const params = useParams();
  const businessId = params.id as string;

  const handleContinue = () => {
    if (!selectedDate) return;

    const queryParams = new URLSearchParams({
      date: selectedDate.toISOString(),
      pricingType,
    });

    if (pricingType === 'hourly' && selectedTime.from && selectedTime.to) {
      queryParams.set('from', selectedTime.from);
      queryParams.set('to', selectedTime.to);
    } else if (pricingType === 'fixed' && selectedPricing) {
      queryParams.set('price', String(selectedPricing));
    }

    router.push(`/book/${businessId}/confirm?${queryParams.toString()}`);
  };
  return (
    <div className="space-y-4 bg-white p-6  border-0">
      {selectedDate ? (
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <CalendarDays className="h-4 w-4 text-emerald-600" />
            <span className="font-medium">{selectedDate?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="font-medium">Options</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant={pricingType === 'hourly' ? 'default' : 'outline'}
                  onClick={() => setPricingType('hourly')}
                >
                  Per Hour
                </Button>
                <Button
                  size="sm"
                  variant={pricingType === 'fixed' ? 'default' : 'outline'}
                  onClick={() => setPricingType('fixed')}
                >
                  Fixed
                </Button>
                <Button
                  size="sm"
                  variant={pricingType === 'appointment' ? 'default' : 'outline'}
                  onClick={() => setPricingType('appointment')}
                >
                  Appointment
                </Button>
              </div>
            </div>

            {pricingType === 'hourly' && (
              <PerHourComponent
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                generateTimeOptions={generateTimeOptions}
                isTimeBooked={isTimeBooked}
                getHourFromTime={getHourFromTime}
                pricing={business.pricing}
                isTimeRangeAvailable={isTimeRangeAvailable}
              />
            )}

            {pricingType === 'fixed' && (
              <FixedRateComponent
                selectedPricing={selectedPricing}
                setSelectedPricing={setSelectedPricing}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                generateTimeOptions={generateTimeOptions}
                isTimeBooked={isTimeBooked}
                pricing={business.pricing}
              />
            )}

            {pricingType === 'appointment' && (
              <AppointmentComponent pricing={business.pricing} />
            )}
          </div>

          <Button
            onClick={handleContinue}
            className="w-full bg-emerald-600 hover:bg-emerald-700"
            disabled={(
              (pricingType === 'hourly' && (!selectedTime.from || !selectedTime.to || selectedTime.from === selectedTime.to)) ||
              (pricingType === 'fixed' && !selectedPricing)
            )}
          >
            Continue to Book
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
          <div className="text-center">
            <CalendarDays className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Choose a date</p>
          </div>
        </div>
      )}
    </div>
  )
}
