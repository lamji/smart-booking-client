'use client'

import React, { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Trash2 } from 'lucide-react';

// Mock data with status
const initialBusinessData = {
  "demo-salon": {
    id: "demo-salon",
    name: "Demo Salon",
    address: "123 Beauty Street, City Center",
    bookedSlots: [
      { date: new Date(2025, 0, 20), from: '9:00 AM', to: '12:00 PM', status: 'confirmed' },
      { date: new Date(), from: '2:00 PM', to: '3:00 PM', status: 'confirmed' },
    ],
  },
  "24hour-gym": {
    id: "24hour-gym",
    name: "24/7 Fitness Center",
    address: "456 Fitness Avenue",
    bookedSlots: [
      { date: new Date(2025, 7, 22), from: "2:00 PM", to: "3:00 PM", status: 'confirmed' },
      { date: new Date(2025, 7, 25), from: "11:00 AM", to: "12:00 PM", status: 'confirmed' },
      { date: new Date(2025, 7, 28), from: "3:00 PM", to: "4:00 PM", status: 'cancelled' },
      { date: new Date(2024, 6, 1), from: "9:00 AM", to: "10:00 AM", status: 'confirmed' }, // Past booking
    ],
  },
};

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.bookingId as string;

  const [businessData, setBusinessData] = useState(initialBusinessData);

  const { business, allBookings } = useMemo(() => {
    const parts = bookingId.split('-');
    const businessId = parts.slice(0, -1).join('-');
    const business = businessData[businessId as keyof typeof businessData];
    return { business, allBookings: business?.bookedSlots || [] };
  }, [bookingId, businessData]);

  const handleCancelBooking = (index: number) => {
    if (!business) return;

    const updatedSlots = [...allBookings];
    updatedSlots[index].status = 'cancelled';

    setBusinessData(prevData => ({
      ...prevData,
      [business.id]: {
        ...business,
        bookedSlots: updatedSlots,
      },
    }));
  };

  const sortedBookings = useMemo(() => {
    return [...allBookings].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [allBookings]);

  const getStatus = (booking: { date: Date; status: string; }) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Compare dates only

    if (booking.status === 'cancelled') {
      return { label: 'Cancelled', variant: 'outline' as const };
    }
    if (new Date(booking.date) < now) {
      return { label: 'Completed', variant: 'secondary' as const };
    }
    return { label: 'Upcoming', variant: 'default' as const };
  };

  if (!business) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <p className="text-red-500">Business not found.</p>
        <Button onClick={() => router.back()} className="mt-4">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Button variant="link" size="sm" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <Card className="mb-8 bg-white border-0 shadow-none">
          <CardHeader>
            <CardTitle>{business.name}</CardTitle>
            <CardDescription>{business.address}</CardDescription>
          </CardHeader>
        </Card>

        <h2 className="text-xl font-semibold tracking-tight mb-4">All Bookings</h2>
        <div className="border-0 rounded-md">
          {sortedBookings.length > 0 ? (
            sortedBookings.map((booking, index) => {
              const status = getStatus(booking);
              const isCancellable = status.label === 'Upcoming';

              return (
                <div key={index} className="border-b last:border-b-0 p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <Calendar className={`h-5 w-5 ${status.label === 'Completed' ? 'text-gray-300' : 'text-gray-400'}`} />
                    <div>
                      <p className={`font-medium ${status.label === 'Completed' ? 'text-gray-400' : ''}`}>
                        {new Date(booking.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <p className={`text-sm ${status.label === 'Completed' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {booking.from} - {booking.to}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant={status.variant} className="w-40 flex justify-center p-3">{status.label}</Badge>
                    {isCancellable ? (
                      <Button variant="ghost" size="icon" onClick={() => handleCancelBooking(allBookings.indexOf(booking))}>
                        <Trash2 className="h-5 w-5 text-red-500" />
                      </Button>
                    ) : (
                      <div style={{ width: '40px' }} /> // Placeholder for alignment
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 text-center py-12">No bookings found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
