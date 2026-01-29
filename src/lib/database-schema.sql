-- ==========================================
-- DATABASE SCHEMA FOR SEKUNTUM BY FA
-- Platform: Supabase (PostgreSQL)
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- PRODUCTS TABLE
-- Menyimpan data produk bouquet
-- ==========================================
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    category VARCHAR(100) NOT NULL,
    description TEXT,
    image_url TEXT,
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster category filtering
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_available ON products(is_available);

-- ==========================================
-- ORDERS TABLE
-- Menyimpan data pesanan
-- ==========================================
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_code VARCHAR(50) UNIQUE NOT NULL,
    
    -- Customer info
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255),
    customer_address TEXT NOT NULL,
    
    -- Delivery info
    delivery_date DATE NOT NULL,
    delivery_time VARCHAR(20) NOT NULL,
    
    -- Order totals
    subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
    delivery_fee INTEGER NOT NULL DEFAULT 0 CHECK (delivery_fee >= 0),
    total INTEGER NOT NULL CHECK (total >= 0),
    
    -- Status
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
    
    -- Additional info
    notes TEXT,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for orders
CREATE INDEX idx_orders_code ON orders(order_code);
CREATE INDEX idx_orders_phone ON orders(customer_phone);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

-- ==========================================
-- ORDER ITEMS TABLE
-- Detail item dalam setiap pesanan
-- ==========================================
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    
    -- Snapshot data (untuk historical record)
    product_name VARCHAR(255) NOT NULL,
    product_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
    
    -- Optional notes per item
    notes TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for order items
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- ==========================================
-- FUNCTION: Update updated_at timestamp
-- ==========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_products_updated_at
    BEFORE UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- Untuk keamanan data
-- ==========================================

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Public can read products
CREATE POLICY "Products are viewable by everyone" ON products
    FOR SELECT USING (true);

-- Only service role can modify products
CREATE POLICY "Products are modifiable by service role" ON products
    FOR ALL USING (auth.role() = 'service_role');

-- Orders can be inserted by anyone (for checkout)
CREATE POLICY "Orders can be created by anyone" ON orders
    FOR INSERT WITH CHECK (true);

-- Order items follow order policy
CREATE POLICY "Order items can be created with orders" ON order_items
    FOR INSERT WITH CHECK (true);

-- ==========================================
-- SAMPLE DATA (Optional - for testing)
-- ==========================================

-- INSERT INTO products (name, slug, price, category, description, image_url, stock, is_available) VALUES
-- ('Pink Rose Elegance', 'pink-rose-elegance', 185000, 'Romantis', 'Bouquet mawar pink premium', 'https://...', 15, true),
-- ('White Lily Symphony', 'white-lily-symphony', 245000, 'Pernikahan', 'Rangkaian lily putih elegan', 'https://...', 10, true);

-- ==========================================
-- NOTES FOR FUTURE PAYMENT GATEWAY INTEGRATION
-- ==========================================
-- Ketika menambahkan payment gateway, tambahkan:
-- 1. Kolom payment_method di tabel orders
-- 2. Tabel payments untuk tracking pembayaran
-- 3. Kolom payment_reference untuk ID dari gateway
-- 
-- CREATE TABLE payments (
--     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--     order_id UUID NOT NULL REFERENCES orders(id),
--     amount INTEGER NOT NULL,
--     payment_method VARCHAR(50) NOT NULL,
--     payment_reference VARCHAR(255),
--     status VARCHAR(20) NOT NULL,
--     paid_at TIMESTAMPTZ,
--     created_at TIMESTAMPTZ DEFAULT NOW()
-- );
