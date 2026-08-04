require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
});

const createTableSQL = `
  CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

async function migrate() {
  try {
    await pool.query(createTableSQL);

    const countResult = await pool.query(
      'SELECT COUNT(*)::int AS total FROM tasks'
    );

    if (countResult.rows[0].total === 0) {
      await pool.query(`
        INSERT INTO tasks (title, completed)
        VALUES
          ('Primera tarea de ejemplo', false),
          ('Segunda tarea de ejemplo', true);
      `);
      console.log('Tabla creada y datos iniciales insertados.');
    } else {
      console.log('La tabla ya existe. No se insertaron datos iniciales.');
    }

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Error ejecutando migración:', error.message);
    process.exit(1);
  }
}

migrate();