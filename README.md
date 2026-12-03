# Colegio Docker - Proyecto de práctica de contenerización

Aplicación web de tres capas del **Sistema de Administración de un Colegio** (módulo de estudiantes),
preparada para el taller del curso *Contenerización de Aplicaciones Web*.

| Capa | Tecnología | Contenedor | Puerto |
|------|-----------|------------|--------|
| Frontend | React 19 + Vite + Tailwind CSS v4, servido con Nginx | `web` | 8080 (publicado) |
| Backend | Node.js 22 + Express 5 (API REST en capas) | `api` | 3000 (interno) |
| Persistencia | PostgreSQL 17 | `db` | 5432 (interno) |
| Herramienta opcional | Adminer (perfil `herramientas`) | `adminer` | 8081 |

## Estructura

```
colegio-docker/
├── compose.yaml            # configuración base (similar a producción)
├── compose.dev.yaml        # sobrescritura para desarrollo (bind mounts, recarga en caliente)
├── compose.prod.yaml       # sobrescritura para un VPS (Traefik + HTTPS)
├── .env.example            # variables de Compose (copiar como .env)
├── secrets/                # db_password.txt (no se versiona)
├── db/init/                # scripts SQL de inicialización
├── backend/
│   ├── Dockerfile          # multi-stage: deps, desarrollo, pruebas, produccion
│   ├── src/                # config, db, dominio, repositorios, servicios, rutas, app, server
│   └── test/               # pruebas con node:test
├── frontend/
│   ├── Dockerfile          # multi-stage: desarrollo, build, produccion (Nginx sin privilegios)
│   ├── nginx.conf          # SPA + proxy inverso de /api hacia el servicio api
│   └── src/                # components, hooks, services
├── .github/workflows/docker.yml   # CI/CD: pruebas, escaneo con Trivy, build y push a GHCR
├── respaldar.sh / respaldar.ps1   # respaldo de PostgreSQL (conserva los 7 más recientes)
├── taller/fase2/           # Dockerfiles v1, v2 y forma shell usados en la Fase 2
├── evidencias/             # salidas de comandos, capturas y respaldos de cada fase
└── informe/                # informe del taller (HTML y PDF)
```

## Inicio rápido

```bash
cp .env.example .env
printf "Colegio_Segura_2026" > secrets/db_password.txt
docker compose up -d --build
docker compose ps        # db, api y web deben aparecer (healthy)
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
Set-Content -NoNewline -Path secrets/db_password.txt -Value "Colegio_Segura_2026"
docker compose up -d --build
```

Abra http://localhost:8080

## Desarrollo (recarga en caliente)

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d --build
docker compose -f compose.yaml -f compose.dev.yaml watch --no-up   # reinicia la API al guardar
```

- Frontend con Vite en http://localhost:5173 y API en http://localhost:3000.
- Si el proyecto está en un disco de Windows (no en WSL), los eventos de archivos no llegan
  al contenedor: ponga `VITE_USE_POLLING=true` en `.env` para el frontend y use
  `docker compose watch` para la API (ya configurado en `compose.dev.yaml`).

## Producción

Despliegue desde el registro, sin código fuente, en una carpeta aparte:

```bash
mkdir despliegue-colegio && cd despliegue-colegio
cp -r ../colegio-docker/{compose.yaml,compose.prod.yaml,db,secrets,.env.example,respaldar.sh} .
cp .env.example .env     # IMAGEN_PREFIJO=ghcr.io/<usuario>/colegio y TAG=1.0.0
docker compose pull
docker compose up -d --no-build
```

- Actualizar o revertir: cambie `TAG` en `.env` y repita `pull` y `up -d --no-build`.
- Respaldo: `./respaldar.sh` (Linux/WSL/Git Bash) o `./respaldar.ps1` (PowerShell); conserva los 7 más recientes.
- Restaurar: `gunzip -c respaldos/ARCHIVO.sql.gz | docker compose exec -T db psql -U colegio colegio`
- Con VPS y dominio (Traefik + HTTPS): defina `DOMINIO` y `ACME_EMAIL` en `.env` y use
  `docker compose -f compose.yaml -f compose.prod.yaml up -d --no-build`.

## CI/CD

`.github/workflows/docker.yml` ejecuta, en cada push o pull request a `main`:

1. **pruebas**: construye la etapa `pruebas` del backend (las 20 pruebas con `node:test`).
2. **escaneo**: construye las imágenes de producción y las analiza con Trivy; falla ante vulnerabilidades críticas.
3. **publicar** (solo push y tags `v*.*.*`): publica `colegio-api` y `colegio-web` en GHCR con las etiquetas `1.0.0`, `1.0`, `sha-*` y `latest`.

## Comandos útiles

```bash

# Adminer para explorar la base de datos (http://localhost:8081)
docker compose --profile herramientas up -d

# Logs, recursos y consola SQL
docker compose logs -f api
docker stats
docker compose exec db psql -U colegio -d colegio

# Ejecutar las pruebas del backend dentro de Docker
docker build --target pruebas ./backend

# Detener (conserva los datos) / detener y borrar los datos
docker compose down
docker compose down -v
```

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/salud` | Estado de la API y de la base de datos |
| GET | `/api/estudiantes?grado=5` | Lista (filtro opcional por grado) |
| GET | `/api/estudiantes/estadisticas` | Total y conteo por grado |
| GET | `/api/estudiantes/:id` | Un estudiante |
| POST | `/api/estudiantes` | Crea (`documento`, `nombre`, `apellido`, `grado`) |
| DELETE | `/api/estudiantes/:id` | Elimina |

## Ejecutar sin Docker (opcional)

Con PostgreSQL local y la base creada con los scripts de `db/init`:

```bash
cd backend && npm install
DB_NAME=colegio DB_USER=colegio DB_PASSWORD=... npm run dev
cd ../frontend && npm install && npm run dev
```
