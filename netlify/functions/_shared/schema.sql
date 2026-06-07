-- MedConnect 2.0 — Neon Postgres schema
-- Run this once in the Neon SQL editor (neon.tech -> your project -> SQL Editor),
-- or paste it into a query. Safe to re-run (uses IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  exam          TEXT DEFAULT '',
  country       TEXT DEFAULT '',
  attempt       TEXT DEFAULT '1st sitting',
  timezone      TEXT DEFAULT '',
  question_bank TEXT DEFAULT '',
  study_time    TEXT DEFAULT '',
  profile_complete BOOLEAN DEFAULT FALSE,
  pro_active    BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS connections (
  id          SERIAL PRIMARY KEY,
  requester   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status      TEXT NOT NULL DEFAULT 'pending', -- pending | accepted | declined
  created_at  TIMESTAMPTZ DEFAULT now(),
  UNIQUE (requester, recipient)
);

CREATE INDEX IF NOT EXISTS idx_users_exam ON users(exam);
CREATE INDEX IF NOT EXISTS idx_conn_requester ON connections(requester);
CREATE INDEX IF NOT EXISTS idx_conn_recipient ON connections(recipient);
