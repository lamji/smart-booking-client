'use client'

import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Clock, Tag, User, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import StepIndicator from '@/components/step-indicator';
import { sendOtp, verifyOtp } from '@/lib/mock-otp';
import { submitBooking } from '@/lib/mock-booking';
import { toast } from '@/hooks/use-toast';

// Mock data - in a real app, you'd fetch this or pass it differently
const businessData = {
  "demo-salon": {
    id: "demo-salon",
    name: "Demo Salon",
    serviceType: "salon",
    address: "123 Beauty Street, City Center",
    pricing: {
        fixed: [
            { hours: 4, price: 2000, label: 'Half Day Access' },
            { hours: 8, price: 3500, label: 'Full Day Access' },
        ]
    }
  },
  "24hour-gym": {
    id: "24hour-gym",
    name: "24/7 Fitness Center",
    serviceType: "car-rental",
    address: "456 Fitness Avenue",
    pricing: {
        hourly: 150,
        fixed: [
            { hours: 4, price: 500, label: 'Half Day Pass' },
            { hours: 8, price: 800, label: 'Full Day Pass' },
        ]
    }
  },
};

const STEPS = [
  { title: 'Review', description: 'Review booking details' },
  { title: 'Email', description: 'Verify your email' },
  { title: 'OTP', description: 'Enter verification code' },
  { title: 'Details', description: 'Complete your information' }
];

export default function BookingConfirmationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    contactNumber: '',
    address: '',
    licenceNumber: ''
  });
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const businessId = params.id as string;
  const business = businessData[businessId as keyof typeof businessData] || businessData["24hour-gym"];

  const selectedDate = searchParams.get('date');
  const pricingType = searchParams.get('pricingType');
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const price = searchParams.get('price');

  const getPriceDetails = () => {
    if (!business) return { amount: 0, label: 'N/A' };

    if (pricingType === 'hourly' && from && to && 'hourly' in business.pricing) {
        const start = new Date(`1970-01-01T${from?.replace(' ', '')}`);
        const end = new Date(`1970-01-01T${to?.replace(' ', '')}`);
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        const hourlyRate = (business.pricing as { hourly: number }).hourly;
        return { amount: hourlyRate * hours, label: `Hourly (${hours}hr)` };
    }
    if (pricingType === 'fixed' && price) {
        const fixedOption = business.pricing.fixed.find(p => p.price === Number(price));
        return { amount: fixedOption?.price, label: fixedOption?.label };
    }
    return { amount: 0, label: 'N/A' };
  }

  const priceDetails = getPriceDetails();

  if (!business) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="text-center">
          <div className="mb-4 text-gray-600">Business not found</div>
          <Button variant="link" size="sm" onClick={() => router.back()} className="px-0 inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
      </div>
    );
  }

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    return phone === '9206502183';
  };

  const handleNext = async () => {
    if (currentStep === 1 && !otpSent) {
      if (!validateEmail(email)) {
        setErrors({ email: 'Please enter a valid email address' });
        return;
      }
      setIsLoading(true);
      try {
        await sendOtp(email);
        setOtpSent(true);
        setCurrentStep(currentStep + 1);
        toast({
          title: 'Verification code sent',
          description: 'Please check your email for the verification code',
        });
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to send verification code',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (currentStep === 2) {
      setIsLoading(true);
      try {
        const isValid = await verifyOtp(otp);
        if (!isValid) {
          setErrors({ otp: 'Invalid verification code' });
          setIsLoading(false);
          return;
        }
        setCurrentStep(currentStep + 1);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to verify code',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (currentStep === 3) {
      const newErrors: Record<string, string> = {};
      if (!customerInfo.fullName) newErrors.fullName = 'Full name is required';
      if (!customerInfo.contactNumber) {
        newErrors.contactNumber = 'Contact number is required';
      } else if (!validatePhone(customerInfo.contactNumber)) {
        newErrors.contactNumber = 'Please enter a valid contact number';
      }
      if (!customerInfo.address) newErrors.address = 'Address is required';

      if (business.serviceType === 'car-rental' && !customerInfo.licenceNumber) {
        newErrors.licenceNumber = 'License number is required for car rentals';
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      router.back();
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Review
        return (
          <Card>
            <CardHeader>
              <CardTitle>Review Your Booking</CardTitle>
              <CardDescription>Review details for {business.name}</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              {selectedDate && <div className='flex items-center'><Calendar className='w-4 h-4 mr-2 text-gray-600'/> {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>}
              {from && to && <div className='flex items-center'><Clock className='w-4 h-4 mr-2 text-gray-600'/> {from} - {to}</div>}
              {priceDetails.amount && priceDetails.amount > 0 && <div className='flex items-center'><Tag className='w-4 h-4 mr-2 text-gray-600'/> {priceDetails.label} - <span className='font-semibold ml-1'>{priceDetails.amount} PHP</span></div>}
            </CardContent>
          </Card>
        );
      case 1: // Email
        return (
          <Card>
            <CardHeader>
              <CardTitle>Verify Your Email</CardTitle>
              <CardDescription>We'll send you a verification code</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div>
                <Label htmlFor='email'>Email Address</Label>
                <Input 
                  id='email' 
                  type='email' 
                  placeholder='juan@example.com'
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({});
                  }}
                  error={errors.email}
                  className='border-1'
                />
                {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
              </div>
            </CardContent>
          </Card>
        );
      case 2: // OTP
        return (
          <Card>
            <CardHeader>
              <CardTitle>Enter Verification Code</CardTitle>
              <CardDescription>Enter the code sent to {email}</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div>
                <Label htmlFor='otp'>Verification Code</Label>
                <Input 
                  id='otp' 
                  placeholder='Enter 6-digit code'
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                    setErrors({});
                  }}
                  maxLength={6}
                  error={errors.otp}
                  
                />
                {errors.otp && <div className="text-red-500 text-sm mt-1">{errors.otp}</div>}
              </div>
            </CardContent>
          </Card>
        );
      case 3: // Details
        return (
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Information</CardTitle>
              <CardDescription>Please provide your details</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div>
                <Label htmlFor='fullName'>Full Name</Label>
                <Input 
                  id='fullName' 
                  placeholder='Juan Dela Cruz'
                  value={customerInfo.fullName}
                  onChange={(e) => {
                    setCustomerInfo({...customerInfo, fullName: e.target.value});
                    setErrors({});
                  }}
                  error={errors.fullName}
                />
                {errors.fullName && <div className="text-red-500 text-sm mt-1">{errors.fullName}</div>}
              </div>
              <div>
                <Label htmlFor='contactNumber'>Contact Number</Label>
                <div className="flex items-center">
                  <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                    +63
                  </span>
                  <Input 
                    id='contactNumber' 
                    placeholder='920 650 2183'
                    value={customerInfo.contactNumber}
                    className='rounded-l-none'
                    onChange={(e) => {
                      setCustomerInfo({...customerInfo, contactNumber: e.target.value});
                      setErrors({});
                    }}
                    error={errors.contactNumber}
                  />
                </div>
                {errors.contactNumber && <div className="text-red-500 text-sm mt-1">{errors.contactNumber}</div>}
              </div>
              <div>
                <Label htmlFor='licenceNumber'>
                  License Number {business.serviceType !== 'car-rental' && '(Optional)'}
                </Label>
                <Input 
                  id='licenceNumber' 
                  placeholder='Enter license number'
                  value={customerInfo.licenceNumber}
                  onChange={(e) => {
                    setCustomerInfo({...customerInfo, licenceNumber: e.target.value});
                    setErrors({});
                  }}
                  error={errors.licenceNumber}
                />
                {errors.licenceNumber && <div className="text-red-500 text-sm mt-1">{errors.licenceNumber}</div>}
              </div>
              <div>
                <Label htmlFor='address'>Address</Label>
                <Input 
                  id='address' 
                  placeholder='Complete Address'
                  value={customerInfo.address}
                  onChange={(e) => {
                    setCustomerInfo({...customerInfo, address: e.target.value});
                    setErrors({});
                  }}
                  error={errors.address}
                />
                {errors.address && <div className="text-red-500 text-sm mt-1">{errors.address}</div>}
              </div>
              <div>
                <Label htmlFor='licenceNumber'>
                  License Number {business.serviceType !== 'car-rental' && '(Optional)'}
                </Label>
                <Input 
                  id='licenceNumber' 
                  placeholder='Enter license number'
                  value={customerInfo.licenceNumber}
                  onChange={(e) => setCustomerInfo({...customerInfo, licenceNumber: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <StepIndicator currentStep={currentStep} steps={STEPS} />

        <div className="space-y-6">
          {renderStepContent()}

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {currentStep === 0 ? 'Back' : 'Previous'}
            </Button>

            {currentStep < STEPS.length - 1 ? (
              <Button
                onClick={handleNext}
                className="bg-emerald-600 hover:bg-emerald-700 flex items-center"
                disabled={(
                  (currentStep === 1 && !email) ||
                  (currentStep === 2 && !otp) ||
                  (currentStep === 3 && (!customerInfo.fullName || !customerInfo.contactNumber || !customerInfo.address))
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {currentStep === 1 ? 'Sending Code' : 'Verifying'}
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={async () => {
                  setIsSubmitting(true);
                  try {
                    const result = await submitBooking({
                      businessId: business.id,
                      date: selectedDate || '',
                      pricingType: pricingType || '',
                      from: from || undefined,
                      to: to || undefined,
                      price: price || undefined,
                      customerInfo,
                      email
                    });
                    
                    if (result.success) {
                      toast({
                        title: 'Booking Confirmed!',
                        description: `Your booking ID is ${result.bookingId}`,
                      });
                      router.push('/');
                    }
                  } catch (error) {
                    toast({
                      title: 'Error',
                      description: 'Failed to submit booking. Please try again.',
                      variant: 'destructive',
                    });
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={!customerInfo.fullName || !customerInfo.contactNumber || !customerInfo.address || (business.serviceType === 'car-rental' && !customerInfo.licenceNumber)}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Confirming Booking
                  </>
                ) : (
                  'Confirm & Book'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
