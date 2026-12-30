-- Cloudflare D1 schema for K1RA contact enquiries
-- Run once after creating your D1 database:
--   npx wrangler d1 execute k1ra-enquiries --remote --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  service TEXT NOT NULL,
  platform TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  deadline TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  reference_link TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
