-- Group 5 features: waitlist, priority rules, seat offers, audit logs

CREATE TABLE IF NOT EXISTS waitlist_entries (
  id BIGSERIAL PRIMARY KEY,
  trip_id BIGINT NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  rider_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  priority_category TEXT NOT NULL DEFAULT 'GENERAL',
  priority_rank INTEGER NOT NULL DEFAULT 4,
  status TEXT NOT NULL DEFAULT 'WAITING',
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (trip_id, rider_id)
);

CREATE INDEX IF NOT EXISTS idx_waitlist_trip_order
  ON waitlist_entries (trip_id, status, priority_rank, joined_at);

CREATE TABLE IF NOT EXISTS priority_rules (
  category TEXT PRIMARY KEY,
  rank INTEGER NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO priority_rules (category, rank, enabled) VALUES
  ('STAFF', 1, true),
  ('FINAL_YEAR', 2, true),
  ('GENERAL', 4, true)
ON CONFLICT (category) DO NOTHING;

CREATE TABLE IF NOT EXISTS seat_offers (
  id BIGSERIAL PRIMARY KEY,
  waitlist_entry_id BIGINT NOT NULL REFERENCES waitlist_entries(id),
  trip_id BIGINT NOT NULL REFERENCES trips(id),
  rider_id BIGINT NOT NULL REFERENCES users(id),
  seat_id BIGINT NOT NULL REFERENCES seats(id),
  offered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING',
  responded_at TIMESTAMPTZ
);

-- If an older version of this migration already created the table with
-- UNIQUE(seat_id), remove it (it blocked re-offering a seat after expiry).
ALTER TABLE seat_offers DROP CONSTRAINT IF EXISTS seat_offers_seat_id_key;

-- Only ONE pending offer per seat at a time; old expired/declined offers are fine.
CREATE UNIQUE INDEX IF NOT EXISTS uq_offers_seat_pending
  ON seat_offers (seat_id) WHERE status = 'PENDING';

CREATE INDEX IF NOT EXISTS idx_offers_rider_status
  ON seat_offers (rider_id, status);

CREATE TABLE IF NOT EXISTS allocation_audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_id BIGINT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id BIGINT,
  details JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);