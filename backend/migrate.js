// Preview builds without a database must never fall back to production.
if (process.env.DATABASE_URL || process.env.VERCEL_ENV === 'production') {
  const db = require('./db');
  db.initialize()
    .then(() => console.log('Postgres schema ready'))
    .catch(error => {
      console.error('Schema setup failed', error.code);
      process.exitCode = 1;
    })
    .finally(() => db.pool.end());
}
