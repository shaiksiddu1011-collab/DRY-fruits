# JNS Dry Fruits Store

Next.js storefront connected to the existing Supabase project.

## Setup
1. Use Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Supabase Project Settings → API Keys. Use the publishable key only; never expose a service-role/secret key.
4. Run `npm install` and `npm run dev`.

Supabase project: `ndfnshgnzggogakpysvz` (https://ndfnshgnzggogakpysvz.supabase.co).

The app uses existing `profiles`, `categories`, `products`, `cart_items`, `orders`, `order_items`, `product-images` storage and `place_order_from_cart` RPC. The admin dashboard verifies `profiles.role = 'admin'`. Products are not fabricated; add real stock and prices in Admin. Checkout is cash-on-delivery only and uses the database checkout RPC. Shipping is currently passed as ₹0; confirm the shipping policy before accepting live orders. Configure Supabase Auth redirect URLs for local and production domains before launch.