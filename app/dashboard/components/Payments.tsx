import { CreditCard, Download, Filter, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useRef, useEffect } from 'react';

type Payment = {
  id: string;
  date: string;
  customer: string;
  service: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: string;
};

export default function Payments() {
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close sidebar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setSelectedPayment(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const payments: Payment[] = [
    {
      id: 'PY-001',
      date: '2023-08-24',
      customer: 'John Smith',
      service: 'Haircut & Styling',
      amount: 75.00,
      status: 'completed',
      method: 'Visa •••• 4242'
    },
    {
      id: 'PY-002',
      date: '2023-08-23',
      customer: 'Emma Johnson',
      service: 'Hair Color',
      amount: 120.00,
      status: 'completed',
      method: 'Mastercard •••• 1234'
    },
    {
      id: 'PY-003',
      date: '2023-08-22',
      customer: 'Michael Brown',
      service: 'Beard Trim',
      amount: 25.00,
      status: 'pending',
      method: 'Cash'
    },
    {
      id: 'PY-004',
      date: '2023-08-21',
      customer: 'Sarah Wilson',
      service: 'Hair Treatment',
      amount: 65.00,
      status: 'completed',
      method: 'Visa •••• 5678'
    },
    {
      id: 'PY-005',
      date: '2023-08-20',
      customer: 'David Lee',
      service: 'Haircut',
      amount: 45.00,
      status: 'failed',
      method: 'Amex •••• 9012'
    },
  ];

  const getStatusBadge = (status: string) => {
    const baseClasses = 'px-2 py-1 text-xs font-medium rounded-full';
    switch (status) {
      case 'completed':
        return <span className={`${baseClasses} bg-green-100 text-green-800`}>Completed</span>;
      case 'pending':
        return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Pending</span>;
      case 'failed':
        return <span className={`${baseClasses} bg-red-100 text-red-800`}>Failed</span>;
      default:
        return <span className={baseClasses}>{status}</span>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Payments</h2>
          <p className="text-muted-foreground">
            View and manage all payment transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 gap-1">
            <Download className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search payments..."
                className="w-full pl-8 md:w-[300px] lg:w-[400px]"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-10 gap-1">
                <Filter className="h-3.5 w-3.5" />
                <span>Filter</span>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">ID</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Customer</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Service</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Amount</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Payment Method</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b transition-colors hover:bg-muted/50">
                    <td className="p-4 align-middle font-medium">{payment.id}</td>
                    <td className="p-4 align-middle">{payment.date}</td>
                    <td className="p-4 align-middle">{payment.customer}</td>
                    <td className="p-4 align-middle">{payment.service}</td>
                    <td className="p-4 text-right align-middle font-medium">{formatCurrency(payment.amount)}</td>
                    <td className="p-4 align-middle">{getStatusBadge(payment.status)}</td>
                    <td className="p-4 align-middle">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        <span>{payment.method}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right align-middle">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 px-2"
                        onClick={() => setSelectedPayment(payment)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Payment Details Sidebar */}
      <div 
        ref={sidebarRef}
        className={`fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 transform transition-transform duration-300 ease-in-out z-50 p-6 overflow-y-auto ${selectedPayment ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {selectedPayment && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-semibold">Payment Details</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setSelectedPayment(null)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-4">Payment Information</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Payment ID</span>
                    <span className="text-sm font-medium">{selectedPayment.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Date</span>
                    <span className="text-sm">{selectedPayment.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className="text-sm">{getStatusBadge(selectedPayment.status)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-4">Customer</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium">{selectedPayment.customer}</p>
                  <p className="text-sm text-gray-600">{selectedPayment.service}</p>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-4">Amount</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold">{formatCurrency(selectedPayment.amount)}</div>
                  <div className="mt-2 text-sm text-gray-600">
                    <CreditCard className="inline-block h-4 w-4 mr-1" />
                    {selectedPayment.method}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Receipt
                </Button>
                <Button variant="outline" className="w-full">
                  Resend Receipt
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
