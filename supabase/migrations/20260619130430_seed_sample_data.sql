/*
# Seed Sample E-Commerce Data

1. Sample Categories (Electronics, Clothing, Home & Garden)
2. Sample Brands
3. Sample Products with variants and images
4. Sample Customers
5. Sample Orders
6. Sample Coupons
7. Sample Reviews
8. Sample Pages and Blogs
9. Sample Menus
10. Sample Analytics
*/

-- Get the default store ID
DO $$
DECLARE
  store_uuid uuid;
  cat_electronics uuid;
  cat_clothing uuid;
  cat_home uuid;
  cat_phones uuid;
  cat_laptops uuid;
  brand_apple uuid;
  brand_samsung uuid;
  brand_nike uuid;
  brand_adidas uuid;
  brand_sony uuid;
BEGIN
  SELECT id INTO store_uuid FROM stores WHERE slug = 'main-store' LIMIT 1;
  
  IF store_uuid IS NULL THEN
    RETURN;
  END IF;

  -- Categories
  INSERT INTO categories (store_id, name, slug, description, image_url, sort_order) VALUES
  (store_uuid, 'Electronics', 'electronics', 'Latest gadgets and tech', 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800', 1),
  (store_uuid, 'Clothing', 'clothing', 'Fashion for everyone', 'https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg?auto=compress&cs=tinysrgb&w=800', 2),
  (store_uuid, 'Home & Garden', 'home-garden', 'Everything for your home', 'https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=800', 3)
  ON CONFLICT DO NOTHING;

  SELECT id INTO cat_electronics FROM categories WHERE slug = 'electronics' AND store_id = store_uuid;
  SELECT id INTO cat_clothing FROM categories WHERE slug = 'clothing' AND store_id = store_uuid;
  SELECT id INTO cat_home FROM categories WHERE slug = 'home-garden' AND store_id = store_uuid;

  -- Subcategories
  INSERT INTO categories (store_id, name, slug, description, parent_id, sort_order) VALUES
  (store_uuid, 'Phones', 'phones', 'Smartphones and accessories', cat_electronics, 1),
  (store_uuid, 'Laptops', 'laptops', 'Notebooks and ultrabooks', cat_electronics, 2),
  (store_uuid, 'Men', 'men', 'Mens fashion', cat_clothing, 1),
  (store_uuid, 'Women', 'women', 'Womens fashion', cat_clothing, 2),
  (store_uuid, 'Furniture', 'furniture', 'Home furniture', cat_home, 1)
  ON CONFLICT DO NOTHING;

  SELECT id INTO cat_phones FROM categories WHERE slug = 'phones' AND store_id = store_uuid;
  SELECT id INTO cat_laptops FROM categories WHERE slug = 'laptops' AND store_id = store_uuid;

  -- Brands
  INSERT INTO brands (store_id, name, slug, description, logo_url) VALUES
  (store_uuid, 'Apple', 'apple', 'Premium technology products', 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200'),
  (store_uuid, 'Samsung', 'samsung', 'Innovative electronics', 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200'),
  (store_uuid, 'Nike', 'nike', 'Just Do It', 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200'),
  (store_uuid, 'Adidas', 'adidas', 'Impossible is Nothing', 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200'),
  (store_uuid, 'Sony', 'sony', 'Make Believe', 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200')
  ON CONFLICT DO NOTHING;

  SELECT id INTO brand_apple FROM brands WHERE slug = 'apple' AND store_id = store_uuid;
  SELECT id INTO brand_samsung FROM brands WHERE slug = 'samsung' AND store_id = store_uuid;
  SELECT id INTO brand_nike FROM brands WHERE slug = 'nike' AND store_id = store_uuid;
  SELECT id INTO brand_adidas FROM brands WHERE slug = 'adidas' AND store_id = store_uuid;
  SELECT id INTO brand_sony FROM brands WHERE slug = 'sony' AND store_id = store_uuid;

  -- Products
  INSERT INTO products (store_id, category_id, brand_id, name, slug, sku, description, short_description, price, compare_at_price, inventory_quantity, status, product_type, tags, is_featured, is_bestseller, rating_average, rating_count, sales_count) VALUES
  (store_uuid, cat_phones, brand_apple, 'iPhone 15 Pro Max', 'iphone-15-pro-max', 'APL-IP15PM-001', 'The most powerful iPhone ever with A17 Pro chip, titanium design, and advanced camera system.', 'Premium flagship smartphone with titanium design', 1199.00, 1299.00, 150, 'active', 'physical', ARRAY['smartphone', 'flagship', '5g'], true, true, 4.8, 342, 1250),
  (store_uuid, cat_phones, brand_samsung, 'Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'SAM-S24U-001', 'The ultimate Galaxy experience with S Pen, 200MP camera, and AI features.', 'Ultimate Galaxy with S Pen and AI', 1299.00, 1399.00, 89, 'active', 'physical', ARRAY['smartphone', 'flagship', 's-pen'], true, true, 4.7, 218, 980),
  (store_uuid, cat_laptops, brand_apple, 'MacBook Pro 16 M3 Max', 'macbook-pro-16-m3-max', 'APL-MBP16-M3M', 'Supercharged by M3 Max chip with 16-core CPU and 40-core GPU.', 'Pro laptop with M3 Max chip', 3499.00, 3799.00, 45, 'active', 'physical', ARRAY['laptop', 'pro', 'm3'], true, false, 4.9, 156, 420),
  (store_uuid, cat_clothing, brand_nike, 'Nike Air Max 90', 'nike-air-max-90', 'NK-AM90-001', 'Iconic design with visible Air cushioning for all-day comfort.', 'Iconic Air Max with visible cushioning', 130.00, 150.00, 300, 'active', 'physical', ARRAY['shoes', 'sneakers', 'running'], false, true, 4.6, 892, 3400),
  (store_uuid, cat_clothing, brand_adidas, 'Adidas Ultraboost 23', 'adidas-ultraboost-23', 'AD-UB23-001', 'Energy return running shoes with Boost midsole technology.', 'Energy return running shoes', 180.00, 200.00, 220, 'active', 'physical', ARRAY['shoes', 'running', 'boost'], false, false, 4.5, 567, 2100),
  (store_uuid, cat_home, NULL, 'Ergonomic Office Chair', 'ergonomic-office-chair', 'FURN-EOC-001', 'Premium ergonomic chair with lumbar support and adjustable armrests.', 'Premium ergonomic office chair', 399.00, 499.00, 75, 'active', 'physical', ARRAY['furniture', 'office', 'ergonomic'], true, false, 4.4, 234, 890),
  (store_uuid, cat_electronics, brand_sony, 'Sony WH-1000XM5', 'sony-wh-1000xm5', 'SNY-WH1000XM5', 'Industry-leading noise canceling headphones with 30-hour battery.', 'Best noise canceling headphones', 348.00, 399.00, 180, 'active', 'physical', ARRAY['headphones', 'noise-canceling', 'wireless'], false, true, 4.7, 1203, 5600),
  (store_uuid, cat_phones, brand_apple, 'iPhone 15', 'iphone-15', 'APL-IP15-001', 'Dynamic Island, A16 Bionic, and advanced dual-camera system.', 'Dynamic Island with A16 Bionic', 799.00, 899.00, 250, 'active', 'physical', ARRAY['smartphone', '5g'], false, false, 4.6, 567, 2100)
  ON CONFLICT DO NOTHING;

  -- Insert product variants for iPhone
  INSERT INTO product_variants (product_id, title, sku, price, inventory_quantity, options)
  SELECT p.id, 'Natural Titanium - 256GB', 'APL-IP15PM-NT-256', 1199.00, 50, '{"color": "Natural Titanium", "storage": "256GB"}'
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_variants (product_id, title, sku, price, inventory_quantity, options)
  SELECT p.id, 'Blue Titanium - 512GB', 'APL-IP15PM-BT-512', 1399.00, 30, '{"color": "Blue Titanium", "storage": "512GB"}'
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_variants (product_id, title, sku, price, inventory_quantity, options)
  SELECT p.id, 'Black Titanium - 1TB', 'APL-IP15PM-BT-1TB', 1599.00, 20, '{"color": "Black Titanium", "storage": "1TB"}'
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  -- Insert product images
  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/575000/pexels-photo-575000.jpeg?auto=compress&cs=tinysrgb&w=800', 'iPhone 15 Pro Max front view', 1
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800', 'iPhone 15 Pro Max side view', 2
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg?auto=compress&cs=tinysrgb&w=800', 'Samsung Galaxy S24 Ultra', 1
  FROM products p WHERE p.slug = 'samsung-galaxy-s24-ultra'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800', 'MacBook Pro 16', 1
  FROM products p WHERE p.slug = 'macbook-pro-16-m3-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/1549186/pexels-photo-1549186.jpeg?auto=compress&cs=tinysrgb&w=800', 'Nike Air Max 90', 1
  FROM products p WHERE p.slug = 'nike-air-max-90'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'Adidas Ultraboost', 1
  FROM products p WHERE p.slug = 'adidas-ultraboost-23'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ergonomic Office Chair', 1
  FROM products p WHERE p.slug = 'ergonomic-office-chair'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800', 'Sony WH-1000XM5', 1
  FROM products p WHERE p.slug = 'sony-wh-1000xm5'
  ON CONFLICT DO NOTHING;

  INSERT INTO product_images (product_id, url, alt_text, sort_order)
  SELECT p.id, 'https://images.pexels.com/photos/1042140/pexels-photo-1042140.jpeg?auto=compress&cs=tinysrgb&w=800', 'iPhone 15', 1
  FROM products p WHERE p.slug = 'iphone-15'
  ON CONFLICT DO NOTHING;

  -- Sample Customers
  INSERT INTO customers (store_id, email, first_name, last_name, phone, customer_group, total_orders, total_spent, reward_points) VALUES
  (store_uuid, 'john.doe@example.com', 'John', 'Doe', '+1-555-0101', 'vip', 12, 4599.00, 2300),
  (store_uuid, 'jane.smith@example.com', 'Jane', 'Smith', '+1-555-0102', 'default', 5, 1299.00, 650),
  (store_uuid, 'mike.johnson@example.com', 'Mike', 'Johnson', '+1-555-0103', 'default', 3, 699.00, 350),
  (store_uuid, 'sarah.williams@example.com', 'Sarah', 'Williams', '+1-555-0104', 'vip', 8, 2899.00, 1450),
  (store_uuid, 'david.brown@example.com', 'David', 'Brown', '+1-555-0105', 'default', 1, 130.00, 65)
  ON CONFLICT DO NOTHING;

  -- Sample Orders
  INSERT INTO orders (store_id, order_number, status, payment_status, fulfillment_status, subtotal, discount_total, tax_total, shipping_total, total, currency, shipping_method, created_at) VALUES
  (store_uuid, 'ORD-2024-0001', 'delivered', 'paid', 'fulfilled', 1199.00, 0, 95.92, 0, 1294.92, 'USD', 'Free Shipping', now() - interval '2 days'),
  (store_uuid, 'ORD-2024-0002', 'shipped', 'paid', 'partial', 2498.00, 100.00, 191.84, 15.00, 2604.84, 'USD', 'Express', now() - interval '1 day'),
  (store_uuid, 'ORD-2024-0003', 'processing', 'paid', 'unfulfilled', 399.00, 0, 31.92, 25.00, 455.92, 'USD', 'Standard', now() - interval '5 hours'),
  (store_uuid, 'ORD-2024-0004', 'pending', 'pending', 'unfulfilled', 130.00, 0, 10.40, 10.00, 150.40, 'USD', 'Standard', now() - interval '30 minutes'),
  (store_uuid, 'ORD-2024-0005', 'delivered', 'paid', 'fulfilled', 348.00, 0, 27.84, 0, 375.84, 'USD', 'Free Shipping', now() - interval '5 days')
  ON CONFLICT DO NOTHING;

  -- Sample Coupons
  INSERT INTO coupons (store_id, code, description, discount_type, discount_value, min_purchase_amount, usage_limit, is_active) VALUES
  (store_uuid, 'WELCOME20', '20% off your first order', 'percentage', 20.00, 50.00, 1000, true),
  (store_uuid, 'FLASH50', '$50 off orders over $200', 'fixed_amount', 50.00, 200.00, 500, true),
  (store_uuid, 'FREESHIP', 'Free shipping on all orders', 'free_shipping', 0, 0, NULL, true),
  (store_uuid, 'VIP25', '25% off for VIP customers', 'percentage', 25.00, 100.00, NULL, true)
  ON CONFLICT DO NOTHING;

  -- Sample Reviews
  INSERT INTO reviews (product_id, customer_name, rating, title, content, is_verified_purchase, is_approved, helpful_count)
  SELECT p.id, 'John D.', 5, 'Absolutely amazing phone!', 'The titanium design feels premium and the camera system is incredible. Battery life is outstanding.', true, true, 45
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO reviews (product_id, customer_name, rating, title, content, is_verified_purchase, is_approved, helpful_count)
  SELECT p.id, 'Sarah W.', 4, 'Great but expensive', 'Amazing performance but the price is steep. Worth it if you need the best.', true, true, 23
  FROM products p WHERE p.slug = 'iphone-15-pro-max'
  ON CONFLICT DO NOTHING;

  INSERT INTO reviews (product_id, customer_name, rating, title, content, is_verified_purchase, is_approved, helpful_count)
  SELECT p.id, 'Mike J.', 5, 'Best noise canceling ever', 'These headphones block out everything. Perfect for flights and focused work.', true, true, 67
  FROM products p WHERE p.slug = 'sony-wh-1000xm5'
  ON CONFLICT DO NOTHING;

  -- Sample Pages
  INSERT INTO pages (store_id, title, slug, content, is_published, sort_order) VALUES
  (store_uuid, 'About Us', 'about-us', '<h2>About Our Store</h2><p>We are dedicated to providing the best products at competitive prices.</p>', true, 1),
  (store_uuid, 'Contact Us', 'contact-us', '<h2>Get in Touch</h2><p>Email us at support@store.com or call 1-800-STORE</p>', true, 2),
  (store_uuid, 'Shipping Policy', 'shipping-policy', '<h2>Shipping Information</h2><p>Free shipping on orders over $50. Express available.</p>', true, 3),
  (store_uuid, 'Returns & Exchanges', 'returns', '<h2>Return Policy</h2><p>30-day return window for all products.</p>', true, 4)
  ON CONFLICT DO NOTHING;

  -- Sample Blogs
  INSERT INTO blogs (store_id, title, slug, content, excerpt, featured_image, author_name, category, is_published, published_at) VALUES
  (store_uuid, 'Top 10 Tech Gadgets of 2024', 'top-10-tech-gadgets-2024', '<p>Discover the most innovative tech gadgets...</p>', 'The best tech gadgets you need this year', 'https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=800', 'Tech Team', 'Technology', true, now() - interval '3 days'),
  (store_uuid, 'How to Choose the Perfect Running Shoes', 'choose-running-shoes', '<p>Finding the right running shoes...</p>', 'A complete guide to choosing running shoes', 'https://images.pexels.com/photos/2524739/pexels-photo-2524739.jpeg?auto=compress&cs=tinysrgb&w=800', 'Fitness Expert', 'Fitness', true, now() - interval '7 days'),
  (store_uuid, 'Home Office Setup Guide', 'home-office-setup', '<p>Create the perfect workspace...</p>', 'Essential tips for your home office', 'https://images.pexels.com/photos/1957474/pexels-photo-1957474.jpeg?auto=compress&cs=tinysrgb&w=800', 'Design Team', 'Lifestyle', true, now() - interval '14 days')
  ON CONFLICT DO NOTHING;

  -- Sample Menus
  INSERT INTO menus (store_id, name, location, items, is_active) VALUES
  (store_uuid, 'Main Navigation', 'header', '[
    {"label": "Home", "url": "/", "type": "link"},
    {"label": "Shop", "url": "/shop", "type": "link", "children": [
      {"label": "Electronics", "url": "/shop/electronics", "type": "link"},
      {"label": "Clothing", "url": "/shop/clothing", "type": "link"},
      {"label": "Home & Garden", "url": "/shop/home-garden", "type": "link"}
    ]},
    {"label": "Blog", "url": "/blog", "type": "link"},
    {"label": "About", "url": "/pages/about-us", "type": "link"},
    {"label": "Contact", "url": "/pages/contact-us", "type": "link"}
  ]', true)
  ON CONFLICT DO NOTHING;

  -- Sample Analytics
  INSERT INTO analytics (store_id, date, total_sales, total_orders, total_customers, average_order_value, page_views, unique_visitors) VALUES
  (store_uuid, CURRENT_DATE, 4520.00, 12, 8, 376.67, 3240, 1850),
  (store_uuid, CURRENT_DATE - 1, 3890.00, 10, 6, 389.00, 2890, 1620),
  (store_uuid, CURRENT_DATE - 2, 5210.00, 14, 9, 372.14, 3560, 1980),
  (store_uuid, CURRENT_DATE - 3, 3150.00, 8, 5, 393.75, 2450, 1380),
  (store_uuid, CURRENT_DATE - 4, 4780.00, 13, 7, 367.69, 3120, 1750),
  (store_uuid, CURRENT_DATE - 5, 2890.00, 7, 4, 412.86, 1980, 1120),
  (store_uuid, CURRENT_DATE - 6, 4120.00, 11, 6, 374.55, 2780, 1540)
  ON CONFLICT DO NOTHING;

  -- Sample Notifications
  INSERT INTO notifications (store_id, type, title, message, is_read, action_url) VALUES
  (store_uuid, 'order', 'New Order Received', 'Order #ORD-2024-0004 has been placed', false, '/admin/orders/ORD-2024-0004'),
  (store_uuid, 'order', 'Order Shipped', 'Order #ORD-2024-0002 has been shipped', false, '/admin/orders/ORD-2024-0002'),
  (store_uuid, 'customer', 'New VIP Customer', 'Sarah Williams has been upgraded to VIP', true, '/admin/customers'),
  (store_uuid, 'product', 'Low Stock Alert', 'iPhone 15 Pro Max is running low (50 left)', false, '/admin/products'),
  (store_uuid, 'system', 'System Update', 'Platform updated to v2.1.0', true, '/admin/settings')
  ON CONFLICT DO NOTHING;

END $$;
