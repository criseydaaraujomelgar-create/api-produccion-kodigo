const express = require('express');
const pool = require('../db');

const router = express.Router();

// Obtener todas las tareas
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, title, completed, created_at FROM tasks ORDER BY created_at DESC LIMIT 100'
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// Obtener una tarea por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT id, title, completed, created_at FROM tasks WHERE id = $1',
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// Crear una nueva tarea
router.post('/', async (req, res, next) => {
  try {
    const { title, completed = false } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        error: 'El campo title es obligatorio y debe ser un texto válido',
      });
    }

    const result = await pool.query(
      `INSERT INTO tasks (title, completed)
       VALUES ($1, $2)
       RETURNING id, title, completed, created_at`,
      [title.trim(), Boolean(completed)]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;