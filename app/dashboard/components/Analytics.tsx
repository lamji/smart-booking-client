'use client';

import React, { useState } from 'react';
import { format, subDays } from 'date-fns';
import { Calendar as CalendarIcon, Clock, Users, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import ConfirmationModal from '@/components/appointment/ConfirmationModal';
import ReasonModal from '@/components/appointment/ReasonModal';
import { cn } from '@/lib/utils';

// Mock booking type - replace with your actual type
interface Booking {
  id: string;
  name: string;
  service: string;
  date: string;
  time: string; // e.g., "14:00"
  duration: number; // in minutes, e.g., 60
  status: 'Pending' | 'Confirmed' | 'Rescheduled';
  price?: number;
  totalPrice?: number;
  downpayment?: number;
  paymentMethod?: string;
  personStatus?: string; // e.g., 'Blocked', 'Active', 'VIP'
  isCarReturned?: boolean;
  carUnit?: string;
  plateNumber?: string;
}

const initialBookings: Booking[] = [
  {
    id: 'booking-1',
    name: 'Michael Chen',
    service: 'Toyota Camry Rental',
    date: '1/21/2025',
    time: '14:00',
    duration: 1440, // 1 day in minutes
    status: 'Pending',
    price: 80,
    totalPrice: 80,
    downpayment: 20,
    paymentMethod: 'Credit Card',
    personStatus: 'Blocked',
    isCarReturned: false,
    carUnit: 'Toyota Camry',
    plateNumber: 'ABC-1234',
  },
  {
    id: 'booking-2',
    name: 'Sarah Johnson',
    service: 'Haircut & Style',
    date: '1/20/2025',
    time: '10:00',
    duration: 90,
    status: 'Confirmed',
    personStatus: 'Active',
  },
  {
    id: 'booking-3',
    name: 'John Doe',
    service: 'Deep Tissue Massage',
    date: '1/22/2025',
    time: '11:00',
    duration: 60,
    status: 'Rescheduled',
    personStatus: 'Active',
    price: 95,
    totalPrice: 95,
  },
];

export default function Analytics() {
  const businessType = 'car-rental'; // Simulate business type
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filterDate, setFilterDate] = useState<Date | null>(null);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Confirmed' | 'Rescheduled'>('Pending');
  const [isReasonModalOpen, setIsReasonModalOpen] = useState(false);
  const [reasonModalConfig, setReasonModalConfig] = useState<{ title: string; actionLabel: string; onConfirm: (reason: string) => void; } | null>(null);

  const handleConfirmClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  const handleConfirmBooking = (bookingId: string, blockBeforeDuration: number, blockAfterDuration: number) => {
    // Here you would typically update the booking status in your backend or state management
    console.log(`Booking ${bookingId} confirmed.`);
    if (blockBeforeDuration > 0) {
      console.log(`Block ${blockBeforeDuration} minutes before booking.`);
    }
    if (blockAfterDuration > 0) {
      console.log(`Block ${blockAfterDuration} minutes after booking.`);
    }

    // Update the local state to reflect the change
    setBookings(currentBookings =>
      currentBookings.map(b => (b.id === bookingId ? { ...b, status: 'Confirmed' } : b))
    );

    handleCloseModal();
  };

  const handleOpenReasonModal = (booking: Booking, action: 'reschedule' | 'cancel') => {
    setSelectedBooking(booking);
    const config = {
      reschedule: {
        title: 'Reschedule Booking',
        actionLabel: 'Reschedule',
        onConfirm: (reason: string) => handleRescheduleBooking(booking.id, reason),
      },
      cancel: {
        title: 'Cancel Booking',
        actionLabel: 'Cancel Booking',
        onConfirm: (reason: string) => handleCancelBooking(booking.id, reason),
      },
    };
    setReasonModalConfig(config[action]);
    setIsReasonModalOpen(true);
  };

  const handleCloseReasonModal = () => {
    setIsReasonModalOpen(false);
    setSelectedBooking(null);
    setReasonModalConfig(null);
  };

  const handleRescheduleBooking = (bookingId: string, reason: string) => {
    console.log(`Booking ${bookingId} rescheduled. Reason: ${reason}`);
    // Add your reschedule logic here
    handleCloseReasonModal();
  };

  const handleCancelBooking = (bookingId: string, reason: string) => {
    console.log(`Booking ${bookingId} canceled. Reason: ${reason}`);
    setBookings(currentBookings => currentBookings.filter(b => b.id !== bookingId));
    handleCloseReasonModal();
  };

  return (
    <div className="space-y-8 p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4 transition-shadow hover:shadow-lg">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <Users className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4 transition-shadow hover:shadow-lg">
            <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
                <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">This Month</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4 transition-shadow hover:shadow-lg">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4 transition-shadow hover:shadow-lg">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
                <CheckCircle className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">Confirmed</p>
                <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div>
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
            <h3 className="text-xl font-semibold text-gray-900 self-start md:self-center">Recent Bookings</h3>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
          <div className="flex-grow" />
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full md:w-[240px] justify-start text-left font-normal",
                    !filterDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filterDate ? format(filterDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={filterDate || undefined}
                  onSelect={(date) => {
                    setFilterDate(date || null);
                    setIsDatePickerOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {filterDate && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFilterDate(null)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Clear date filter"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {bookings
            .filter(booking => {
              const dateMatch = !filterDate || new Date(booking.date).toDateString() === filterDate?.toDateString();
              const statusMatch = statusFilter === 'All' || booking.status === statusFilter;
              return dateMatch && statusMatch;
            })
            .map(booking => (
              <div key={booking.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-lg">
                <div className="p-4 md:p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-lg text-gray-900 whitespace-nowrap">{booking.name}</h4>
                       
                      </div>
                      <p className="text-sm text-gray-600">{booking.service}</p>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {booking.status === 'Pending' ? (
                        <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      ) : booking.status === 'Confirmed' ? (
                        <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                      ) : (
                        <Badge className="bg-blue-100 text-blue-800">Rescheduled</Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      <div className="flex items-center text-gray-600">
                        <CalendarIcon className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="font-medium text-gray-800">Price:</div>
                      <div className="text-gray-800">{booking.price ? `$${booking.price.toFixed(2)}` : '-'}</div>
                      {businessType === 'car-rental' && (
                        <>
                          <div className="font-medium text-gray-800">Plate No:</div>
                          <div className="text-gray-800">{booking.plateNumber ?? '-'}</div>
                          <div className="font-medium text-gray-800">Returned:</div>
                          <div>
                            <Badge variant={booking.isCarReturned ? 'default' : 'destructive'}>
                              {booking.isCarReturned ? 'Yes' : 'No'}
                            </Badge>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4 mb-4">
                {booking.personStatus && (
                    <Badge className={cn("px-2 py-0.5 text-xs font-medium", booking.personStatus.toLowerCase() === 'blocked' ? 'bg-red-100 text-red-800' : booking.personStatus.toLowerCase() === 'vip' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800')}>{booking.personStatus}</Badge>
                )}
                </div>
                {booking.status === 'Pending' && (
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 border-t border-gray-200 flex items-center justify-end space-x-2">
                    <Button size="sm" variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50 hover:text-black" onClick={() => handleOpenReasonModal(booking, 'reschedule')}>
                      Reschedule
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red" onClick={() => handleOpenReasonModal(booking, 'cancel')}>
                      Cancel
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleConfirmClick(booking)}>
                      Confirm
                    </Button>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmBooking}
        booking={selectedBooking}
      />
      {reasonModalConfig && (
        <ReasonModal
          isOpen={isReasonModalOpen}
          onClose={handleCloseReasonModal}
          onConfirm={reasonModalConfig.onConfirm}
          title={reasonModalConfig.title}
          actionLabel={reasonModalConfig.actionLabel}
        />
      )}
    </div>
  );
}
