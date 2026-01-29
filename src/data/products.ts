import { Product } from '@/types';

// ==========================================
// PRODUCT DATA
// Product data for Sekuntum by FA
// Can be migrated to database in the future
// ==========================================

export const products: Product[] = [
  {
    id: 'bouquet-001',
    name: 'Pink Rose Elegance',
    price: 89,
    category: 'Romantic',
    description: 'Premium pink rose bouquet with eucalyptus accents, perfect for expressing love.',
    image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=600&fit=crop',
    stock: 15,
    isAvailable: true
  },
  {
    id: 'bouquet-002',
    name: 'White Lily Symphony',
    price: 125,
    category: 'Wedding',
    description: 'Elegant white lily arrangement with baby breath, ideal for wedding occasions.',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&h=600&fit=crop',
    stock: 10,
    isAvailable: true
  },
  {
    id: 'bouquet-003',
    name: 'Sunshine Delight',
    price: 75,
    category: 'Birthday',
    description: 'Cheerful sunflower bouquet that brings happiness on your special day.',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&h=600&fit=crop',
    stock: 20,
    isAvailable: true
  },
  {
    id: 'bouquet-004',
    name: 'Pastel Dream',
    price: 95,
    category: 'Graduation',
    description: 'Soft pastel flower combination to celebrate special achievements.',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&h=600&fit=crop',
    stock: 12,
    isAvailable: true
  },
  {
    id: 'bouquet-005',
    name: 'Peaceful White',
    price: 110,
    category: 'Sympathy',
    description: 'Serene white flower arrangement to express condolences.',
    image: 'https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=600&h=600&fit=crop',
    stock: 8,
    isAvailable: true
  },
  {
    id: 'bouquet-006',
    name: 'Garden Romance',
    price: 115,
    category: 'Romantic',
    description: 'Mixed roses and peonies in romantic pink and peach tones.',
    image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=600&h=600&fit=crop',
    stock: 14,
    isAvailable: true
  },
  {
    id: 'bouquet-007',
    name: 'Tulip Festival',
    price: 145,
    category: 'Special',
    description: 'Premium imported tulip bouquet in various beautiful colors.',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&h=600&fit=crop',
    stock: 6,
    isAvailable: true
  },
  {
    id: 'bouquet-008',
    name: 'Rustic Charm',
    price: 85,
    category: 'Casual',
    description: 'Rustic style bouquet with wildflowers and fresh green leaves.',
    image: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=600&h=600&fit=crop',
    stock: 18,
    isAvailable: true
  }
];

export const categories = [
  'All',
  'Romantic',
  'Wedding',
  'Birthday',
  'Graduation',
  'Sympathy',
  'Special',
  'Casual'
];

// Delivery time slots
export const deliveryTimeSlots = [
  '09:00 AM - 12:00 PM',
  '12:00 PM - 03:00 PM',
  '03:00 PM - 06:00 PM',
  '06:00 PM - 09:00 PM'
];

// Business info
export const businessInfo = {
  name: 'Sekuntum by FA',
  tagline: 'Premium Bouquets for Your Special Moments',
  phone: '601127240842',
  email: 'hello@sekuntumbyfa.com',
  instagram: '@sekuntumbyfa',
  address: 'Klang, Selangor, Malaysia',
  operationalHours: {
    weekday: '09:00 AM - 08:00 PM',
    weekend: '10:00 AM - 06:00 PM'
  },
  currency: 'RM',
  deliveryFee: 10,
  freeDeliveryMinimum: 200
};
