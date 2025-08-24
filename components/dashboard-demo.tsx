"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  BarChart3,
  Calendar,
  Users,
  Settings,
  Eye,
  Clock,
  Copy,
  Mail,
  Phone,
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react"

interface BusinessHours {
  day: string
  isOpen: boolean
  startTime: string
  endTime: string
  timeSlots: string[]
  slotDuration: number // in minutes
  breakTime: number // break between slots in minutes
}

interface ServiceConfig {
  businessType: string
  serviceName: string
  pricePerSlot: number
  currency: string
  availableUnits: number
  unitType: string
  showPricing: boolean
  showAvailability: boolean
}

const initialBusinessHours: BusinessHours[] = [
  {
    day: "Monday",
    isOpen: true,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Tuesday",
    isOpen: true,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Wednesday",
    isOpen: true,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Thursday",
    isOpen: true,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Friday",
    isOpen: true,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Saturday",
    isOpen: false,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: [],
    slotDuration: 60,
    breakTime: 0,
  },
  {
    day: "Sunday",
    isOpen: false,
    startTime: "09:00",
    endTime: "17:00",
    timeSlots: [],
    slotDuration: 60,
    breakTime: 0,
  },
]

export function DashboardDemo() {
  const [activeTab, setActiveTab] = useState("business-hours")
  const [businessHours, setBusinessHours] = useState<BusinessHours[]>(initialBusinessHours)
  const [activeNavItem, setActiveNavItem] = useState("dashboard")

  const [serviceConfig, setServiceConfig] = useState<ServiceConfig>({
    businessType: "salon",
    serviceName: "Appointment",
    pricePerSlot: 75,
    currency: "USD",
    availableUnits: 3,
    unitType: "staff members",
    showPricing: true,
    showAvailability: true,
  })

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "bookings", label: "Bookings", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const handleDayToggle = (dayIndex: number) => {
    const updated = [...businessHours]
    updated[dayIndex].isOpen = !updated[dayIndex].isOpen

    if (updated[dayIndex].isOpen) {
      updated[dayIndex].timeSlots = generateTimeSlots(
        updated[dayIndex].startTime,
        updated[dayIndex].endTime,
        updated[dayIndex].slotDuration,
        updated[dayIndex].breakTime,
      )
    } else {
      updated[dayIndex].timeSlots = []
    }

    setBusinessHours(updated)
  }

  const handleTimeChange = (dayIndex: number, field: "startTime" | "endTime", value: string) => {
    const updated = [...businessHours]
    updated[dayIndex][field] = value

    if (updated[dayIndex].isOpen) {
      updated[dayIndex].timeSlots = generateTimeSlots(
        updated[dayIndex].startTime,
        updated[dayIndex].endTime,
        updated[dayIndex].slotDuration,
        updated[dayIndex].breakTime,
      )
    }

    setBusinessHours(updated)
  }

  const copyToAll = (dayIndex: number) => {
    const sourceDay = businessHours[dayIndex]
    const updated = businessHours.map((day) => ({
      ...day,
      isOpen: sourceDay.isOpen,
      startTime: sourceDay.startTime,
      endTime: sourceDay.endTime,
      slotDuration: sourceDay.slotDuration,
      breakTime: sourceDay.breakTime,
      timeSlots: sourceDay.isOpen
        ? generateTimeSlots(sourceDay.startTime, sourceDay.endTime, sourceDay.slotDuration, sourceDay.breakTime)
        : [],
    }))
    setBusinessHours(updated)
  }

  const generateTimeSlots = (startTime: string, endTime: string, duration: number, breakTime: number): string[] => {
    const slots: string[] = []
    const start = new Date(`2000-01-01T${startTime}:00`)
    const end = new Date(`2000-01-01T${endTime}:00`)

    const current = new Date(start)

    while (current < end) {
      const timeString = current.toTimeString().slice(0, 5)
      slots.push(timeString)
      current.setMinutes(current.getMinutes() + duration + breakTime)
    }

    return slots
  }

  const handleSlotConfigChange = (dayIndex: number, field: "slotDuration" | "breakTime", value: number) => {
    const updated = [...businessHours]
    updated[dayIndex][field] = value

    if (updated[dayIndex].isOpen) {
      updated[dayIndex].timeSlots = generateTimeSlots(
        updated[dayIndex].startTime,
        updated[dayIndex].endTime,
        updated[dayIndex].slotDuration,
        updated[dayIndex].breakTime,
      )
    }

    setBusinessHours(updated)
  }

  const handleServiceConfigChange = (field: keyof ServiceConfig, value: string | number | boolean) => {
    setServiceConfig((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
            <span className="text-sm text-green-600 font-medium">+12%</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
            <span className="text-sm text-green-600 font-medium">+8%</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
            <span className="text-sm text-red-600 font-medium">-5%</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Confirmed</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
            <span className="text-sm text-green-600 font-medium">+15%</span>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
            <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
              View All
            </Button>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-medium text-gray-900">Michael Chen</h4>
                <p className="text-sm text-gray-600">Massage Therapy</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    1/21/2025
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    14:00
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                <Button size="sm" variant="ghost" className="text-green-600">
                  <span className="sr-only">Confirm</span>✓
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600">
                  <span className="sr-only">Cancel</span>✕
                </Button>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-medium text-gray-900">Sarah Johnson</h4>
                <p className="text-sm text-gray-600">Haircut & Style</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    1/20/2025
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    10:00
                  </span>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCalendar = () => (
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
  )

  const renderBookings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">All Bookings</h2>
          <span className="text-sm text-gray-500">2 of 2 bookings</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input placeholder="Search bookings..." className="pl-10 w-64" />
          </div>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Dates</option>
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
                <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                <Badge variant="outline">Past</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Monday, January 20, 2025</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>sarah@example.com</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>10:00</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+1-555-0123</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm">
                  <span className="font-medium">Service:</span> Haircut & Style
                </p>
                <p className="text-sm">
                  <span className="font-medium">Notes:</span> First time customer
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <h3 className="font-semibold text-gray-900">Michael Chen</h3>
                <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                <Badge variant="outline">Past</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Tuesday, January 21, 2025</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>michael@example.com</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>14:00</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+1-555-0456</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm">
                  <span className="font-medium">Service:</span> Massage Therapy
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderServiceConfig = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Service Configuration</h3>
        <p className="text-sm text-gray-500">Configure your business type, pricing, and availability settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
            <select
              value={serviceConfig.businessType}
              onChange={(e) => handleServiceConfigChange("businessType", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="salon">Salon & Spa</option>
              <option value="car-rental">Car Rental</option>
              <option value="consulting">Consulting</option>
              <option value="fitness">Fitness Training</option>
              <option value="photography">Photography</option>
              <option value="tutoring">Tutoring</option>
              <option value="medical">Medical Practice</option>
              <option value="restaurant">Restaurant</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Name</label>
            <Input
              value={serviceConfig.serviceName}
              onChange={(e) => handleServiceConfigChange("serviceName", e.target.value)}
              placeholder="e.g., Appointment, Rental, Session"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price per Slot</label>
              <Input
                type="number"
                value={serviceConfig.pricePerSlot}
                onChange={(e) => handleServiceConfigChange("pricePerSlot", Number(e.target.value))}
                min="0"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
              <select
                value={serviceConfig.currency}
                onChange={(e) => handleServiceConfigChange("currency", e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD ($)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Units</label>
              <Input
                type="number"
                value={serviceConfig.availableUnits}
                onChange={(e) => handleServiceConfigChange("availableUnits", Number(e.target.value))}
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Unit Type</label>
              <Input
                value={serviceConfig.unitType}
                onChange={(e) => handleServiceConfigChange("unitType", e.target.value)}
                placeholder="e.g., cars, staff members, rooms"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={serviceConfig.showPricing}
                onCheckedChange={(checked) => handleServiceConfigChange("showPricing", checked)}
              />
              <label className="text-sm font-medium text-gray-700">Show pricing on calendar</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={serviceConfig.showAvailability}
                onCheckedChange={(checked) => handleServiceConfigChange("showAvailability", checked)}
              />
              <label className="text-sm font-medium text-gray-700">Show availability on calendar</label>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Preview</h4>
            <div className="text-sm text-blue-800 space-y-1">
              <p>
                Business:{" "}
                {serviceConfig.businessType.charAt(0).toUpperCase() +
                  serviceConfig.businessType.slice(1).replace("-", " ")}
              </p>
              <p>Service: {serviceConfig.serviceName}</p>
              {serviceConfig.showPricing && (
                <p>
                  Price: ${serviceConfig.pricePerSlot} {serviceConfig.currency}
                </p>
              )}
              {serviceConfig.showAvailability && (
                <p>
                  Capacity: {serviceConfig.availableUnits} {serviceConfig.unitType}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderBusinessHours = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Operating Hours</h3>
        <p className="text-sm text-gray-500">Set your available hours and time slot configuration for each day</p>
      </div>

      <div className="space-y-6">
        {businessHours.map((day, index) => (
          <div key={day.day} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-20">
                  <span className="font-medium text-gray-900">{day.day}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox checked={day.isOpen} onCheckedChange={() => handleDayToggle(index)} />
                  <span className="text-sm text-gray-600">{day.isOpen ? "Open" : "Closed"}</span>
                </div>
                {day.isOpen && (
                  <>
                    <Input
                      type="time"
                      value={day.startTime}
                      onChange={(e) => handleTimeChange(index, "startTime", e.target.value)}
                      className="w-32"
                    />
                    <span className="text-sm text-gray-500">to</span>
                    <Input
                      type="time"
                      value={day.endTime}
                      onChange={(e) => handleTimeChange(index, "endTime", e.target.value)}
                      className="w-32"
                    />
                  </>
                )}
              </div>
              {day.isOpen && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToAll(index)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy to all
                </Button>
              )}
            </div>

            {day.isOpen && (
              <div className="ml-24 space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Slot Duration:</label>
                    <select
                      value={day.slotDuration}
                      onChange={(e) => handleSlotConfigChange(index, "slotDuration", Number.parseInt(e.target.value))}
                      className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>1 hour</option>
                      <option value={90}>1.5 hours</option>
                      <option value={120}>2 hours</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Break Time:</label>
                    <select
                      value={day.breakTime}
                      onChange={(e) => handleSlotConfigChange(index, "breakTime", Number.parseInt(e.target.value))}
                      className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                    >
                      <option value={0}>No break</option>
                      <option value={5}>5 minutes</option>
                      <option value={10}>10 minutes</option>
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-gray-600">{day.timeSlots.length} time slots available</p>
                  <div className="flex flex-wrap gap-2">
                    {day.timeSlots.map((slot) => (
                      <Badge key={slot} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                        {slot}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const renderBlockedDates = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">Blocked Dates</h3>
        <p className="text-sm text-gray-500">Set dates when your business is closed</p>
      </div>
      <div className="text-center py-12">
        <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No blocked dates configured</p>
        <Button className="mt-4">Add Blocked Date</Button>
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-7xl mx-auto bg-white min-h-[600px] border border-gray-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Demo Salon & Spa</h1>
            <p className="text-sm text-gray-500">Business Dashboard</p>
          </div>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 min-h-[600px]">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900">Demo Salon & Spa</h1>
            <p className="text-sm text-gray-500">Business Dashboard</p>
          </div>
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNavItem(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeNavItem === item.id
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeNavItem === "dashboard" && renderDashboard()}
          {activeNavItem === "calendar" && renderCalendar()}
          {activeNavItem === "bookings" && renderBookings()}
          {activeNavItem === "settings" && (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex space-x-8 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("service-config")}
                  className={`flex items-center space-x-2 pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "service-config"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Service Configuration</span>
                </button>
                <button
                  onClick={() => setActiveTab("business-hours")}
                  className={`flex items-center space-x-2 pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "business-hours"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>Business Hours</span>
                </button>
                <button
                  onClick={() => setActiveTab("blocked-dates")}
                  className={`flex items-center space-x-2 pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "blocked-dates"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Blocked Dates</span>
                </button>
              </div>

              {/* Service Configuration Content */}
              {activeTab === "service-config" && renderServiceConfig()}

              {/* Business Hours Content */}
              {activeTab === "business-hours" && renderBusinessHours()}

              {/* Blocked Dates Content */}
              {activeTab === "blocked-dates" && renderBlockedDates()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
