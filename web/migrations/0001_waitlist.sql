-- Waitlist signups. Email is the key, so repeats are ignored.
-- ip_hash is SHA-256 of the visitor IP, only used for rate limiting; the raw IP is never stored.
CREATE TABLE waitlist (
  email      TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  ip_hash    TEXT NOT NULL
);
CREATE INDEX waitlist_ip_time ON waitlist (ip_hash, created_at);
