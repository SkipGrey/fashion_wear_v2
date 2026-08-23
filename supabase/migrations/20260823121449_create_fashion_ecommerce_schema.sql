/*
# Fashion E-Commerce Schema

1. New Tables
- `products`: the catalog. Fields:
  - id (uuid, pk)
  - name (text, not null)
  - description (text)
  - retail_price (numeric, not null)
  - wholesale_price (numeric, not null)
  - sizes (text[], default empty)
  - category (text)
  - stock (integer, default 0)
  - image_urls (text[], default empty)
  - featured (boolean, default false)
  - created_at (timestamptz)
- `site_content`: CMS key/value store for editable static text.
  - id (uuid, pk)
  - key (text, unique, not null)
  - value (jsonb, not null)
  - updated_at (timestamptz)

2. Security
- RLS enabled on both tables.
- Products: public read (anon + authenticated), write only by authenticated (admin).
- Site content: public read, write only by authenticated (admin).
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  retail_price numeric(10,2) NOT NULL DEFAULT 0,
  wholesale_price numeric(10,2) NOT NULL DEFAULT 0,
  sizes text[] NOT NULL DEFAULT '{}',
  category text,
  stock integer NOT NULL DEFAULT 0,
  image_urls text[] NOT NULL DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_products" ON products;
CREATE POLICY "admin_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_products" ON products;
CREATE POLICY "admin_update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_products" ON products;
CREATE POLICY "admin_delete_products" ON products FOR DELETE
  TO authenticated USING (true);

CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_content" ON site_content;
CREATE POLICY "public_read_content" ON site_content FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_content" ON site_content;
CREATE POLICY "admin_insert_content" ON site_content FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_content" ON site_content;
CREATE POLICY "admin_update_content" ON site_content FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_content" ON site_content;
CREATE POLICY "admin_delete_content" ON site_content FOR DELETE
  TO authenticated USING (true);
