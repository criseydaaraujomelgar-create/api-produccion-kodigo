#!/usr/bin/env bash

set -euo pipefail

mkdir -p backups

TIMESTAMP=$(date +%Y%m%d-%H%M%S)
BACKUP_FILE="backups/api-produccion-devops-$TIMESTAMP.dump"

echo "Creando backup de la base de datos..."
pg_dump "$DATABASE_URL" --format=custom --file="$BACKUP_FILE"

echo "Backup creado en: $BACKUP_FILE"