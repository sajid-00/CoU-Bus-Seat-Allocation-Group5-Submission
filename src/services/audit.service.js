const pool = require('../db/pool');

async function recordAudit(
  { actorId = null, action, entityType, entityId = null, details = {} },
  client = pool
) {
  await client.query(
    `INSERT INTO allocation_audit_logs (actor_id, action, entity_type, entity_id, details)
     VALUES ($1, $2, $3, $4, $5)`,
    [actorId, action, entityType, entityId, JSON.stringify(details)]
  );
}

module.exports = { recordAudit };