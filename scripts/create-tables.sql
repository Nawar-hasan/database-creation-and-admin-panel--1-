-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  specs TEXT[] DEFAULT '{}',
  colors TEXT[] DEFAULT '{}',
  price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create product_images table
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create contact_info table
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  label TEXT NOT NULL,
  type TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_contact_info_key ON contact_info(key);

-- Insert default contact info
INSERT INTO contact_info (key, value, label, type) VALUES
  ('email', 'starcommercialcenter@gmail.com', 'البريد الإلكتروني', 'email'),
  ('phone1', '+963 944 734 084', 'رقم الهاتف الأول', 'phone'),
  ('phone2', '+90 534 979 68 32', 'رقم الهاتف الثاني', 'phone'),
  ('address', 'حلب العويجة، سوريا', 'العنوان', 'address'),
  ('map_url', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 'رابط الخريطة', 'url'),
  ('facebook', 'https://www.facebook.com/share/1CeTCuhHQA/', 'Facebook', 'social'),
  ('instagram', 'https://www.instagram.com/star.center7?igsh=MWdhZWNvbnNkY3g2dg==', 'Instagram', 'social'),
  ('tiktok', 'https://www.tiktok.com/@starcenter6?_t=ZS-90s4MinusnB&_r=1', 'TikTok', 'social'),
  ('twitter', 'https://x.com/StarCenter50?t=UTRO8WEe4chyLfl1Cw8zpQ&s=09', 'Twitter/X', 'social'),
  ('whatsapp', 'https://whatsapp.com/channel/0029Va7oyepF1YlPOn2IjE33', 'WhatsApp', 'social'),
  ('shop_url', 'https://mytopcard.com/najm12', 'موقع التسوق', 'url')
ON CONFLICT (key) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, category, description, specs, colors, is_active) VALUES
  ('كابلات كهربائية 1.5mm', 'كابلات', 'كابلات كهربائية عالية الجودة مقاس 1.5mm، مطابقة لمعايير ISO', 
   ARRAY['مقاس: 1.5mm', 'طول: 100م', 'جودة: ISO'], 
   ARRAY['أحمر', 'أزرق', 'أصفر', 'أخضر'], true),
  ('كابلات كهربائية 2.5mm', 'كابلات', 'كابلات كهربائية مقاس 2.5mm للاستخدامات الثقيلة', 
   ARRAY['مقاس: 2.5mm', 'طول: 100م', 'جودة: ISO'], 
   ARRAY['أحمر', 'أزرق', 'أسود'], true),
  ('أسلاك كهربائية متعددة الألوان', 'أسلاك', 'أسلاك كهربائية بألوان متعددة، مثالية للتركيبات المنزلية', 
   ARRAY['مقاسات متنوعة', 'طول: 100م', 'نحاس نقي'], 
   ARRAY['متعدد الألوان'], true),
  ('أسلاك كهربائية صناعية', 'أسلاك', 'أسلاك كهربائية للاستخدامات الصناعية والتجارية', 
   ARRAY['مقاسات كبيرة', 'مقاومة عالية', 'جودة صناعية'], 
   ARRAY['أحمر', 'أزرق', 'أصفر'], true)
ON CONFLICT DO NOTHING;

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can read active products" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read product images" ON product_images
  FOR SELECT USING (true);

CREATE POLICY "Public can read contact info" ON contact_info
  FOR SELECT USING (true);
