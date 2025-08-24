import React from 'react'
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, getDay } from "date-fns"

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  getBookingForDate: (date: Date | null) => any;
  isFullyBooked: (date: Date) => boolean;
  hasAnyBooking: (date: Date) => boolean;
  isPastDate: (date: Date) => boolean;
  getAvailableSlots: (date: Date) => number;
  isDateBlocked: (date: Date) => boolean;
  getBlockedTimes: (date: Date) => string[];
}

export default function Calendar({
  selectedDate,
  onDateSelect,
  getBookingForDate,
  isFullyBooked,
  hasAnyBooking,
  isPastDate,
  getAvailableSlots,
  isDateBlocked,
  getBlockedTimes
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date())
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startingDayIndex = getDay(monthStart)
  const emptyDays = Array(startingDayIndex).fill(null)

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  return (
    <div className="lg:col-span-2 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{format(currentMonth, 'MMMM yyyy')}</h3>
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="py-2 text-center bg-gray-50 rounded-md font-medium text-gray-600">
            {day}
          </div>
        ))}
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="h-20" />
        ))}
        {calendarDays.map((date) => {
          const isSelected = selectedDate ? isSameMonth(selectedDate, date) && selectedDate.getDate() === date.getDate() : false
          const isToday = isSameMonth(new Date(), date) && new Date().getDate() === date.getDate()
          const fullyBooked = isFullyBooked(date)
          const hasBooking = hasAnyBooking(date)
          const isPast = isPastDate(date)

          return (
            <button
              key={date.toISOString()}
              onClick={() => !isPast && !fullyBooked && !isDateBlocked(date) && onDateSelect(date)}
              disabled={isPast || isDateBlocked(date)}
              className={cn(
                "relative flex h-20 w-full items-start justify-start p-2 rounded-none text-sm font-medium transition-all m-0 border border-gray-200",
                isPast && "text-gray-400 cursor-not-allowed bg-gray-50/80",
                isDateBlocked(date) && "bg-[#A94438] text-white cursor-not-allowed border-dashed border-[#A94438]",
                !isDateBlocked(date) && fullyBooked && "bg-red-100 text-red-600 cursor-not-allowed",
                !isPast && !isSelected && !isToday && !fullyBooked && !hasBooking && !isDateBlocked(date) && "hover:bg-emerald-50 hover:text-emerald-600 text-gray-700",
                isSelected && !isDateBlocked(date) && "bg-emerald-600 text-white shadow-lg",
                isToday && !isSelected && !isPast && !fullyBooked && !isDateBlocked(date) && "bg-emerald-100 text-emerald-700 font-semibold",
                hasBooking && !fullyBooked && !isSelected && !isToday && !isPast && !isDateBlocked(date) && "bg-orange-100 text-orange-600"
              )}
            >
              <div className="w-full h-full flex flex-col items-start p-1">
                <span className="text-sm font-medium">{date.getDate()}</span>
                <div className="mt-auto w-full text-left">
                    {isDateBlocked(date) ? (
                      <span className="text-[10px] text-white/90 font-medium px-1.5 py-0.5 rounded inline-flex items-center gap-1"><Lock className="w-3 h-3" /> Closed</span>
                    ) : fullyBooked ? (
                      <span className="text-[10px] text-red-500 font-medium bg-white px-1.5 py-0.5 rounded">Fully Booked</span>
                    ) : (
                      <span className="text-[10px] text-gray-600 font-medium bg-white px-1.5 py-0.5 rounded">
                        {getAvailableSlots(date)} slot{getAvailableSlots(date) !== 1 ? 's' : ''} left
                      </span>
                    )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
