-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  colors TEXT[] DEFAULT '{}',
  specs TEXT[] DEFAULT '{}',
  price NUMERIC(10, 2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create product images table (for multiple images per product)
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_info table
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL UNIQUE, -- 'phone', 'email', 'address', 'social'
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  icon TEXT,
  href TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin users table (for authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Insert default products
INSERT INTO products (name, category, description, image, colors, specs, price, is_active) VALUES
('كابلات كهربائية 1.5mm', 'كابلات', 'كابلات كهربائية عالية الجودة مقاس 1.5mm، مطابقة لمعايير ISO', '/images/product-cables-colorful.jpg', ARRAY['أحمر', 'أزرق', 'أصفر', 'أخضر'], ARRAY['مقاس: 1.5mm', 'طول: 100م', 'جودة: ISO'], 25.00, true),
('كابلات كهربائية 2.5mm', 'كابلات', 'كابلات كهربائية مقاس 2.5mm للاستخدامات الثقيلة', '/images/product-cables-colorful.jpg', ARRAY['أحمر', 'أزرق', 'أسود'], ARRAY['مقاس: 2.5mm', 'طول: 100م', 'جودة: ISO'], 40.00, true),
('أسلاك كهربائية متعددة الألوان', 'أسلاك', 'أسلاك كهربائية بألوان متعددة، مثالية للتركيبات المنزلية', '/images/product-wires-bundle.jpg', ARRAY['متعدد الألوان'], ARRAY['مقاسات متنوعة', 'طول: 100م', 'نحاس نقي'], 30.00, true),
('أسلاك كهربائية صناعية', 'أسلاك', 'أسلاك كهربائية للاستخدامات الصناعية والتجارية', '/images/product-wires-bundle.jpg', ARRAY['أحمر', 'أزرق', 'أصفر'], ARRAY['مقاسات كبيرة', 'مقاومة عالية', 'جودة صناعية'], 50.00, true)
ON CONFLICT DO NOTHING;

-- Insert default contact info
INSERT INTO contact_info (type, label, value, icon, href, display_order) VALUES
('email', 'البريد الإلكتروني', 'starcommercialcenter@gmail.com', 'Mail', 'mailto:starcommercialcenter@gmail.com', 1),
('phone', 'رقم الهاتف', '+963 944 734 084', 'Phone', 'tel:+963944734084', 2),
('phone', 'رقم بديل', '+90 534 979 68 32', 'Phone', 'tel:+905349796832', 3),
('address', 'الموقع', 'حلب العويجة، سوريا', 'MapPin', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 4),
('social', 'WhatsApp', 'قناة واتساب', 'MessageCircle', 'https://whatsapp.com/channel/0029Va7oyepF1YlPOn2IjE33', 5),
('social', 'Facebook', 'فيسبوك', 'Facebook', 'https://www.facebook.com/share/1CeTCuhHQA/', 6),
('social', 'Instagram', 'انستجرام', 'Instagram', 'https://www.instagram.com/star.center7?igsh=MWdhZWNvbnNkY3g2dg==', 7),
('social', 'TikTok', 'تيك توك', 'Music2', 'https://www.tiktok.com/@starcenter6?_t=ZS-90s4MinusnB&_r=1', 8),
('social', 'Twitter', 'تويتر', 'Twitter', 'https://x.com/StarCenter50?t=UTRO8WEe4chyLfl1Cw8zpQ&s=09', 9),
('social', 'Maps', 'موقع الخرائط', 'MapPinIcon', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 10),
('social', 'Shop', 'موقع التسوق', 'ShoppingCart', 'https://mytopcard.com/najm12', 11)
ON CONFLICT (type) DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_contact_info_type ON contact_info(type);
CREATE INDEX IF NOT EXISTS idx_contact_info_is_active ON contact_info(is_active);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can view active products" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view product images" ON product_images
  FOR SELECT USING (true);

CREATE POLICY "Public can view active contact info" ON contact_info
  FOR SELECT USING (is_active = true);

-- Admin policies (authenticated users can do everything)
CREATE POLICY "Authenticated users can manage products" ON products
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage product images" ON product_images
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage contact info" ON contact_info
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view admin users" ON admin_users
  FOR SELECT USING (auth.role() = 'authenticated');
