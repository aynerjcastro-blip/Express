# syntax=docker/dockerfile:1

# =========================================================
# Imagen de la API (Node.js + Express) con multi-stage build
# Etapas: base -> deps -> desarrollo -> pruebas -> produccion
# =========================================================

ARG NODE_VERSION=22

# ---------- Etapa base: punto de partida común ----------
FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /app

# ---------- Etapa deps: solo dependencias de producción ----------
FROM base AS deps
ENV NODE_ENV=production
# Copiar primero los manifiestos aprovecha la caché de capas:
# si el código cambia pero package*.json no, esta capa se reutiliza.
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# ---------- Etapa desarrollo: todas las dependencias + recarga en caliente ----------
FROM base AS desarrollo
ENV NODE_ENV=development
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---------- Etapa pruebas: si una prueba falla, la construcción falla ----------
FROM desarrollo AS pruebas
RUN npm test

# ---------- Etapa produccion: imagen final, mínima y sin privilegios ----------
FROM base AS produccion
ENV NODE_ENV=production
# La API se ejecuta con node directamente: npm, npx, yarn y corepack no hacen falta en
# producción y traen dependencias con vulnerabilidades (Trivy: cross-spawn crítico).
# "apk upgrade" aplica los parches de seguridad publicados para el sistema base Alpine.
RUN apk upgrade --no-cache && \
    rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /opt/yarn* /usr/local/bin/yarn /usr/local/bin/yarnpkg
LABEL org.opencontainers.image.title="colegio-api" \
      org.opencontainers.image.description="API REST del Sistema de Administración de un Colegio"
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
# La imagen oficial de Node incluye el usuario sin privilegios "node"
USER node
EXPOSE 3000
# Forma exec (JSON): node es el PID 1 y recibe SIGTERM directamente
CMD ["node", "src/server.js"]
