const pool=require('../db/pool');
async function listRules(){const r=await pool.query('SELECT category,rank,enabled FROM priority_rules ORDER BY rank');return r.rows;}
async function updateRule(category,rank,enabled){
 if(!Number.isInteger(rank)||rank<1) throw new Error('rank must be a positive integer');
 const r=await pool.query(`INSERT INTO priority_rules(category,rank,enabled) VALUES($1,$2,$3)
 ON CONFLICT(category) DO UPDATE SET rank=EXCLUDED.rank,enabled=EXCLUDED.enabled RETURNING *`,[category,rank,enabled]);
 return r.rows[0];
}
async function getRank(category){
 const r=await pool.query('SELECT rank FROM priority_rules WHERE category=$1 AND enabled=true',[category]);
 return r.rows[0]?.rank ?? 999;
}
module.exports={listRules,updateRule,getRank};
