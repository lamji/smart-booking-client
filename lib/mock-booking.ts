export interface BookingData {
  businessId: string;
  date: string;
  pricingType: string;
  from?: string;
  to?: string;
  price?: string;
  customerInfo: {
    fullName: string;
    contactNumber: string;
    address: string;
    licenceNumber?: string;
  };
  email: string;
}

export const submitBooking = async (data: BookingData): Promise<{ success: boolean; bookingId: string }> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // In production, this would be a real API call
  console.log('Booking submitted:', data);
  
  return {
    success: true,
    bookingId: Math.random().toString(36).substring(2, 15),
  };
};
