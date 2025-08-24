

import * as React from 'react';

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface OpenDays {
  monday: boolean;
  tuesday: boolean;
  wednesday: boolean;
  thursday: boolean;
  friday: boolean;
  saturday: boolean;
  sunday: boolean;
}

export interface BusinessProfile {
  id: string;
  type: string;
  name: string;
  description: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  email: string;
  inventoryEnabled?: boolean;
  businessHours: {
    start: number;
    end: number;
    is24Hour: boolean;
    openDays: OpenDays;
  };
  maxBookingsPerDay: number;
  bookedSlots: { date: Date; from: string; to: string }[];
  blockedDates: { date: Date; time: string[] }[];
  availableCars?: { id: string; name: string; available: boolean }[];
  availableItems?: { id: string; name: string; available: boolean; category?: string }[];
  pricing: {
    hourly: number | '';
    fixed: { hours: number | ''; price: number | ''; label: string }[];
    appointment: number | '';
    enabled: { hourly: boolean; appointment: boolean; fixed: boolean };
  };
}

interface BusinessType {
  value: string;
  label: string;
  description: string;
  isActive: boolean;
}

export interface ServiceConfig {
  businessType: string;
  serviceName: string;
  pricePerSlot: number;
  currency: string;
  availableUnits: number;
  unitType: string;
  showPricing: boolean;
  showAvailability: boolean;
}

const defaultBusinessHours: BusinessHours[] = [
  { day: 'Monday', open: '09:00', close: '17:00', isClosed: false },
  { day: 'Tuesday', open: '09:00', close: '17:00', isClosed: false },
  { day: 'Wednesday', open: '09:00', close: '17:00', isClosed: false },
  { day: 'Thursday', open: '09:00', close: '17:00', isClosed: false },
  { day: 'Friday', open: '09:00', close: '17:00', isClosed: false },
  { day: 'Saturday', open: '10:00', close: '14:00', isClosed: false },
  { day: 'Sunday', open: '09:00', close: '17:00', isClosed: true },
];

export default function useViewModel(initialServiceConfig?: ServiceConfig) {
  const [activeView, setActiveView] = React.useState('dashboard');
  const [businessHours, setBusinessHours] = React.useState<BusinessHours[]>(defaultBusinessHours);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [showPaymentSidebar, setShowPaymentSidebar] = React.useState(false);
  const [reviewOpen, setReviewOpen] = React.useState(false);
  const notificationsRef = React.useRef<HTMLDivElement>(null);
  const paymentSidebarRef = React.useRef<HTMLDivElement>(null);
  const [notifications, setNotifications] = React.useState(
    [
      {
        id: 1,
        type: 'booking',
        title: 'New booking received',
        description: 'John Smith booked a haircut for tomorrow at 2:00 PM',
        time: '2 hours ago',
        read: false
      },
      {
        id: 2,
        type: 'payment',
        title: 'Payment received',
        description: '$35.00 from Jane Doe for Hair Coloring',
        time: '5 hours ago',
        read: false
      },
      {
        id: 3,
        type: 'alert',
        title: 'Schedule change',
        description: 'Your 3:00 PM appointment has been rescheduled to 4:00 PM',
        time: '1 day ago',
        read: true
      }
    ]
  );
  const defaultBusinessProfile: BusinessProfile = {
    id: 'demo-salon',
    type: 'rental',
    name: 'Demo Salon',
    description: 'Professional beauty and wellness services',
    rating: 4.8,
    reviews: 127,
    address: '123 Beauty Street, City Center',
    phone: '+1 (555) 123-4567',
    email: 'hello@demosalon.com',
    inventoryEnabled: true,
    businessHours: {
      start: 9,
      end: 17,
      is24Hour: false,
      openDays: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: true,
        sunday: false,
      },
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
      { date: new Date(2025, 7, 19), time: ['9:00 AM to 10:00 AM', '4:00 PM to 5:00 PM'] },
      { date: new Date(2025, 7, 20), time: ['whole day'] },
    ],
    availableCars: [
      { id: 'car-1', name: 'Toyota Corolla', available: true },
      { id: 'car-2', name: 'Honda Civic', available: true },
      { id: 'car-3', name: 'Ford Focus', available: false },
    ],
    availableItems: [
      { id: 'item-1', name: 'Toyota Corolla', available: true, category: 'vehicle' },
      { id: 'item-2', name: 'Honda Civic', available: true, category: 'vehicle' },
      { id: 'item-3', name: 'Ford Focus', available: false, category: 'vehicle' },
    ],
    pricing: {
      hourly: 1000,
      fixed: [
        { hours: 12, price: 1000, label: '12 hours' },
        { hours: 24, price: 1500, label: '24 hours' },
      ],
      appointment: 2500,
      enabled: { hourly: true, appointment: true, fixed: true },
    },
  };
  const [businessProfile, setBusinessProfile] = React.useState<BusinessProfile>(defaultBusinessProfile);
  const [serviceConfig, setServiceConfig] = React.useState<ServiceConfig>(
    initialServiceConfig || {
      businessType: 'salon',
      serviceName: 'Haircut',
      pricePerSlot: 25.0,
      currency: 'USD',
      availableUnits: 10,
      unitType: 'Slots',
      showPricing: true,
      showAvailability: true,
    }
  );

  const handleServiceConfigChange = (field: keyof ServiceConfig, value: any) => {
    setServiceConfig((prev) => ({ ...prev, [field]: value }));
  };

  const businessTypes: BusinessType[] = [
    { value: 'car-rental', label: 'Car Rental', description: 'Vehicle rental services and bookings', isActive: true },
    { value: 'salon', label: 'Salon & Beauty', description: 'Hair, nails, spa, and beauty services', isActive: true },
    { value: 'clinic', label: 'Medical Clinic', description: 'Doctors, dentists, and healthcare providers', isActive: true },
    { value: 'fitness', label: 'Fitness & Wellness', description: 'Gyms, yoga, and personal training', isActive: true },
    { value: 'restaurant', label: 'Restaurant & Cafe', description: 'Dining reservations and table bookings', isActive: true },
    { value: 'education', label: 'Education & Tutoring', description: 'Classes, courses, and tutoring sessions', isActive: true },
    { value: 'professional', label: 'Professional Services', description: 'Consulting, legal, and business services', isActive: true },
    { value: 'home-services', label: 'Home Services', description: 'Cleaning, repairs, and maintenance', isActive: true },
    { value: 'entertainment', label: 'Entertainment', description: 'Events, shows, and activities', isActive: true },
    { value: 'retail', label: 'Retail & Shopping', description: 'Appointments and personal shopping', isActive: true },
    { value: 'other', label: 'Other', description: 'Custom business type', isActive: true }
  ];

  const handleTimeChange = (
    businessHours: BusinessHours[],
    setBusinessHours: React.Dispatch<React.SetStateAction<BusinessHours[]>>,
    index: number,
    field: 'open' | 'close',
    value: string
  ) => {
    const newHours = [...businessHours];
    newHours[index][field] = value;
    setBusinessHours(newHours);
  };

  const handleToggleClosed = (
    businessHours: BusinessHours[],
    setBusinessHours: React.Dispatch<React.SetStateAction<BusinessHours[]>>,
    index: number
  ) => {
    const newHours = [...businessHours];
    newHours[index].isClosed = !newHours[index].isClosed;
    setBusinessHours(newHours);
  };

  // Close notifications and payment sidebar when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (paymentSidebarRef.current && !paymentSidebarRef.current.contains(event.target as Node)) {
        setShowPaymentSidebar(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationClick = (notification: any) => {
    // Mark as read
    setNotifications(prev => prev.map(n => (n.id === notification.id ? { ...n, read: true } : n)));

    if (notification.type === 'booking') {
      setActiveView('dashboard');
      setShowNotifications(false);
    } else if (notification.type === 'payment') {
      setShowPaymentSidebar(true);
    }
    // Close notifications dropdown in any case
    setShowNotifications(false);
  };

  return {
    data: {
      businessTypes,
      serviceConfig,
      setServiceConfig,
      businessHours,
      setBusinessHours,
      handleServiceConfigChange,
      handleTimeChange,
      handleToggleClosed,
      activeView,
      setActiveView,
      showNotifications,
      setShowNotifications,
      showPaymentSidebar,
      setShowPaymentSidebar,
      reviewOpen,
      setReviewOpen,
      notificationsRef,
      paymentSidebarRef,
      notifications,
      setNotifications,
      handleNotificationClick,
      businessProfile,
      setBusinessProfile,
    },
  };
}
