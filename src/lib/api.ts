import { CheckoutRequest, CheckoutResponse, Order, OrderItem } from '@/types';
import { businessInfo } from '@/data/products';

// ==========================================
// API LAYER
// Handle checkout and order submission
// Ready for Supabase integration
// ==========================================

// Generate unique order code
function generateOrderCode(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SKT-${timestamp}-${random}`;
}

// Format currency (Malaysian Ringgit)
function formatCurrency(amount: number): string {
  return `${businessInfo.currency} ${amount.toFixed(2)}`;
}

// Generate WhatsApp message
function generateWhatsAppMessage(order: Order): string {
  const lines: string[] = [
    `🌸 *NEW ORDER - ${order.order_code}*`,
    ``,
    `👤 *Customer Details:*`,
    `Name: ${order.customer_name}`,
    `Phone: ${order.customer_phone}`,
    order.customer_email ? `Email: ${order.customer_email}` : '',
    ``,
    `📍 *Delivery Address:*`,
    order.customer_address,
    ``,
    `📅 *Delivery Schedule:*`,
    `Date: ${order.delivery_date}`,
    `Time: ${order.delivery_time}`,
    ``,
    `🛒 *Order Details:*`,
  ];

  order.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.product_name}`);
    lines.push(`   ${item.quantity}x @ ${formatCurrency(item.product_price)}`);
    lines.push(`   = ${formatCurrency(item.subtotal)}`);
    if (item.notes) {
      lines.push(`   📝 ${item.notes}`);
    }
  });

  lines.push(``);
  lines.push(`💰 *Payment Summary:*`);
  lines.push(`Subtotal: ${formatCurrency(order.subtotal)}`);
  lines.push(`Delivery: ${order.delivery_fee === 0 ? 'FREE' : formatCurrency(order.delivery_fee)}`);
  lines.push(`*TOTAL: ${formatCurrency(order.total)}*`);

  if (order.notes) {
    lines.push(``);
    lines.push(`📝 *Additional Notes:*`);
    lines.push(order.notes);
  }

  lines.push(``);
  lines.push(`---`);
  lines.push(`Sent via Sekuntum by FA website`);

  return lines.filter(line => line !== '').join('\n');
}

// Validate checkout data
function validateCheckoutData(data: CheckoutRequest): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate customer info
  if (!data.customer.name || data.customer.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!data.customer.phone || !/^[0-9+]{10,15}$/.test(data.customer.phone.replace(/\s/g, ''))) {
    errors.push('Invalid phone number');
  }

  if (!data.customer.address || data.customer.address.trim().length < 10) {
    errors.push('Address must be at least 10 characters');
  }

  if (!data.customer.deliveryDate) {
    errors.push('Delivery date is required');
  }

  if (!data.customer.deliveryTime) {
    errors.push('Delivery time is required');
  }

  // Validate items
  if (!data.items || data.items.length === 0) {
    errors.push('Shopping cart is empty');
  }

  // Validate delivery date (must be at least tomorrow)
  if (data.customer.deliveryDate) {
    const deliveryDate = new Date(data.customer.deliveryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (deliveryDate <= today) {
      errors.push('Delivery date must be at least 1 day in advance');
    }
  }

  return { valid: errors.length === 0, errors };
}

// ==========================================
// CHECKOUT FUNCTION
// This is a mock API that will be replaced with
// real API call to Supabase/Vercel Serverless
// ==========================================

export async function submitCheckout(data: CheckoutRequest): Promise<CheckoutResponse> {
  // Validate input
  const validation = validateCheckoutData(data);
  if (!validation.valid) {
    return {
      success: false,
      order_code: '',
      whatsapp_url: '',
      message: validation.errors.join(', '),
      error: validation.errors.join(', ')
    };
  }

  // Simulate API delay (remove in production)
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    // Generate order code
    const orderCode = generateOrderCode();

    // Calculate order totals
    const subtotal = data.items.reduce(
      (sum, item) => sum + (item.product.price * item.quantity),
      0
    );

    const deliveryFee = subtotal >= businessInfo.freeDeliveryMinimum 
      ? 0 
      : businessInfo.deliveryFee;

    const total = subtotal + deliveryFee;

    // Build order object
    const orderItems: OrderItem[] = data.items.map(item => ({
      product_id: item.product.id,
      product_name: item.product.name,
      product_price: item.product.price,
      quantity: item.quantity,
      subtotal: item.product.price * item.quantity,
      notes: item.notes
    }));

    const order: Order = {
      order_code: orderCode,
      customer_name: data.customer.name.trim(),
      customer_phone: data.customer.phone.replace(/\s/g, ''),
      customer_email: data.customer.email?.trim(),
      customer_address: data.customer.address.trim(),
      delivery_date: data.customer.deliveryDate,
      delivery_time: data.customer.deliveryTime,
      notes: data.customer.notes?.trim(),
      items: orderItems,
      subtotal,
      delivery_fee: deliveryFee,
      total,
      status: 'pending',
      payment_status: 'unpaid',
      created_at: new Date().toISOString()
    };

    // ==========================================
    // TODO: Save to database here
    // Example with Supabase:
    // const { data: savedOrder, error } = await supabase
    //   .from('orders')
    //   .insert(order)
    //   .select()
    //   .single();
    // 
    // if (error) throw error;
    // ==========================================

    // For now, save to localStorage as fallback
    // This ensures order is not lost before WhatsApp opens
    saveOrderToLocalStorage(order);

    // Generate WhatsApp URL
    const waMessage = generateWhatsAppMessage(order);
    const encodedMessage = encodeURIComponent(waMessage);
    const whatsappUrl = `https://wa.me/${businessInfo.phone}?text=${encodedMessage}`;

    return {
      success: true,
      order_code: orderCode,
      whatsapp_url: whatsappUrl,
      message: 'Order successfully created!',
      order
    };

  } catch (error) {
    console.error('Checkout error:', error);
    return {
      success: false,
      order_code: '',
      whatsapp_url: '',
      message: 'An error occurred. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// ==========================================
// LOCAL STORAGE FALLBACK
// Ensure orders are never lost
// ==========================================

const ORDERS_STORAGE_KEY = 'sekuntum_orders';

function saveOrderToLocalStorage(order: Order): void {
  try {
    const existingOrders = getOrdersFromLocalStorage();
    existingOrders.push(order);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existingOrders));
  } catch (error) {
    console.error('Failed to save order to localStorage:', error);
  }
}

export function getOrdersFromLocalStorage(): Order[] {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// ==========================================
// RATE LIMITING (Client-side)
// Prevent abuse
// ==========================================

const RATE_LIMIT_KEY = 'sekuntum_checkout_timestamps';
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const RATE_LIMIT_MAX = 3; // Max 3 checkouts per minute

export function checkRateLimit(): { allowed: boolean; retryAfter?: number } {
  try {
    const now = Date.now();
    const saved = localStorage.getItem(RATE_LIMIT_KEY);
    let timestamps: number[] = saved ? JSON.parse(saved) : [];

    // Remove old timestamps
    timestamps = timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW);

    if (timestamps.length >= RATE_LIMIT_MAX) {
      const oldestTimestamp = Math.min(...timestamps);
      const retryAfter = RATE_LIMIT_WINDOW - (now - oldestTimestamp);
      return { allowed: false, retryAfter };
    }

    // Add new timestamp
    timestamps.push(now);
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(timestamps));

    return { allowed: true };
  } catch {
    return { allowed: true };
  }
}
