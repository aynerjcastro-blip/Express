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
└── .github/workflows/docker.yml   # CI/CD: pruebas, build y push a GHCR
```

## Inicio rápido

```bash
cp .env.example .env
printf "Colegio_Segura_2026" > secrets/db_password.txt
docker compose up -d --build
docker compose ps
```

Abra http://localhost:8080

## Comandos útiles

```bash
# Desarrollo con recarga en caliente (Vite en http://localhost:5173)
docker compose -f compose.yaml -f compose.dev.yaml up --build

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
