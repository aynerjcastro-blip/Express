#!/bin/sh
# Respaldo de la base de datos del colegio. Ejecutar en la carpeta del despliegue.
# En un servidor real se programa con cron, por ejemplo cada día a las 2:00:
#   0 2 * * * cd /ruta/despliegue-colegio && ./respaldar.sh >> respaldos/cron.log 2>&1
set -e
# --clean --if-exists: el respaldo incluye DROP ... IF EXISTS, así se puede restaurar
# sobre una base que ya tiene el esquema inicial (db/init) sin errores de duplicados.
FECHA=$(date +%F_%H%M)
mkdir -p respaldos
docker compose exec -T db pg_dump --clean --if-exists -U colegio colegio | gzip > respaldos/colegio-$FECHA.sql.gz
ls -1t respaldos/*.sql.gz | tail -n +8 | xargs -r rm   # conserva los 7 más recientes
echo "Respaldo creado: respaldos/colegio-$FECHA.sql.gz"
