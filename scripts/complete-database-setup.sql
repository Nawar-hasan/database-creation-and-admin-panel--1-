-- ============================================
-- مركز النجم لصناعة الكابلات والأسلاك الكهربائية
-- Star Center for Cables and Electrical Wires
-- إعداد قاعدة البيانات الكاملة
-- ============================================

-- ========== حذف الجداول إذا كانت موجودة ==========
DROP TABLE IF EXISTS product_images CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS contact_info CASCADE;
DROP TABLE IF EXISTS admin_sessions CASCADE;
DROP TABLE IF EXISTS admin_users CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;
DROP TABLE IF EXISTS customer_inquiries CASCADE;

-- ========== 1. جدول المنتجات ==========
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_en TEXT,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  description_en TEXT,
  image TEXT DEFAULT '/images/product-cables-colorful.jpg',
  specs TEXT[] DEFAULT '{}',
  colors TEXT[] DEFAULT '{}',
  price NUMERIC(10, 2) DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  stock_status TEXT DEFAULT 'available' CHECK (stock_status IN ('available', 'limited', 'out_of_stock')),
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 2. جدول صور المنتجات ==========
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  is_primary BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 3. جدول معلومات الاتصال ==========
CREATE TABLE contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  label TEXT NOT NULL,
  label_en TEXT,
  type TEXT NOT NULL CHECK (type IN ('email', 'phone', 'address', 'social', 'url')),
  icon TEXT,
  href TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 4. جدول المستخدمين الإداريين ==========
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'editor')),
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 5. جدول جلسات الإدارة ==========
CREATE TABLE admin_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  session_token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 6. جدول إعدادات الموقع ==========
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  type TEXT DEFAULT 'text' CHECK (type IN ('text', 'number', 'boolean', 'json', 'image')),
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== 7. جدول استفسارات العملاء ==========
CREATE TABLE customer_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'closed')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========== إنشاء الفهارس للأداء ==========
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_products_display_order ON products(display_order);
CREATE INDEX idx_products_created_at ON products(created_at DESC);

CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_images_is_primary ON product_images(is_primary);

CREATE INDEX idx_contact_info_key ON contact_info(key);
CREATE INDEX idx_contact_info_type ON contact_info(type);
CREATE INDEX idx_contact_info_is_active ON contact_info(is_active);

CREATE INDEX idx_admin_users_email ON admin_users(email);
CREATE INDEX idx_admin_users_username ON admin_users(username);

CREATE INDEX idx_admin_sessions_token ON admin_sessions(session_token);
CREATE INDEX idx_admin_sessions_user_id ON admin_sessions(user_id);
CREATE INDEX idx_admin_sessions_expires ON admin_sessions(expires_at);

CREATE INDEX idx_customer_inquiries_status ON customer_inquiries(status);
CREATE INDEX idx_customer_inquiries_created_at ON customer_inquiries(created_at DESC);

-- ========== إدراج البيانات الافتراضية ==========

-- معلومات الاتصال
INSERT INTO contact_info (key, value, label, label_en, type, icon, href, display_order) VALUES
  ('email', 'starcommercialcenter@gmail.com', 'البريد الإلكتروني', 'Email', 'email', 'Mail', 'mailto:starcommercialcenter@gmail.com', 1),
  ('phone1', '+963 944 734 084', 'رقم الهاتف الأول', 'Phone 1', 'phone', 'Phone', 'tel:+963944734084', 2),
  ('phone2', '+90 534 979 68 32', 'رقم الهاتف الثاني', 'Phone 2', 'phone', 'Phone', 'tel:+905349796832', 3),
  ('address', 'حلب العويجة، سوريا', 'العنوان', 'Address', 'address', 'MapPin', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 4),
  ('map_url', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 'رابط الخريطة', 'Map Link', 'url', 'Map', 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', 5),
  ('whatsapp', 'https://whatsapp.com/channel/0029Va7oyepF1YlPOn2IjE33', 'قناة واتساب', 'WhatsApp Channel', 'social', 'MessageCircle', 'https://whatsapp.com/channel/0029Va7oyepF1YlPOn2IjE33', 6),
  ('facebook', 'https://www.facebook.com/share/1CeTCuhHQA/', 'فيسبوك', 'Facebook', 'social', 'Facebook', 'https://www.facebook.com/share/1CeTCuhHQA/', 7),
  ('instagram', 'https://www.instagram.com/star.center7?igsh=MWdhZWNvbnNkY3g2dg==', 'انستجرام', 'Instagram', 'social', 'Instagram', 'https://www.instagram.com/star.center7?igsh=MWdhZWNvbnNkY3g2dg==', 8),
  ('tiktok', 'https://www.tiktok.com/@starcenter6?_t=ZS-90s4MinusnB&_r=1', 'تيك توك', 'TikTok', 'social', 'Music2', 'https://www.tiktok.com/@starcenter6?_t=ZS-90s4MinusnB&_r=1', 9),
  ('twitter', 'https://x.com/StarCenter50?t=UTRO8WEe4chyLfl1Cw8zpQ&s=09', 'تويتر', 'Twitter/X', 'social', 'Twitter', 'https://x.com/StarCenter50?t=UTRO8WEe4chyLfl1Cw8zpQ&s=09', 10),
  ('shop_url', 'https://mytopcard.com/najm12', 'موقع التسوق', 'Online Shop', 'url', 'ShoppingCart', 'https://mytopcard.com/najm12', 11);

-- المنتجات
INSERT INTO products (name, name_en, category, description, description_en, image, specs, colors, price, is_featured, is_active, display_order) VALUES
  ('كابلات كهربائية 1.5mm', 'Electrical Cables 1.5mm', 'كابلات', 
   'كابلات كهربائية عالية الجودة مقاس 1.5mm، مطابقة لمعايير ISO العالمية، مصنوعة من النحاس النقي',
   'High quality electrical cables 1.5mm size, ISO certified, made from pure copper',
   '/images/product-cables-colorful.jpg', 
   ARRAY['مقاس: 1.5mm', 'طول: 100م', 'جودة: ISO', 'نحاس نقي 99.9%'], 
   ARRAY['أحمر', 'أزرق', 'أصفر', 'أخضر', 'أسود'], 
   25.00, true, true, 1),
  
  ('كابلات كهربائية 2.5mm', 'Electrical Cables 2.5mm', 'كابلات', 
   'كابلات كهربائية مقاس 2.5mm للاستخدامات الثقيلة والتوصيلات الرئيسية',
   'Electrical cables 2.5mm for heavy duty use and main connections',
   '/images/product-cables-colorful.jpg', 
   ARRAY['مقاس: 2.5mm', 'طول: 100م', 'جودة: ISO', 'مقاومة عالية للحرارة'], 
   ARRAY['أحمر', 'أزرق', 'أسود'], 
   40.00, true, true, 2),
  
  ('كابلات كهربائية 4mm', 'Electrical Cables 4mm', 'كابلات', 
   'كابلات كهربائية مقاس 4mm للاستخدامات الصناعية والمباني الكبيرة',
   'Electrical cables 4mm for industrial use and large buildings',
   '/images/product-cables-colorful.jpg', 
   ARRAY['مقاس: 4mm', 'طول: 100م', 'جودة: ISO', 'عزل مزدوج'], 
   ARRAY['أحمر', 'أزرق', 'أسود', 'أصفر/أخضر'], 
   65.00, false, true, 3),
  
  ('كابلات كهربائية 6mm', 'Electrical Cables 6mm', 'كابلات', 
   'كابلات كهربائية مقاس 6mm للتوصيلات الثقيلة والأحمال العالية',
   'Electrical cables 6mm for heavy connections and high loads',
   '/images/product-cables-colorful.jpg', 
   ARRAY['مقاس: 6mm', 'طول: 50م', 'جودة: ISO', 'تحمل حمل عالي'], 
   ARRAY['أحمر', 'أزرق', 'أسود'], 
   95.00, false, true, 4),
  
  ('أسلاك كهربائية متعددة الألوان', 'Multi-color Electrical Wires', 'أسلاك', 
   'أسلاك كهربائية بألوان متعددة، مثالية للتركيبات المنزلية والتوصيلات الداخلية',
   'Multi-color electrical wires, ideal for home installations and internal wiring',
   '/images/product-wires-bundle.jpg', 
   ARRAY['مقاسات متنوعة', 'طول: 100م', 'نحاس نقي', 'عزل PVC'], 
   ARRAY['متعدد الألوان'], 
   30.00, true, true, 5),
  
  ('أسلاك كهربائية صناعية', 'Industrial Electrical Wires', 'أسلاك', 
   'أسلاك كهربائية للاستخدامات الصناعية والتجارية، مقاومة للحرارة والرطوبة',
   'Electrical wires for industrial and commercial use, heat and moisture resistant',
   '/images/product-wires-bundle.jpg', 
   ARRAY['مقاسات كبيرة', 'مقاومة عالية', 'جودة صناعية', 'عمر افتراضي طويل'], 
   ARRAY['أحمر', 'أزرق', 'أصفر', 'أسود'], 
   50.00, false, true, 6),
  
  ('أسلاك مرنة 1mm', 'Flexible Wires 1mm', 'أسلاك', 
   'أسلاك مرنة مقاس 1mm للتوصيلات الخفيفة والأجهزة المنزلية',
   'Flexible wires 1mm for light connections and home appliances',
   '/images/product-wires-bundle.jpg', 
   ARRAY['مقاس: 1mm', 'طول: 100م', 'مرونة عالية', 'سهل التركيب'], 
   ARRAY['أبيض', 'أسود', 'رمادي'], 
   18.00, false, true, 7),
  
  ('كابلات ثلاثية الأطوار', 'Three-Phase Cables', 'كابلات', 
   'كابلات ثلاثية الأطوار للتوصيلات الكهربائية الصناعية والمحركات',
   'Three-phase cables for industrial electrical connections and motors',
   '/images/product-cables-colorful.jpg', 
   ARRAY['3 أطوار + أرضي', 'مقاسات متعددة', 'جودة صناعية', 'ISO معتمد'], 
   ARRAY['أحمر/أصفر/أزرق'], 
   120.00, true, true, 8);

-- إعدادات الموقع
INSERT INTO site_settings (key, value, type, description) VALUES
  ('site_name', 'مركز النجم', 'text', 'اسم الموقع'),
  ('site_name_en', 'Star Center', 'text', 'Site name in English'),
  ('site_tagline', 'لصناعة الكابلات والأسلاك الكهربائية', 'text', 'شعار الموقع'),
  ('site_tagline_en', 'For Cables and Electrical Wires Manufacturing', 'text', 'Site tagline in English'),
  ('currency', 'USD', 'text', 'العملة الافتراضية'),
  ('vat_rate', '0', 'number', 'نسبة الضريبة'),
  ('show_prices', 'true', 'boolean', 'إظهار الأسعار'),
  ('maintenance_mode', 'false', 'boolean', 'وضع الصيانة'),
  ('hero_title', 'مركز النجم لصناعة الكابلات', 'text', 'عنوان الصفحة الرئيسية'),
  ('hero_subtitle', 'جودة عالية - أسعار منافسة - خدمة متميزة', 'text', 'العنوان الفرعي'),
  ('about_text', 'نحن متخصصون في صناعة وتوريد الكابلات والأسلاك الكهربائية عالية الجودة منذ أكثر من 15 عاماً', 'text', 'نص من نحن');

-- ========== تفعيل Row Level Security ==========
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_inquiries ENABLE ROW LEVEL SECURITY;

-- ========== سياسات الوصول العام (القراءة فقط) ==========
CREATE POLICY "products_public_read" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "product_images_public_read" ON product_images
  FOR SELECT USING (true);

CREATE POLICY "contact_info_public_read" ON contact_info
  FOR SELECT USING (is_active = true);

CREATE POLICY "site_settings_public_read" ON site_settings
  FOR SELECT USING (true);

-- ========== سياسات المستخدمين المصادق عليهم ==========
-- للمنتجات
CREATE POLICY "products_auth_all" ON products
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- لصور المنتجات
CREATE POLICY "product_images_auth_all" ON product_images
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- لمعلومات الاتصال
CREATE POLICY "contact_info_auth_all" ON contact_info
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- لإعدادات الموقع
CREATE POLICY "site_settings_auth_all" ON site_settings
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- للاستفسارات
CREATE POLICY "inquiries_public_insert" ON customer_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "inquiries_auth_all" ON customer_inquiries
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- للمستخدمين الإداريين
CREATE POLICY "admin_users_auth_select" ON admin_users
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "admin_sessions_auth_all" ON admin_sessions
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ========== دوال مساعدة ==========

-- دالة تحديث updated_at تلقائياً
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- تطبيق الدالة على الجداول
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_info_updated_at
  BEFORE UPDATE ON contact_info
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_inquiries_updated_at
  BEFORE UPDATE ON customer_inquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ========== انتهى إعداد قاعدة البيانات ==========
-- تم إنشاء الجداول والفهارس والبيانات الافتراضية بنجاح
-- يمكنك الآن استخدام قاعدة البيانات مع تطبيق مركز النجم
