require('dotenv').config();
const { createReadStream } = require('node:fs');
const { join } = require('node:path');
const { createInterface } = require('node:readline');
const { pool, initialize } = require('./db');

const tables = ['users','studysessions','resources','messages','pomodoros','settings'];

function revive(key, value) {
  if (value && typeof value === 'object' && Object.keys(value).length === 1) {
    if ('$oid' in value) return value.$oid;
    if ('$date' in value) return new Date(value.$date).toISOString();
  }
  return value;
}

async function run(directory) {
  if (!directory) throw Error('Pass the directory of mongoexport files');
  await initialize();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('LOCK TABLE ' + tables.join(',') + ' IN ACCESS EXCLUSIVE MODE');
    for (const table of tables) {
      if ((await client.query('SELECT 1 FROM ' + table + ' LIMIT 1')).rowCount)
        throw Error(table + ' must be empty');
      const { fields } = await client.query('SELECT * FROM ' + table + ' LIMIT 0');
      const input = createReadStream(join(directory, table + '.json'), 'utf8');
      let count = 0;
      for await (const line of createInterface({ input, crlfDelay: Infinity })) {
        if (!line.trim()) continue;
        const doc = JSON.parse(line, revive);
        if (!doc._id) throw Error('Missing _id in ' + table);
        const columns = fields.map(f => f.name).filter(name => Object.hasOwn(doc, name));
        const names = columns.map(name => '"' + name + '"').join(',');
        const params = columns.map((_, i) => '$' + (i+1)).join(',');
        const values = columns.map(name => Array.isArray(doc[name]) ? JSON.stringify(doc[name]) : doc[name]);
        await client.query(`INSERT INTO ${table} (${names}) VALUES (${params})`, values);
        count++;
      }
      console.log(table, count);
    }
    await client.query('COMMIT');
    console.log('Import committed');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally { client.release(); }
}

run(process.argv[2]).catch(error => {
  console.error('Import failed:', error.message);
  process.exitCode = 1;
}).finally(() => pool.end());
