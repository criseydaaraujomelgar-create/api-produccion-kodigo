# API en Producción con DevOps y CI/CD

Proyecto backend construido con Node.js, Express y PostgreSQL, preparado para un entorno de producción usando variables de entorno, monitoreo, plan de backups y despliegue automatizado.

## Integrantes Grupo#17
- Nombre integrante 1: Criseyda Guadalupe Araujo Melgar
- Nombre integrante 2: Claudia Stefani Menjivar
  

## Tecnologías utilizadas
- Node.js
- Express
- PostgreSQL
- Render
- GitHub Actions
- Variables de entorno
- Monitoreo con endpoint /health
- Plan de backups documentado

## Descripción del proyecto
API REST para gestionar tareas simples, con endpoints para consultar, crear registros y verificar el estado del servicio.

## Endpoints

### 1. Estado del servicio
`GET /health`

Respuesta esperada:
```json
{
  "status": "ok",
  "service": "api-produccion-devops",
  "environment": "production",
  "uptimeSeconds": 120,
  "timestamp": "2026-08-04T00:00:00.000Z"
}
API en producción: https://api-kodigo.onrender.com/health
