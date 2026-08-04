# Plan de Backups

## 1. Objetivo
Garantizar la recuperación de la información crítica de la API en caso de fallo, pérdida de datos o incidente en la infraestructura.

## 2. Alcance
Se respaldará la siguiente información:
- Base de datos PostgreSQL
- Tabla `tasks`
- Datos insertados en la aplicación
- Archivos de configuración del proyecto
- Scripts de base de datos

No se respaldan secretos reales como `.env`, por razones de seguridad. Solo se versiona `.env.example`.

## 3. Información crítica a respaldar
La información más crítica corresponde a la base de datos PostgreSQL, especialmente la tabla:

- `tasks`

Esta tabla contiene los registros operativos principales de la API.

## 4. Tipo de respaldo
Se usarán respaldos lógicos de PostgreSQL mediante `pg_dump`.

Tipo:
- Respaldo completo de base de datos
- Formato personalizado (`custom`)

Ejemplo de comando:
```bash
pg_dump "$DATABASE_URL" --format=custom --file="backup-tasks.dump"