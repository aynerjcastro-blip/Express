# syntax=docker/dockerfile:1

# =========================================================
# Imagen del frontend (React + Vite + Tailwind) con multi-stage build
# Etapas: base -> desarrollo -> build -> produccion (Nginx)
# =========================================================

ARG NODE_VERSION=22

# ---------- Etapa base ----------
FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /app

# ---------- Etapa desarrollo: servidor de Vite con recarga en caliente ----------
FROM base AS desarrollo
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------- Etapa build: compila la SPA a archivos estáticos ----------
FROM desarrollo AS build
# Variables VITE_* se incrustan en el JavaScript al compilar (no en tiempo de ejecución)
ARG VITE_APP_VERSION=dev
ENV VITE_APP_VERSION=${VITE_APP_VERSION}
RUN npm run build

# ---------- Etapa produccion: solo Nginx y los archivos compilados ----------
FROM nginxinc/nginx-unprivileged:1.29-alpine AS produccion
LABEL org.opencontainers.image.title="colegio-web" \
      org.opencontainers.image.description="Frontend del Sistema de Administración de un Colegio"
# Parches de seguridad del sistema base (Trivy detectó un CVE crítico en brotli-libs
# de la imagen base). Se instala como root y se vuelve al usuario sin privilegios.
USER root
RUN apk upgrade --no-cache
USER 101
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
# La imagen base ya define el usuario sin privilegios (nginx, uid 101) y el CMD
