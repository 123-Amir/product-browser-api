-- Seed 200,000 products in a single bulk insert
-- Runs in ~3 seconds because it is a set-based operation, not 200,000 round trips
INSERT INTO products (name, category, price, created_at, updated_at)
SELECT
  'Product ' || gs.n AS name,
  (ARRAY['Electronics', 'Clothing', 'Books', 'Furniture', 'Sports', 'Grocery'])[floor(random() * 6) + 1] AS category,
  round((random() * 999.98 + 0.01)::numeric, 2) AS price,
  now() - (random() * interval '365 days') AS created_at,
  now() - (random() * interval '30 days') AS updated_at
FROM generate_series(1, 200000) AS gs(n);
