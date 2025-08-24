'use client'

import { useState, use } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import BusinessHeader from "@/components/business-header"
import Calendar from "@/components/calendar"
import BookingOptions from "@/components/booking-options"
import TrackBooking from '@/components/track-booking'


// Sample business data - in real app this would come from API based on ID
// Helper function to generate time slots

interface BookedSlot {
  date: Date;
  from: string;
  to: string;
}

interface BlockedTime {
  date: Date;
  time: string[];
}

interface BusinessHours {
  start: number;
  end: number;
  is24Hour: boolean;
  openDays: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
  };
}

interface Business {
  id: string
  type: string;
  name: string;
  description: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  email: string;
  businessHours: BusinessHours;
  maxBookingsPerDay: number;
  bookedSlots: Array<BookedSlot>;
  blockedDates: Array<BlockedTime>;
  pricing: {
    hourly: number;
    fixed: Array<{
      hours: number;
      price: number;
      label: string;
    }>;
    appointment: number;
  }
}


const businessData: Record<string, Business> = {
  "demo-salon": {
    id: "demo-salon",
    type: "rental",
    name: "Demo Salon",
    description: "Professional beauty and wellness services",
    rating: 4.8,
    reviews: 127,
    address: "123 Beauty Street, City Center",
    phone: "+1 (555) 123-4567",
    email: "hello@demosalon.com",
    businessHours: {
      start: 9, // 9 AM
      end: 17,  // 5 PM
      is24Hour: false,
      openDays: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: true,
        sunday: false
      }
    },
    maxBookingsPerDay: 2,
    bookedSlots: [
      { date: new Date(2025, 0, 20), from: '9:00 AM', to: '12:00 PM' },
      { date: new Date(2025, 0, 20), from: '1:00 PM', to: '5:00 PM' },
      { date: new Date(2025, 0, 22), from: '2:00 PM', to: '3:00 PM' },
      { date: new Date(2025, 0, 25), from: '11:00 AM', to: '12:00 PM' },
      { date: new Date(2025, 0, 28), from: '3:00 PM', to: '4:00 PM' },
    ],
    blockedDates: [
      {
        date: new Date(2025, 7, 19), // August 19, 2025
        time: ['9:00 AM to 10:00 AM', '4:00 PM to 5:00 PM']
      },
      {
        date: new Date(2025, 7, 20), // August 20, 2025
        time: ['whole day']
      }
    ],
    pricing: {
      hourly: 1000,
      fixed: [
        { hours: 12, price: 1000, label: '12 hours' },
        { hours: 24, price: 1500, label: '24 hours' }
      ],
      appointment: 2500
    }
  },
  "24hour-gym": {
    id: "24hour-gym",
    type: "rental",
    name: "24/7 Fitness Center",
    description: "Full-service gym open 24 hours",
    rating: 4.6,
    reviews: 89,
    address: "456 Fitness Avenue",
    maxBookingsPerDay: 3,
    blockedDates: [
      {
        date: new Date(2025, 7, 26), // August 19, 2025
        time: ['9:00 AM to 10:00 AM', '4:00 PM to 5:00 PM']
      },
      {
        date: new Date(2025, 7, 20), // August 20, 2025
        time: ['whole day']
      }
    ],
    phone: "+1 (555) 987-6543",
    email: "info@247fitness.com",
    businessHours: {
      start: 6,  // 12 AM
      end: 17,  // 12 AM next day
      is24Hour: false,
      openDays: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: true,
        sunday: false  // Closed on Sundays
      }
    },
    bookedSlots: [
      // Partially booked days
      { date: new Date(2025, 7, 22), from: "2:00 PM", to: "3:00 PM" },  // August 22, 2025
      { date: new Date(2025, 7, 25), from: "11:00 AM", to: "12:00 PM" }, // August 25, 2025
      { date: new Date(2025, 7, 28), from: "3:00 PM", to: "4:00 PM" },  // August 28, 2025
      
      // Fully booked day (2+ bookings)
      { date: new Date(2025, 7, 30), from: "9:00 AM", to: "10:00 AM" }, // August 15, 2025
      { date: new Date(2025, 7, 30), from: "2:00 PM", to: "3:00 PM" },  // August 15, 2025
      { date: new Date(2025, 7, 30), from: "4:00 PM", to: "5:00 PM" },  // August 15, 2025
    ],
    pricing: {
      hourly: 1000,
      fixed: [
        { hours: 12, price: 1000, label: '12 hours' },
        { hours: 24, price: 1500, label: '24 hours' }
      ],
      appointment: 2500
    }
  },
}

const createBookingHelpers = (business: Business) => {
  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  };

  const isDateBlocked = (date: Date) => {
    const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;
    const dayName = dayNames[dayOfWeek];
    
    // Check if business is closed on this day
    if (!business.businessHours.openDays[dayName]) {
      return true;
    }
    
    // Check if there's a blocked date
    const blockedDate = business.blockedDates.find(blocked => 
      isSameDay(new Date(blocked.date), date)
    );
    
    return blockedDate?.time.includes('whole day') || false;
  };

  const getBlockedTimes = (date: Date) => {
    const blockedDate = business.blockedDates.find(blocked => 
      isSameDay(new Date(blocked.date), date)
    );
    return blockedDate?.time || [];
  };

  const isFullyBooked = (date: Date) => {
    const bookings = business.bookedSlots.filter(slot => 
      isSameDay(new Date(slot.date), date)
    );
    return bookings.length >= business.maxBookingsPerDay;
  };

  const hasAnyBooking = (date: Date) => {
    if (isDateBlocked(date)) return true;
    return business.bookedSlots.some(slot =>
      isSameDay(new Date(slot.date), date)
    );
  };

  const getAvailableSlots = (date: Date) => {
    if (isDateBlocked(date)) return 0;
    
    const bookings = business.bookedSlots.filter(slot =>
      isSameDay(new Date(slot.date), date)
    );
    return business.maxBookingsPerDay - bookings.length;
  };

  return { isFullyBooked, hasAnyBooking, getAvailableSlots, isDateBlocked, getBlockedTimes }
}

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const businessId = use(params).id;
  const business = businessData[businessId as keyof typeof businessData] || businessData["24hour-gym"];
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedTime, setSelectedTime] = useState<{from: string, to: string}>({from: '', to: ''});
  const [selectedPricing, setSelectedPricing] = useState<number | null>(null);
  const [pricingType, setPricingType] = useState<'hourly' | 'fixed' | 'appointment'>('hourly');

  const generateTimeOptions = () => {
    const times: string[] = [];
    for (let i = business.businessHours.start; i < business.businessHours.end; i++) {
      const hour = i % 12 || 12;
      const period = i < 12 ? 'AM' : 'PM';
      times.push(`${hour}:00 ${period}`);
    }
    return times;
  };

  const isTimeBooked = (time: string): boolean => {
    if (!selectedDate) return false;
    
    // Get the helpers
    const helpers = createBookingHelpers(business);
    
    // Check if the time is within any blocked time slots for the selected date
    const blockedTimes = helpers.getBlockedTimes(selectedDate);
    if (blockedTimes.some((blockedTime: string) => {
      if (blockedTime === 'whole day') return true;
      const [blockedFrom, blockedTo] = blockedTime.split(' to ');
      const timeHour = getHourFromTime(time);
      const blockedFromHour = getHourFromTime(blockedFrom);
      const blockedToHour = getHourFromTime(blockedTo);
      return timeHour >= blockedFromHour && timeHour < blockedToHour;
    })) {
      return true;
    }

    // Check if the time is within any booked slots for the selected date
    return business.bookedSlots.some(slot => {
      const slotDate = new Date(slot.date);
      if (slotDate.getDate() !== selectedDate.getDate() || 
          slotDate.getMonth() !== selectedDate.getMonth() ||
          slotDate.getFullYear() !== selectedDate.getFullYear()) {
        return false;
      }
      const fromHour = getHourFromTime(slot.from);
      const toHour = getHourFromTime(slot.to);
      const timeHour = getHourFromTime(time);
      return timeHour >= fromHour && timeHour < toHour;
    });
  };

  const isTimeRangeAvailable = (from: string, to: string): boolean => {
    if (!selectedDate) return false;
    const fromHour = getHourFromTime(from);
    const toHour = getHourFromTime(to);

    for (let i = fromHour; i < toHour; i++) {
      const timeToCheck = `${i % 12 === 0 ? 12 : i % 12}:00 ${i < 12 || i === 24 ? 'AM' : 'PM'}`;
      if (isTimeBooked(timeToCheck)) {
        return false;
      }
    }
    return true;
  };

  const getBookingForDate = (date: Date | null): BookedSlot | null => {
    if (!date) return null;
    const booking = business.bookedSlots.find((booking) => booking.date.toDateString() === date.toDateString());
    return booking || null;
  };

  const getHourFromTime = (timeStr: string): number => {
    const [hour, period] = timeStr.split(' ');
    const [hourNum] = hour.split(':').map(Number);
    if (period === 'PM' && hourNum !== 12) return hourNum + 12;
    if (period === 'AM' && hourNum === 12) return 0;
    return hourNum;
  };


  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime({from: '', to: ''});
    setSelectedPricing(null);
    setPricingType('hourly');
  };

  return (
    <div className="min-h-screen max-w-6xl mx-auto ">
      <BusinessHeader business={business} />
      <TrackBooking />
      <div className="px-0 py-0">
          <div className="">
            <Card className="shadow-none border-0 bg-transparent">
              <CardHeader>
            
              </CardHeader>
              <CardContent className="px-0">
                <div className="grid lg:grid-cols-3 gap-0">
                  <Calendar
                    selectedDate={selectedDate}
                    onDateSelect={handleDateSelect}
                    getBookingForDate={getBookingForDate}
                    isFullyBooked={(date) => {
                      const helpers = createBookingHelpers(business);
                      return helpers.isFullyBooked(date);
                    }}
                    hasAnyBooking={(date) => {
                      const helpers = createBookingHelpers(business);
                      return helpers.hasAnyBooking(date);
                    }}
                    isPastDate={(date) => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      return date < today;
                    }}
                    getAvailableSlots={(date) => {
                      const helpers = createBookingHelpers(business);
                      return helpers.getAvailableSlots(date);
                    }}
                    isDateBlocked={(date) => {
                      const helpers = createBookingHelpers(business);
                      return helpers.isDateBlocked(date);
                    }}
                    getBlockedTimes={(date) => {
                      const helpers = createBookingHelpers(business);
                      return helpers.getBlockedTimes(date);
                    }}
                  />

                  <BookingOptions
                    selectedDate={selectedDate}
                    pricingType={pricingType}
                    setPricingType={setPricingType}
                    selectedTime={selectedTime}
                    setSelectedTime={setSelectedTime}
                    generateTimeOptions={generateTimeOptions}
                    isTimeBooked={isTimeBooked}
                    isTimeRangeAvailable={isTimeRangeAvailable}
                    getHourFromTime={getHourFromTime}
                    selectedPricing={selectedPricing}
                    setSelectedPricing={setSelectedPricing}
                    business={business}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
      </div>
    </div>
  )
}
