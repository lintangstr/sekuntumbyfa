// ==========================================
// TYPES DEFINITION
// Struktur data untuk Sekuntum by FA
// ==========================================

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
  isAvailable: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email?: string;
  address: string;
  deliveryDate: string;
  deliveryTime: string;
  notes?: string;
}

// ==========================================
// ORDER SCHEMA - Ready for Database
// ==========================================
export interface OrderItem {
  id?: string;
  order_id?: string;
  product_id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  subtotal: number;
  notes?: string;
}

export interface Order {
  id?: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  customer_address: string;
  delivery_date: string;
  delivery_time: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  created_at?: string;
  updated_at?: string;
}

export type OrderStatus = 
  | 'pending'      // Menunggu konfirmasi
  | 'confirmed'    // Dikonfirmasi
  | 'processing'   // Sedang diproses
  | 'ready'        // Siap dikirim
  | 'delivered'    // Sudah dikirim
  | 'completed'    // Selesai
  | 'cancelled';   // Dibatalkan

export type PaymentStatus = 
  | 'unpaid'       // Belum bayar
  | 'pending'      // Menunggu verifikasi
  | 'paid'         // Sudah bayar
  | 'refunded';    // Dikembalikan

// ==========================================
// API REQUEST/RESPONSE TYPES
// ==========================================
export interface CheckoutRequest {
  customer: CustomerInfo;
  items: CartItem[];
}

export interface CheckoutResponse {
  success: boolean;
  order_code: string;
  whatsapp_url: string;
  message: string;
  order?: Order;
  error?: string;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

// ==========================================
// UI STATE TYPES
// ==========================================
export interface ToastState {
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}
