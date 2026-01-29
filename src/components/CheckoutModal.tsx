import { useState, FormEvent } from 'react';
import { CartItem, CustomerInfo, CheckoutResponse } from '@/types';
import { deliveryTimeSlots, businessInfo } from '@/data/products';
import { submitCheckout, checkRateLimit } from '@/lib/api';
import { cn } from '@/utils/cn';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  onSuccess: (response: CheckoutResponse) => void;
  onError: (message: string) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  subtotal,
  onSuccess,
  onError
}: CheckoutModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<CustomerInfo>({
    name: '',
    phone: '',
    email: '',
    address: '',
    deliveryDate: '',
    deliveryTime: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});

  const formatPrice = (price: number) => {
    return `${businessInfo.currency} ${price.toFixed(2)}`;
  };

  const deliveryFee = subtotal >= businessInfo.freeDeliveryMinimum ? 0 : businessInfo.deliveryFee;
  const total = subtotal + deliveryFee;

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CustomerInfo, string>> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.phone || !/^[0-9+\s]{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Invalid phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.address.trim() || formData.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    }

    if (!formData.deliveryDate) {
      newErrors.deliveryDate = 'Please select delivery date';
    }

    if (!formData.deliveryTime) {
      newErrors.deliveryTime = 'Please select delivery time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof CustomerInfo]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Handle form submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Check rate limit
    const rateLimit = checkRateLimit();
    if (!rateLimit.allowed) {
      onError(`Too many requests. Please try again in ${Math.ceil((rateLimit.retryAfter || 60000) / 1000)} seconds.`);
      return;
    }

    setIsLoading(true);

    try {
      const response = await submitCheckout({
        customer: formData,
        items
      });

      if (response.success) {
        onSuccess(response);
        // Redirect to WhatsApp
        window.open(response.whatsapp_url, '_blank');
        onClose();
      } else {
        onError(response.error || 'An error occurred');
      }
    } catch (error) {
      onError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b bg-gradient-to-r from-[#FDACAC]/10 to-pink-50">
          <div>
            <h2 className="font-serif text-2xl font-bold text-gray-800">Checkout</h2>
            <p className="text-sm text-gray-500">Complete your order details</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-full transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="p-5 space-y-4">
            {/* Order Summary */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-2">Order Summary</h3>
              <div className="space-y-1 text-sm">
                {items.map(item => (
                  <div key={item.product.id} className="flex justify-between text-gray-600">
                    <span>{item.product.name} × {item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-green-500' : ''}>
                      {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-800 mt-1">
                    <span>Total</span>
                    <span className="text-[#FDACAC]">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Recipient's name"
                  className={cn(
                    'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all',
                    errors.name ? 'border-red-500' : 'border-gray-200'
                  )}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01xxxxxxxx"
                  className={cn(
                    'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all',
                    errors.phone ? 'border-red-500' : 'border-gray-200'
                  )}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Email (optional) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  className={cn(
                    'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all',
                    errors.email ? 'border-red-500' : 'border-gray-200'
                  )}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Full address including street, city, postcode"
                  rows={3}
                  className={cn(
                    'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all resize-none',
                    errors.address ? 'border-red-500' : 'border-gray-200'
                  )}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              {/* Delivery Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleChange}
                    min={getMinDate()}
                    className={cn(
                      'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all',
                      errors.deliveryDate ? 'border-red-500' : 'border-gray-200'
                    )}
                  />
                  {errors.deliveryDate && (
                    <p className="text-red-500 text-xs mt-1">{errors.deliveryDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="deliveryTime"
                    value={formData.deliveryTime}
                    onChange={handleChange}
                    className={cn(
                      'w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all bg-white',
                      errors.deliveryTime ? 'border-red-500' : 'border-gray-200'
                    )}
                  >
                    <option value="">Select time</option>
                    {deliveryTimeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.deliveryTime && (
                    <p className="text-red-500 text-xs mt-1">{errors.deliveryTime}</p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Special message, delivery instructions, etc."
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FDACAC] focus:border-[#FDACAC] outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-5 border-t bg-gray-50">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#FDACAC] hover:bg-[#f9a0a0] text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#FDACAC]/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Send Order via WhatsApp
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-500 mt-3">
              By continuing, you agree that your order will be processed and confirmed via WhatsApp
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
