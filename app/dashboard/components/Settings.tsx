'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import useViewModel from '../useViewModel';

export default function Settings() {
  const { 
    data: { 
      businessTypes, 
      businessProfile,
      setBusinessProfile,
      reviewOpen,
      setReviewOpen,
    } 
  } = useViewModel();

  // Local input state for adding a new item (UI-only)
  const [newItemName, setNewItemName] = React.useState('');
  // Heuristic: show inventory section for common types that manage items/resources
  const supportsInventory = React.useMemo(() => {
    const t = businessProfile.type?.toLowerCase() || '';
    const keywords = ['rental', 'car', 'vehicle', 'resort', 'hotel', 'venue', 'catering', 'equipment'];
    return keywords.some(k => t.includes(k));
  }, [businessProfile.type]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-600">Manage your business hours and service configurations.</p>
      </div>
      {/* Business Profile & Pricing (Demo Salon) */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Business Profile & Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="businessType">Business Type</Label>
            <Select
              value={businessProfile.type}
              onValueChange={(value) => setBusinessProfile(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger id="businessType" className="w-full h-10">
                <SelectValue placeholder="Select business type" />
              </SelectTrigger>
              <SelectContent>
                {businessTypes
                  .filter(type => type.isActive)
                  .map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={businessProfile.name}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Demo Salon"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={businessProfile.description}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Professional beauty and wellness services"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Rating</Label>
            <Input
              id="rating"
              type="number"
              step="0.1"
              value={businessProfile.rating}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, rating: parseFloat(e.target.value) || 0 }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reviews">Reviews</Label>
            <Input
              id="reviews"
              type="number"
              value={businessProfile.reviews}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, reviews: parseInt(e.target.value, 10) || 0 }))}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={businessProfile.address}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, address: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={businessProfile.phone}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={businessProfile.email}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          {/* Business Hours (compact) */}
          <div className="space-y-2">
            <Label>Business Hours</Label>
            <div className="grid grid-cols-3 gap-2 items-center">
              <div>
                <Label htmlFor="start" className="text-xs text-gray-500">Start</Label>
                <Input
                  id="start"
                  type="number"
                  min={0}
                  max={23}
                  value={businessProfile.businessHours.start}
                  onChange={(e) => setBusinessProfile(prev => ({ ...prev, businessHours: { ...prev.businessHours, start: parseInt(e.target.value, 10) || 0 } }))}
                />
              </div>
              <div>
                <Label htmlFor="end" className="text-xs text-gray-500">End</Label>
                <Input
                  id="end"
                  type="number"
                  min={0}
                  max={23}
                  value={businessProfile.businessHours.end}
                  onChange={(e) => setBusinessProfile(prev => ({ ...prev, businessHours: { ...prev.businessHours, end: parseInt(e.target.value, 10) || 0 } }))}
                />
              </div>
              <div className="flex items-center space-x-2 mt-6">
                <Switch id="is24Hour" checked={businessProfile.businessHours.is24Hour} onCheckedChange={(v) => setBusinessProfile(prev => ({ ...prev, businessHours: { ...prev.businessHours, is24Hour: Boolean(v) } }))} />
                <Label htmlFor="is24Hour" className="text-sm">24 Hour</Label>
              </div>
            </div>
            <div className="mt-3">
              <Label className="text-sm">Open Days</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                {(['monday','tuesday','wednesday','thursday','friday','saturday','sunday'] as const).map(day => (
                  <label key={day} className="flex items-center space-x-2">
                    <Checkbox
                      checked={businessProfile.businessHours.openDays[day]}
                      onCheckedChange={(v) => setBusinessProfile(prev => ({
                        ...prev,
                        businessHours: {
                          ...prev.businessHours,
                          openDays: { ...prev.businessHours.openDays, [day]: Boolean(v) },
                        },
                      }))}
                    />
                    <span className="capitalize text-sm">{day}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Booking & Pricing */}
          <div className="space-y-2">
            <Label htmlFor="maxBookingsPerDay">Max Bookings/Day</Label>
            <Input
              id="maxBookingsPerDay"
              type="number"
              value={businessProfile.maxBookingsPerDay}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, maxBookingsPerDay: parseInt(e.target.value, 10) || 0 }))}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="hourly">Hourly Price</Label>
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <Checkbox
                  checked={businessProfile.pricing.enabled?.hourly ?? true}
                  onCheckedChange={(v) => setBusinessProfile(prev => ({
                    ...prev,
                    pricing: { ...prev.pricing, enabled: { ...prev.pricing.enabled, hourly: Boolean(v) } }
                  }))}
                />
                <span>Enable</span>
              </label>
            </div>
            <Input
              id="hourly"
              type="number"
              value={businessProfile.pricing.hourly}
              disabled={!businessProfile.pricing.enabled?.hourly}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, pricing: { ...prev.pricing, hourly: parseFloat(e.target.value) || 0 } }))}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="appointment">Appointment Price</Label>
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <Checkbox
                  checked={businessProfile.pricing.enabled?.appointment ?? true}
                  onCheckedChange={(v) => setBusinessProfile(prev => ({
                    ...prev,
                    pricing: { ...prev.pricing, enabled: { ...prev.pricing.enabled, appointment: Boolean(v) } }
                  }))}
                />
                <span>Enable</span>
              </label>
            </div>
            <Input
              id="appointment"
              type="number"
              value={businessProfile.pricing.appointment}
              disabled={!businessProfile.pricing.enabled?.appointment}
              onChange={(e) => setBusinessProfile(prev => ({ ...prev, pricing: { ...prev.pricing, appointment: parseFloat(e.target.value) || 0 } }))}
            />
          </div>
          <div className="md:col-span-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Fixed Pricing</Label>
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <Checkbox
                  checked={businessProfile.pricing.enabled?.fixed ?? true}
                  onCheckedChange={(v) => setBusinessProfile(prev => ({
                    ...prev,
                    pricing: { ...prev.pricing, enabled: { ...prev.pricing.enabled, fixed: Boolean(v) } }
                  }))}
                />
                <span>Enable</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {businessProfile.pricing.fixed.map((pkg, idx) => (
                <div key={idx} className={`border rounded-md p-3 grid grid-cols-3 gap-2 items-end ${!businessProfile.pricing.enabled?.fixed ? 'opacity-50' : ''}`}>
                  <div>
                    <Label className="text-xs">Hours</Label>
                    <Input
                      type="number"
                      value={pkg.hours}
                      disabled={!businessProfile.pricing.enabled?.fixed}
                      onChange={(e) => setBusinessProfile(prev => {
                        const fixed = [...prev.pricing.fixed];
                        fixed[idx] = { ...fixed[idx], hours: parseInt(e.target.value, 10) || 0 };
                        return { ...prev, pricing: { ...prev.pricing, fixed } };
                      })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Price</Label>
                    <Input
                      type="number"
                      value={pkg.price}
                      disabled={!businessProfile.pricing.enabled?.fixed}
                      onChange={(e) => setBusinessProfile(prev => {
                        const fixed = [...prev.pricing.fixed];
                        fixed[idx] = { ...fixed[idx], price: parseFloat(e.target.value) || 0 };
                        return { ...prev, pricing: { ...prev.pricing, fixed } };
                      })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Label</Label>
                    <Input
                      value={pkg.label}
                      disabled={!businessProfile.pricing.enabled?.fixed}
                      onChange={(e) => setBusinessProfile(prev => {
                        const fixed = [...prev.pricing.fixed];
                        fixed[idx] = { ...fixed[idx], label: e.target.value };
                        return { ...prev, pricing: { ...prev.pricing, fixed } };
                      })}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Items (generic inventory for rentals, resorts, catering, etc.) */}
          {supportsInventory && (
            <div className="md:col-span-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Available Items</Label>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <Checkbox
                    checked={businessProfile.inventoryEnabled ?? true}
                    onCheckedChange={(v) => setBusinessProfile(prev => ({
                      ...prev,
                      inventoryEnabled: Boolean(v),
                    }))}
                  />
                  <span>Enable</span>
                </label>
              </div>
              <div className={`mt-3 space-y-3 ${businessProfile.inventoryEnabled === false ? 'opacity-50' : ''}`}>
                {/* Add new item */}
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Label htmlFor="newItemName" className="text-xs">Item Name</Label>
                    <Input
                      id="newItemName"
                      placeholder="e.g., Deluxe Room, Sedan, Buffet Package"
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      disabled={businessProfile.inventoryEnabled === false}
                    />
                  </div>
                  <Button
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                    disabled={businessProfile.inventoryEnabled === false}
                    onClick={() => {
                      const name = newItemName.trim();
                      if (!name) return;
                      setBusinessProfile(prev => ({
                        ...prev,
                        availableItems: [
                          ...(prev.availableItems || []),
                          { id: `item-${Date.now()}`, name, available: true },
                        ],
                      }));
                      setNewItemName('');
                    }}
                  >
                    Add Item
                  </Button>
                </div>

                {/* List items with availability toggle */}
                <div className="divide-y border rounded-md">
                  {(() => {
                    const items = (businessProfile.availableItems && businessProfile.availableItems.length > 0)
                      ? businessProfile.availableItems
                      : (businessProfile.availableCars || []).map(c => ({ id: c.id, name: c.name, available: c.available }));
                    return items.length === 0 ? (
                      <div className="p-3 text-sm text-gray-500">No items added yet.</div>
                    ) : (
                      items.map((item, idx) => (
                        <div key={item.id} className="p-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Checkbox
                              checked={!!item.available}
                              disabled={businessProfile.inventoryEnabled === false}
                              onCheckedChange={(v) => setBusinessProfile(prev => {
                                const list = [...((prev.availableItems && prev.availableItems.length > 0)
                                  ? prev.availableItems!
                                  : (prev.availableCars || []).map(c => ({ id: c.id, name: c.name, available: c.available }))
                                )];
                                list[idx] = { ...list[idx], available: Boolean(v) };
                                return { ...prev, availableItems: list };
                              })}
                            />
                            <span className="font-medium">{item.name}</span>
                          </div>
                          <Button
                            variant="outline"
                            disabled={businessProfile.inventoryEnabled === false}
                            onClick={() => setBusinessProfile(prev => {
                              const list = ((prev.availableItems && prev.availableItems.length > 0)
                                ? prev.availableItems!
                                : (prev.availableCars || []).map(c => ({ id: c.id, name: c.name, available: c.available }))
                              ).filter(i => i.id !== item.id);
                              return { ...prev, availableItems: list };
                            })}
                          >
                            Remove
                          </Button>
                        </div>
                      ))
                    );
                  })()}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={() => setReviewOpen(true)} className="bg-blue-600 text-white hover:bg-blue-700">Save Changes</Button>
        </div>

        <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
          <DialogContent className="max-w-none w-screen h-screen p-0 flex flex-col sm:max-w-none">
            {/* Header with actions */}
            <div className="sticky top-0 z-10 bg-white border-b p-4 sm:p-6">
              <div className="flex justify-between items-center">
                <DialogHeader className="p-0 text-left">
                  <DialogTitle>Review changes before publishing</DialogTitle>
                  <DialogDescription>Confirm the details below. You can go back to make edits if needed.</DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button variant="outline" onClick={() => setReviewOpen(false)}>Cancel</Button>
                  <Button
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                    onClick={() => {
                      console.log('Publishing business profile', businessProfile)
                      setReviewOpen(false)
                    }}
                  >
                    Publish
                  </Button>
                </div>
              </div>
            </div>

            {/* Scrollable content area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6 text-sm">
                {/* General Info Section */}
                <div className="grid md:grid-cols-12 gap-x-8 gap-y-4 border-b pb-6">
                  <div className="md:col-span-3 text-gray-500">Business Type</div>
                  <div className="md:col-span-9 font-medium">{businessTypes.find(t => t.value === businessProfile.type)?.label || businessProfile.type || '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Name</div>
                  <div className="md:col-span-9 font-medium">{businessProfile.name || '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Description</div>
                  <div className="md:col-span-9">{businessProfile.description || '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Address</div>
                  <div className="md:col-span-9">{businessProfile.address || '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Contact</div>
                  <div className="md:col-span-9">{businessProfile.email || '-'} · {businessProfile.phone || '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Rating</div>
                  <div className="md:col-span-9">{businessProfile.rating ?? '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Reviews</div>
                  <div className="md:col-span-9">{businessProfile.reviews ?? '-'}</div>
                </div>

                {/* Operations & Pricing Section */}
                <div className="grid md:grid-cols-12 gap-x-8 gap-y-4 border-b pb-6">
                  <div className="md:col-span-3 text-gray-500">Hours</div>
                  <div className="md:col-span-9">{businessProfile.businessHours.start}:00 - {businessProfile.businessHours.end}:00 {businessProfile.businessHours.is24Hour ? '(24h enabled)' : ''}</div>

                  <div className="md:col-span-3 text-gray-500">Open Days</div>
                  <div className="md:col-span-9">
                    {Object.entries(businessProfile.businessHours.openDays)
                      .filter(([_, v]) => Boolean(v))
                      .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1))
                      .join(', ') || '-'}
                  </div>

                  <div className="md:col-span-3 text-gray-500">Max Bookings/Day</div>
                  <div className="md:col-span-9">{businessProfile.maxBookingsPerDay ?? '-'}</div>

                  <div className="md:col-span-3 text-gray-500">Hourly Price</div>
                  <div className="md:col-span-9">{businessProfile.pricing.enabled?.hourly ? (businessProfile.pricing.hourly || 0) : <span className="text-gray-500">Disabled</span>}</div>

                  <div className="md:col-span-3 text-gray-500">Appointment Price</div>
                  <div className="md:col-span-9">{businessProfile.pricing.enabled?.appointment ? (businessProfile.pricing.appointment || 0) : <span className="text-gray-500">Disabled</span>}</div>

                  <div className="md:col-span-3 text-gray-500">Fixed Packages</div>
                  <div className="md:col-span-9">{businessProfile.pricing.enabled?.fixed ? businessProfile.pricing.fixed.length : <span className="text-gray-500">Disabled</span>}</div>

                  {supportsInventory && (
                    <>
                      <div className="md:col-span-3 text-gray-500">Inventory</div>
                      <div className="md:col-span-9">
                        {businessProfile.inventoryEnabled === false ? (
                          <span className="text-gray-500">Disabled</span>
                        ) : (
                          (() => {
                            const items = (businessProfile.availableItems && businessProfile.availableItems.length > 0)
                              ? businessProfile.availableItems
                              : (businessProfile.availableCars || []).map(c => ({ id: c.id, name: c.name, available: c.available }));
                            const enabledCount = items.filter(i => i.available).length;
                            return `${enabledCount} available item${enabledCount === 1 ? '' : 's'}`;
                          })()
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Fixed Packages Details */}
                {businessProfile.pricing.enabled?.fixed && businessProfile.pricing.fixed.length > 0 && (
                  <div className="rounded-md border p-4">
                    <h4 className="font-semibold mb-3">Fixed Packages</h4>
                    <div className="space-y-2">
                      {businessProfile.pricing.fixed.map((pkg, i) => (
                        <div key={i} className="grid grid-cols-12 gap-2 text-sm">
                          <div className="col-span-3"><span className="text-gray-500">Hours:</span> <span className="font-medium">{pkg.hours}</span></div>
                          <div className="col-span-4"><span className="text-gray-500">Price:</span> <span className="font-medium">{pkg.price}</span></div>
                          <div className="col-span-5"><span className="text-gray-500">Label:</span> <span className="font-medium">{pkg.label || '-'}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Inventory Items Details */}
                {supportsInventory && businessProfile.inventoryEnabled !== false && (
                  (() => {
                    const items = (businessProfile.availableItems && businessProfile.availableItems.length > 0)
                      ? businessProfile.availableItems
                      : (businessProfile.availableCars || []).map(c => ({ id: c.id, name: c.name, available: c.available }));
                    return items.length > 0 ? (
                      <div className="rounded-md border p-4">
                        <h4 className="font-semibold mb-3">Inventory Items</h4>
                        <div className="space-y-2">
                          {items.map((item) => (
                            <div key={item.id} className="grid grid-cols-12 gap-2 text-sm">
                              <div className="col-span-8"><span className="text-gray-500">Name:</span> <span className="font-medium">{item.name}</span></div>
                              <div className="col-span-4"><span className="text-gray-500">Available:</span> <span className="font-medium">{item.available ? 'Yes' : 'No'}</span></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null;
                  })()
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
