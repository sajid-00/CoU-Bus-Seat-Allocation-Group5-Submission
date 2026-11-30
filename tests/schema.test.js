const test = require('node:test');
const assert = require('node:assert/strict');
test('feature migration includes waitlist, offers, priority and audit tables', () => {
 const fs=require('node:fs');
 const sql=fs.readFileSync('migrations/002_group5_features.sql','utf8').toLowerCase();
 for (const table of ['waitlist_entries','seat_offers','priority_rules','allocation_audit_logs'])
   assert.ok(sql.includes(`create table if not exists ${table}`), `${table} table is present`);
});
