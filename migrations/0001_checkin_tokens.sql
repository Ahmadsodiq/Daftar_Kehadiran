CREATE TABLE IF NOT EXISTS checkin_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id INTEGER NOT NULL,
  nama TEXT NOT NULL,
  instansi TEXT NOT NULL DEFAULT '-',
  jabatan TEXT NOT NULL DEFAULT '-',
  token TEXT NOT NULL UNIQUE,
  used_at TEXT,
  attendance_id INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_checkin_tokens_event ON checkin_tokens(event_id);
CREATE INDEX IF NOT EXISTS idx_checkin_tokens_token ON checkin_tokens(token);
