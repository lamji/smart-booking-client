import React from 'react'
import { Card, CardContent } from "@/components/ui/card"

interface AppointmentProps {
  pricing: {
    appointment: number
  }
}

export default function AppointmentComponent({ pricing }: AppointmentProps) {
  return (
    <Card className="bg-emerald-50 border-emerald-100">
      <CardContent className="pt-4">
        <h4 className="font-medium">Full Service Package</h4>
        <p className="text-sm text-gray-600 mt-1">Includes complete appointment slot</p>
        <p className="text-lg font-semibold text-emerald-600 mt-2">{pricing.appointment} PHP</p>
      </CardContent>
    </Card>
  )
}
