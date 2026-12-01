const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Works from any folder, not only the repo root
const sqlPath = path.join(__dirname, '..', 'migrations', '002_group5_features.sql');
const sql = fs.readFileSync(sqlPath, 'utf8').toLowerCase();

test('feature migration includes waitlist, offers, priority and audit tables', () => {
  for (const table of ['waitlist_entries', 'seat_offers', 'priority_rules', 'allocation_audit_logs']) {
    assert.ok(sql.includes(`create table if not exists ${table}`), `${table} table is present`);
  }
});

test('seat_offers allows only one PENDING offer per seat (not one offer ever)', () => {
  assert.ok(
    sql.includes('create unique index if not exists uq_offers_seat_pending'),
    'partial unique index on pending offers exists'
  );
  assert.ok(sql.includes("where status = 'pending'"), 'index is limited to PENDING offers');
});

test('default priority rules are seeded', () => {
  for (const category of ["'staff'", "'final_year'", "'general'"]) {
    assert.ok(sql.includes(category), `${category} rule is seeded`);
  }
});