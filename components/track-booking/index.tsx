'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function TrackBooking() {
  const [bookingId, setBookingId] = useState('');
  const router = useRouter();

  const handleTrackBooking = () => {
    if (bookingId.trim()) {
      router.push(`/booking/${bookingId.trim()}`);
    }
  };

  return (
    <div className="my-0">
      <Card className='bg-white border-0 shadow-none pt-6 pb-0'>
        <CardHeader>
          <CardTitle>Track Your Booking</CardTitle>
          <CardDescription>Enter your booking ID to view its details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input 
              type="text" 
              placeholder="Booking ID"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              className="border border-gray-300 rounded-md"
            />
            <Button type="button" onClick={handleTrackBooking}>Go</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
