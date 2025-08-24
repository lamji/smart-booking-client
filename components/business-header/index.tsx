import React from 'react'
import { Star, MapPin, Phone, Mail } from "lucide-react"

interface BusinessHeaderProps {
  business: {
    name: string
    rating: number
    reviews: number
    address: string
    phone: string
    email: string
  }
}

export default function BusinessHeader({ business }: BusinessHeaderProps) {
  return (
    <div className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{business.name}</h1>
              <div className="flex items-center space-x-4 mt-1">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{business.rating}</span>
                  <span className="text-sm text-gray-500">({business.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span>{business.address}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>{business.phone}</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-600 mt-1">
              <Mail className="h-4 w-4" />
              <span>{business.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
