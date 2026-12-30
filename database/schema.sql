PRAGMA foreign_keys = ON;

DROP VIEW IF EXISTS v_products;
DROP TABLE IF EXISTS product_notes;
DROP TABLE IF EXISTS product_images;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name_vi TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  name_vi TEXT NOT NULL,
  name_en TEXT NOT NULL,
  short_vi TEXT,
  short_en TEXT,
  description_vi TEXT,
  description_en TEXT,
  price INTEGER NOT NULL,
  original_price INTEGER,
  rating REAL DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  sold_count INTEGER DEFAULT 0,
  buy_url TEXT NOT NULL,
  buy_platform TEXT NOT NULL,
  source_platform TEXT,
  source_url TEXT,
  is_hot INTEGER DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE product_images (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_vi TEXT,
  alt_en TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE product_notes (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK(type IN ('tip','warning','pro','con')),
  content_vi TEXT NOT NULL,
  content_en TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_sold ON products(sold_count DESC);
CREATE INDEX idx_products_rating ON products(rating DESC, rating_count DESC);
CREATE INDEX idx_products_created ON products(created_at DESC);
CREATE INDEX idx_products_hot ON products(is_hot);
CREATE INDEX idx_images_product ON product_images(product_id, sort_order);
CREATE INDEX idx_notes_product ON product_notes(product_id, sort_order);

CREATE VIEW v_products AS
SELECT
  p.*,
  c.slug AS category_slug,
  c.name_vi AS category_name_vi,
  c.name_en AS category_name_en,
  c.icon AS category_icon,
  (
    SELECT pi.url
    FROM product_images pi
    WHERE pi.product_id = p.id
    ORDER BY pi.sort_order ASC, pi.id ASC
    LIMIT 1
  ) AS thumb
FROM products p
JOIN categories c ON c.id = p.category_id;
