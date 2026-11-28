-- Unique website visitors (anonymous browser IDs only — no PII)
CREATE TABLE IF NOT EXISTS unique_visitors (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_unique_visitors_created_at
  ON unique_visitors (created_at DESC);

-- Cached total for fast reads; kept in sync with unique_visitors
CREATE TABLE IF NOT EXISTS visitor_stats (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  total INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO visitor_stats (id, total) VALUES (1, 0);
