-- SQL Schema for Supabase
-- Run these commands in your Supabase SQL Editor

-- 1. Contacts Table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_area TEXT NOT NULL,
  message TEXT,
  services TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Service Categories Table
CREATE TABLE service_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  image_url TEXT,
  alt_text TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Service Items Table
CREATE TABLE service_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES service_categories(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_items ENABLE ROW LEVEL SECURITY;

-- 5. Public read access for services (anyone can view)
CREATE POLICY "Public can read service categories" ON service_categories
  FOR SELECT USING (true);

CREATE POLICY "Public can read service items" ON service_items
  FOR SELECT USING (true);

-- 6. Public can insert contacts (for contact form)
CREATE POLICY "Anyone can insert contacts" ON contacts
  FOR INSERT WITH CHECK (true);

-- 7. Insert default service categories
INSERT INTO service_categories (title, image_url, alt_text, display_order) VALUES
('Bathrooms', '/src/assets/toilet.png', 'Bathroom cleaning service', 1),
('Kitchen', '/src/assets/kitchen.png', 'Kitchen cleaning service', 2),
('All Rooms', '/src/assets/house.png', 'All rooms cleaning service', 3),
('Bedrooms', '/src/assets/bedroom.png', 'Bedroom cleaning service', 4);

-- 8. Insert default service items for Bathrooms
INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Clean & sanitize sink, counters, toilet, tub/shower', 1
FROM service_categories WHERE title = 'Bathrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Polish mirrors & fixtures', 2
FROM service_categories WHERE title = 'Bathrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Empty trash', 3
FROM service_categories WHERE title = 'Bathrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Scrub tiles and grout', 4
FROM service_categories WHERE title = 'Bathrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Replace toilet paper and towels', 5
FROM service_categories WHERE title = 'Bathrooms';

-- 9. Insert default service items for Kitchen
INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Clean & sanitize countertops', 1
FROM service_categories WHERE title = 'Kitchen';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Wipe down appliances (inside & out)', 2
FROM service_categories WHERE title = 'Kitchen';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Clean sink and faucet', 3
FROM service_categories WHERE title = 'Kitchen';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Sweep and mop floors', 4
FROM service_categories WHERE title = 'Kitchen';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Empty trash and recycling', 5
FROM service_categories WHERE title = 'Kitchen';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Clean stovetop and backsplash', 6
FROM service_categories WHERE title = 'Kitchen';

-- 10. Insert default service items for All Rooms
INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Dust all surfaces and furniture', 1
FROM service_categories WHERE title = 'All Rooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Vacuum carpets and rugs', 2
FROM service_categories WHERE title = 'All Rooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Sweep and mop hard floors', 3
FROM service_categories WHERE title = 'All Rooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Empty wastebaskets', 4
FROM service_categories WHERE title = 'All Rooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Wipe down light switches and door handles', 5
FROM service_categories WHERE title = 'All Rooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Straighten and organize', 6
FROM service_categories WHERE title = 'All Rooms';

-- 11. Insert default service items for Bedrooms
INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Make beds with fresh linens', 1
FROM service_categories WHERE title = 'Bedrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Dust nightstands and dressers', 2
FROM service_categories WHERE title = 'Bedrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Vacuum floors and under beds', 3
FROM service_categories WHERE title = 'Bedrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Empty trash', 4
FROM service_categories WHERE title = 'Bedrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Organize closets (if requested)', 5
FROM service_categories WHERE title = 'Bedrooms';

INSERT INTO service_items (category_id, description, display_order)
SELECT id, 'Clean mirrors and windows', 6
FROM service_categories WHERE title = 'Bedrooms';

-- 12. Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 13. Create triggers for updated_at
CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_service_categories_updated_at BEFORE UPDATE ON service_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
