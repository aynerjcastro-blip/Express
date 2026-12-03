# Respaldo de la base de datos del colegio (versión PowerShell para Windows).
# Ejecutar en la carpeta del despliegue. Se puede programar con el Programador de tareas.
$ErrorActionPreference = "Stop"
$fecha = Get-Date -Format "yyyy-MM-dd_HHmm"
New-Item -ItemType Directory -Force respaldos | Out-Null
$sql = "respaldos/colegio-$fecha.sql"
docker compose exec -T db pg_dump --clean --if-exists -U colegio colegio | Out-File -Encoding utf8NoBOM $sql
Compress-Archive -Path $sql -DestinationPath "$sql.zip" -Force
Remove-Item $sql
Get-ChildItem respaldos/*.sql.zip | Sort-Object LastWriteTime -Descending | Select-Object -Skip 7 | Remove-Item
Write-Output "Respaldo creado: $sql.zip"
