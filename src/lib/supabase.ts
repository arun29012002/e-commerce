import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Store = {
  id: string;
  name: string;
  slug: string;
  domain: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  description: string | null;
  status: string;
  settings: Record<string, unknown>;
  theme_settings: Record<string, unknown>;
  created_at: string;
};

export type Category = {
  id: string;
  store_id: string;
  name: string;
  slug: string;
  description: string | null;
  parent_id: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
};

export type Brand = {
  id: string;
  store_id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  website_url: string | null;
  is_active: boolean;
  created_at: string;
};

export type Product = {
  id: string;
  store_id: string;
  category_id: string | null;
  brand_id: string | null;
  name: string;
  slug: string;
  sku: string | null;
  description: string | null;
  short_description: string | null;
  price: number;
  compare_at_price: number | null;
  cost_price: number | null;
  tax_rate: number;
  weight: number | null;
  weight_unit: string;
  inventory_quantity: number;
  inventory_policy: string;
  track_inventory: boolean;
  allow_backorders: boolean;
  status: string;
  product_type: string;
  tags: string[];
  attributes: Record<string, unknown>;
  seo_title: string | null;
  seo_description: string | null;
  seo_slug: string | null;
  rating_average: number;
  rating_count: number;
  sales_count: number;
  is_featured: boolean;
  is_bestseller: boolean;
  created_at: string;
  category?: Category;
  brand?: Brand;
  variants?: ProductVariant[];
  images?: ProductImage[];
  reviews?: Review[];
};

export type ProductVariant = {
  id: string;
  product_id: string;
  title: string;
  sku: string | null;
  price: number | null;
  compare_at_price: number | null;
  cost_price: number | null;
  inventory_quantity: number;
  weight: number | null;
  options: Record<string, unknown>;
  is_active: boolean;
  image_url: string | null;
  created_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  variant_id: string | null;
  url: string;
  alt_text: string | null;
  sort_order: number;
  created_at: string;
};

export type Customer = {
  id: string;
  store_id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  customer_group: string;
  tags: string[];
  is_verified: boolean;
  is_vip: boolean;
  total_orders: number;
  total_spent: number;
  reward_points: number;
  wallet_balance: number;
  addresses: unknown[];
  preferences: Record<string, unknown>;
  last_login_at: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  store_id: string;
  customer_id: string | null;
  order_number: string;
  status: string;
  payment_status: string;
  fulfillment_status: string;
  subtotal: number;
  discount_total: number;
  tax_total: number;
  shipping_total: number;
  total: number;
  currency: string;
  coupon_code: string | null;
  shipping_address: Record<string, unknown> | null;
  billing_address: Record<string, unknown> | null;
  shipping_method: string | null;
  tracking_number: string | null;
  tracking_url: string | null;
  notes: string | null;
  customer_notes: string | null;
  internal_notes: string | null;
  created_at: string;
  items?: OrderItem[];
  customer?: Customer;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  product_name: string;
  variant_title: string | null;
  sku: string | null;
  quantity: number;
  price: number;
  original_price: number | null;
  tax_amount: number;
  discount_amount: number;
  total: number;
  image_url: string | null;
  created_at: string;
};

export type Coupon = {
  id: string;
  store_id: string;
  code: string;
  description: string | null;
  discount_type: string;
  discount_value: number;
  min_purchase_amount: number;
  max_discount_amount: number | null;
  usage_limit: number | null;
  usage_count: number;
  per_customer_limit: number | null;
  starts_at: string | null;
  expires_at: string | null;
  applies_to: string;
  applies_to_ids: string[];
  customer_groups: string[];
  is_active: boolean;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string;
  customer_id: string | null;
  customer_name: string | null;
  rating: number;
  title: string | null;
  content: string | null;
  is_verified_purchase: boolean;
  is_approved: boolean;
  helpful_count: number;
  images: string[];
  created_at: string;
};

export type Page = {
  id: string;
  store_id: string;
  title: string;
  slug: string;
  content: string | null;
  excerpt: string | null;
  template: string;
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

export type Blog = {
  id: string;
  store_id: string;
  title: string;
  slug: string;
  content: string | null;
  excerpt: string | null;
  featured_image: string | null;
  author_name: string | null;
  author_email: string | null;
  category: string | null;
  tags: string[];
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
  published_at: string | null;
  view_count: number;
  created_at: string;
};

export type Menu = {
  id: string;
  store_id: string;
  name: string;
  location: string;
  items: MenuItem[];
  is_active: boolean;
  created_at: string;
};

export type MenuItem = {
  label: string;
  url: string;
  type: string;
  children?: MenuItem[];
};

export type Notification = {
  id: string;
  store_id: string;
  type: string;
  title: string;
  message: string | null;
  is_read: boolean;
  action_url: string | null;
  created_at: string;
};

export type Analytics = {
  id: string;
  store_id: string;
  date: string;
  total_sales: number;
  total_orders: number;
  total_customers: number;
  average_order_value: number;
  conversion_rate: number;
  page_views: number;
  unique_visitors: number;
  created_at: string;
};
