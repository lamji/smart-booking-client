'use client';

import React from 'react';
import { Bell, CalendarDays, CreditCard, Home, Settings as SettingsIcon, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Analytics from './components/Analytics';
import CalendarView from './components/CalendarView';
import Settings from './components/Settings';
import Bookings from './components/Bookings';
import Payments from './components/Payments';
import useViewModel from './useViewModel';

export default function DashboardPage() {
  const { 
    data: { 
      activeView, 
      setActiveView,
      showNotifications,
      setShowNotifications,
      showPaymentSidebar,
      setShowPaymentSidebar,
      notificationsRef,
      paymentSidebarRef,
      notifications,
      handleNotificationClick,
    } 
  } = useViewModel();


  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Analytics />;
      case 'calendar':
        return <CalendarView />;
      case 'bookings':
        return <Bookings />;
      case 'payments':
        return <Payments />;
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 p-6 space-y-6 fixed h-full">
          <div>
            <div className="text-2xl font-bold text-blue-600">SmartBook</div>
            <div className="text-xs text-gray-500 mt-1">Business Dashboard</div>
          </div>
          <nav className="space-y-2">
            <Button
              variant={activeView === 'dashboard' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('dashboard')}>
              <Home className="w-5 h-5 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeView === 'calendar' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('calendar')}>
              <CalendarDays className="mr-2 h-4 w-4" />
              Calendar
            </Button>
            <Button
              variant={activeView === 'bookings' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('bookings')}
            >
              <CalendarDays className="mr-2 h-4 w-4" />
              Bookings
            </Button>
            <Button
              variant={activeView === 'payments' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('payments')}
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Payments
            </Button>
            <Button
              variant={activeView === 'settings' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('settings')}>
              <SettingsIcon className="w-5 h-5 mr-3" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          {/* Header */}
          <header className="flex items-center justify-end mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative" ref={notificationsRef}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="w-5 h-5" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </Button>
                <div className={`absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200 ${showNotifications ? 'block' : 'hidden'}`}>
                  <div className="px-4 py-2 border-b border-gray-100">
                    <h3 className="text-sm font-medium text-gray-900">Notifications</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
                        onClick={() => handleNotificationClick(notification)}
                      >
                        <div className="flex items-start">
                          <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                            notification.type === 'booking' ? 'bg-blue-100' : 
                            notification.type === 'payment' ? 'bg-green-100' : 'bg-yellow-100'
                          }`}>
                            {notification.type === 'booking' && (
                              <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            )}
                            {notification.type === 'payment' && (
                              <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                            )}
                            {notification.type === 'alert' && (
                              <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                              </svg>
                            )}
                          </div>
                          <div className="ml-3 flex-1">
                            <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                            <p className="text-xs text-gray-500">{notification.description}</p>
                            <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                          </div>
                          {!notification.read && (
                            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-gray-100 text-center">
                    <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-500">View all notifications</a>
                  </div>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full"
                onClick={() => document.getElementById('profile-sidebar')?.classList.toggle('translate-x-full')}
              >
                <User className="w-5 h-5" />
              </Button>
            </div>
          </header>

          {renderContent()}
        </main>
      </div>

      {/* Profile Sidebar */}
      <div 
        id="profile-sidebar"
        className="fixed inset-y-0 right-0 w-80 bg-white border-l border-gray-200 transform translate-x-full transition-transform duration-300 ease-in-out z-50 p-6 overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold">Profile</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => document.getElementById('profile-sidebar')?.classList.add('translate-x-full')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </Button>
        </div>

        {/* Profile Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-8 h-8 text-gray-500" />
            </div>
            <div>
              <h3 className="font-medium">John Doe</h3>
              <p className="text-sm text-gray-500">john@example.com</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            Edit Profile
          </Button>
        </div>

        {/* Subscription Section */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="font-medium mb-4">Subscription</h3>
          <div className="bg-blue-50 p-4 rounded-lg mb-4">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">Pro Plan</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">Active</span>
            </div>
            <p className="text-sm text-gray-600 mb-3">Renews on September 1, 2023</p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">$29.99/month</span>
              <Button variant="link" className="text-blue-600 h-auto p-0">Change Plan</Button>
            </div>
          </div>
          <Button variant="outline" className="w-full">Billing & Invoices</Button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
            Sign Out
          </Button>
        </div>
      </div>

      {/* Payment Sidebar */}
      <div 
        ref={paymentSidebarRef}
        className={`fixed inset-y-0 right-0 w-80 bg-white border-l border-gray-200 transform transition-transform duration-300 ease-in-out z-50 p-6 overflow-y-auto ${showPaymentSidebar ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold">Payment Details</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowPaymentSidebar(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </Button>
        </div>

        <div className="space-y-6">
          {/* Payment Summary */}
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Payment Summary</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Subtotal</span>
                <span className="text-sm font-medium">$35.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Tax</span>
                <span className="text-sm font-medium">$3.15</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-sm font-medium">Total</span>
                <span className="text-sm font-bold">$38.15</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Payment Method</h3>
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center">
                <div className="h-8 w-12 bg-gray-100 rounded flex items-center justify-center mr-3">
                  <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11V11.99z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium">Visa ending in 4242</p>
                  <p className="text-xs text-gray-500">Expires 04/2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Transaction Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Transaction ID</span>
                <span className="font-mono">ch_1J8KXv2eZvKYlo2C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span>Aug 24, 2023</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <span className="inline-flex items-center">
                  <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                  Completed
                </span>
              </div>
            </div>
          </div>

          <Button className="w-full mt-6">Download Receipt</Button>
        </div>
      </div>
    </div>
  );
}
