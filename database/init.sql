CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Datos opcionales de ejemplo
INSERT INTO tasks (title, completed)
VALUES
  ('Tarea inicial de demostración', false),
  ('Tarea completada de demostración', true);