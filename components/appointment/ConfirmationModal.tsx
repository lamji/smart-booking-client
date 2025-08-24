import React, { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

// Mock booking type - replace with your actual type
interface Booking {
  id: string;
  name: string;
  service: string;
  date: string;
  time: string; // e.g., "14:00"
  duration: number; // in minutes, e.g., 60
}

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (bookingId: string, blockBeforeDuration: number, blockAfterDuration: number) => void;
  booking: Booking | null;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, booking }) => {
  const [blockBefore, setBlockBefore] = useState(false);
  const [blockAfter, setBlockAfter] = useState(false);
  const [blockBeforeDuration, setBlockBeforeDuration] = useState(30);
  const [blockAfterDuration, setBlockAfterDuration] = useState(30);

  
  const handleConfirm = () => {
    if (booking) {
      onConfirm(booking.id, blockBefore ? blockBeforeDuration : 0, blockAfter ? blockAfterDuration : 0);
    }
  };

  if (!booking) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Booking & Block Time</DialogTitle>
          <DialogDescription>
            Confirm the booking for <strong>{booking.name}</strong> at <strong>{booking.time}</strong>. You can also block time for travel.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-sm text-gray-700">
            Booking: <span className="font-semibold">{booking.service}</span> on <span className="font-semibold">{booking.date}</span>
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-between space-x-3 rounded-md border border-gray-200 p-3">
              <div className="flex items-center space-x-3">
                <Checkbox id="block-before" checked={blockBefore} onCheckedChange={(checked) => setBlockBefore(!!checked)} />
                <Label htmlFor="block-before" className="font-medium">Block time before?</Label>
              </div>
              <Select disabled={!blockBefore} value={String(blockBeforeDuration)} onValueChange={(value) => setBlockBeforeDuration(Number(value))}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Minutes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 min</SelectItem>
                  <SelectItem value="30">30 min</SelectItem>
                  <SelectItem value="45">45 min</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="90">1 hour 30 min</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                  <SelectItem value="150">2 hours 30 min</SelectItem>
                  <SelectItem value="180">3 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between space-x-3 rounded-md border border-gray-200 p-3">
              <div className="flex items-center space-x-3">
                <Checkbox id="block-after" checked={blockAfter} onCheckedChange={(checked) => setBlockAfter(!!checked)} />
                <Label htmlFor="block-after" className="font-medium">Block time after?</Label>
              </div>
              <Select disabled={!blockAfter} value={String(blockAfterDuration)} onValueChange={(value) => setBlockAfterDuration(Number(value))}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Minutes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 min</SelectItem>
                  <SelectItem value="30">30 min</SelectItem>
                  <SelectItem value="45">45 min</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="90">1 hour 30 min</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                  <SelectItem value="150">2 hours 30 min</SelectItem>
                  <SelectItem value="180">3 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleConfirm}>Confirm Booking</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmationModal;
