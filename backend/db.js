const { Pool } = require('pg');
const { readFileSync } = require('node:fs');
const { randomBytes } = require('node:crypto');

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
const pool = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10000 });
pool.on('error', err => console.error('Postgres connection error', err.code));

async function all(sql, params) {
  return (await pool.query(sql, params)).rows;
}

module.exports = {
  pool, all,
  one: async (sql, params) => (await all(sql, params))[0],
  id: () => randomBytes(12).toString('hex'),
  initialize: () => pool.query(readFileSync(__dirname + '/schema.sql', 'utf8')),
};
