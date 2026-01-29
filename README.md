# Sekuntum by FA - Premium Bouquet Shop

A beautiful, mobile-first website catalog for Sekuntum by FA, a premium flower bouquet shop based in Klang, Selangor, Malaysia.

## 🌸 Features

- **Product Catalog** - Browse beautiful bouquet arrangements
- **Shopping Cart** - Add items, update quantities, persisted in localStorage
- **WhatsApp Checkout** - Order directly via WhatsApp with formatted message
- **Mobile-First Design** - Optimized for mobile devices
- **Order Persistence** - Orders saved locally before WhatsApp redirect

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Development
The development server runs at `http://localhost:5173`

## 📁 Project Structure

```
sekuntumbyfa/
├── index.html              # Entry HTML with SEO meta tags
├── package.json            # Dependencies & scripts
├── vite.config.ts          # Vite configuration
├── vercel.json             # Vercel deployment config
│
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Main application
    ├── index.css           # Global styles & animations
    │
    ├── components/         # UI Components
    │   ├── Header.tsx      # Navigation bar
    │   ├── Hero.tsx        # Hero section
    │   ├── Products.tsx    # Product grid with filters
    │   ├── ProductCard.tsx # Individual product card
    │   ├── Cart.tsx        # Shopping cart sidebar
    │   ├── CheckoutModal.tsx # Checkout form
    │   ├── About.tsx       # About section
    │   ├── Contact.tsx     # Contact information
    │   ├── Footer.tsx      # Footer
    │   └── Toast.tsx       # Notification toast
    │
    ├── hooks/
    │   └── useCart.ts      # Cart state management
    │
    ├── types/
    │   └── index.ts        # TypeScript definitions
    │
    ├── data/
    │   └── products.ts     # Product data & business info
    │
    ├── lib/
    │   ├── api.ts          # Checkout API & validation
    │   └── database-schema.sql  # Supabase schema (future)
    │
    └── utils/
        └── cn.ts           # Tailwind class merger
```

## ⚙️ Configuration

### Business Information
Edit `src/data/products.ts` to update:

```typescript
export const businessInfo = {
  name: 'Sekuntum by FA',
  tagline: 'Premium Bouquets for Your Special Moments',
  phone: '601127240842',        // WhatsApp number
  email: 'hello@sekuntumbyfa.com',
  instagram: '@sekuntumbyfa',
  address: 'Klang, Selangor, Malaysia',
  currency: 'RM',
  deliveryFee: 10,
  freeDeliveryMinimum: 200
};
```

### Products
Add or modify products in the `products` array in `src/data/products.ts`

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel auto-detects Vite and deploys

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main
```

### Environment Variables (Optional)
For future Supabase integration:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

## 📱 Checkout Flow

1. Customer browses products
2. Adds items to cart (saved to localStorage)
3. Opens cart and clicks checkout
4. Fills customer information form
5. Order is saved to localStorage
6. Unique order code is generated (SKT-XXXXX)
7. WhatsApp opens with formatted order message
8. Customer confirms order via WhatsApp

**Order data is never lost** - saved before WhatsApp redirect.

## 🔮 Future Enhancements

### Database Integration (Supabase)
Schema is ready in `src/lib/database-schema.sql`:
- Orders table
- Order items table
- Products table
- Row Level Security

### Payment Gateway
Architecture is ready for future payment integration:
- Payment status field in order
- Webhook endpoints structure

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **State**: React Hooks + localStorage

## 📄 License

© 2024 Sekuntum by FA. All rights reserved.
