const express = require('express');
const tasksRouter = require('./routes/tasks.routes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API en producción con Express + PostgreSQL',
    endpoints: {
      health: '/health',
      tasks: '/api/tasks',
      taskById: '/api/tasks/:id',
    },
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'api-produccion-devops',
    environment: process.env.NODE_ENV || 'development',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/tasks', tasksRouter);

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
  });
});

app.use((err, req, res, next) => {
  console.error('Error en la aplicación:', err.message);
  res.status(500).json({
    error: 'Error interno del servidor',
  });
});

module.exports = app;