"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Clock, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]

const sampleBookings = [
  { date: 20, time: "10:00 AM" },
  { date: 22, time: "2:00 PM" },
  { date: 25, time: "11:00 AM" },
  { date: 28, time: "3:00 PM" },
]

export function DemoCalendar() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [currentMonth] = useState("January 2025")

  // Generate calendar days (simplified for demo)
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const today = new Date().getDate()
  const currentYear = new Date().getFullYear()
  const currentMonthNum = new Date().getMonth()

  // For demo purposes, let's assume we're in January 2025
  const demoToday = 18

  const getBookingForDate = (date: number) => {
    return sampleBookings.find((booking) => booking.date === date)
  }

  const isBooked = (date: number) => {
    return sampleBookings.some((booking) => booking.date === date)
  }

  const isPastDate = (date: number) => {
    return date < demoToday
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50">
        <CardHeader className="pb-8 px-8 pt-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Interactive Demo Calendar
              </CardTitle>
              <p className="text-gray-600 text-base">
                Click on any available date to see time slots and book an appointment
              </p>
            </div>
            <Badge
              variant="secondary"
              className="bg-blue-50 text-blue-700 border-blue-200 px-4 py-2 text-sm font-medium"
            >
              Live Demo
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">{currentMonth}</h3>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-gray-100 rounded-lg">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-gray-100 rounded-lg">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-500 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="py-3">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day) => {
                    const booking = getBookingForDate(day)
                    const isSelected = selectedDate === day
                    const isToday = day === demoToday
                    const hasBooking = isBooked(day)
                    const isPast = isPastDate(day)

                    return (
                      <button
                        key={day}
                        onClick={() => !isPast && setSelectedDate(day)}
                        disabled={isPast}
                        className={cn(
                          "relative flex h-12 w-12 items-center justify-center rounded-xl text-sm font-medium transition-all duration-200",
                          isPast && "text-gray-300 cursor-not-allowed bg-gray-50",
                          !isPast && !isSelected && !isToday && "hover:bg-blue-50 hover:text-blue-600 text-gray-700",
                          isSelected && !isPast && "bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105",
                          isToday && !isSelected && !isPast && "bg-blue-100 text-blue-700 font-semibold",
                          hasBooking && !isSelected && !isToday && !isPast && "bg-orange-50 text-orange-600",
                        )}
                      >
                        {day}
                        {hasBooking && !isPast && (
                          <div
                            className={cn(
                              "absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full",
                              isSelected ? "bg-white" : "bg-orange-500",
                            )}
                          ></div>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {selectedDate ? (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <CalendarDays className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">January {selectedDate}, 2025</h4>
                      <p className="text-sm text-gray-500">Select your preferred time</p>
                    </div>
                  </div>

                  {getBookingForDate(selectedDate) ? (
                    <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100/50">
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          <Badge className="bg-orange-100 text-orange-700 border-orange-200">Already Booked</Badge>
                          <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                            <Clock className="h-4 w-4 text-orange-600" />
                            <span className="font-medium text-gray-900">{getBookingForDate(selectedDate)?.time}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-6">
                      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-700 mb-4">Available time slots:</p>
                        <div className="grid grid-cols-1 gap-2">
                          {timeSlots.map((time) => (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "ghost"}
                              size="sm"
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                "justify-start text-sm h-11 rounded-lg transition-all duration-200",
                                selectedTime === time
                                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                                  : "hover:bg-blue-50 hover:text-blue-600 text-gray-700",
                              )}
                            >
                              <Clock className="mr-3 h-4 w-4" />
                              {time}
                            </Button>
                          ))}
                        </div>
                      </div>
                      {selectedTime && (
                        <Button className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-xl shadow-lg shadow-blue-600/25 transition-all duration-200">
                          Book {selectedTime} Appointment
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 bg-gray-100 rounded-2xl mb-4">
                    <CalendarDays className="h-8 w-8 text-gray-400" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">Select a Date</h4>
                  <p className="text-sm text-gray-500">Choose an available date to view time slots</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
