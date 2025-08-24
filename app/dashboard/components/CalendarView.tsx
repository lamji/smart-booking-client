'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import useViewModel from '../useViewModel';

export default function CalendarView() {
  const { data: { serviceConfig } } = useViewModel();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Booking Calendar</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Month
            </Button>
            <Button variant="ghost" size="sm">
              Week
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="font-medium">August 2025</span>
            <Button variant="ghost" size="sm">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Today</Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-6">
            <span className="text-sm font-medium text-gray-700">Status:</span>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Confirmed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Pending</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Cancelled</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            {serviceConfig.showPricing && (
              <span className="font-medium">
                ${serviceConfig.pricePerSlot} per {serviceConfig.serviceName.toLowerCase()}
              </span>
            )}
            {serviceConfig.showAvailability && (
              <span>
                {serviceConfig.availableUnits} {serviceConfig.unitType} available
              </span>
            )}
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="bg-gray-50 p-3 text-center">
              <span className="text-sm font-medium text-gray-700">{day}</span>
            </div>
          ))}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
            <div key={date} className="bg-white p-3 h-24 border-r border-b border-gray-100 relative">
              <span className="text-sm text-gray-900">{date}</span>
              {(date === 15 || date === 22 || date === 28) && (
                <div className="mt-1 space-y-1">
                  <div className="text-xs bg-green-100 text-green-800 px-1 py-0.5 rounded">
                    {serviceConfig.businessType === "car-rental" ? "Booked" : "2 slots"}
                  </div>
                  {serviceConfig.showPricing && (
                    <div className="text-xs text-gray-600">${serviceConfig.pricePerSlot}</div>
                  )}
                </div>
              )}
              {(date === 18 || date === 25) && (
                <div className="mt-1 space-y-1">
                  <div className="text-xs bg-yellow-100 text-yellow-800 px-1 py-0.5 rounded">
                    {serviceConfig.businessType === "car-rental" ? "Reserved" : "1 slot"}
                  </div>
                  {serviceConfig.showAvailability && (
                    <div className="text-xs text-gray-600">{serviceConfig.availableUnits - 1} left</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
