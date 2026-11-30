require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const pool = require('./pool');
(async () => {
  const dir = path.join(__dirname, '../../migrations');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql')).sort();
  try {
    for (const file of files) {
      console.log(`Applying ${file}`);
      const sql = fs.readFileSync(path.join(dir, file), 'utf8');
      await pool.query(sql);
    }
    console.log('Migration files applied.');
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  } finally { await pool.end(); }
})();
