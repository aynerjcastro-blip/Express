import { readFileSync } from "node:fs";

// Lee una variable de configuración.
// Si existe NOMBRE_FILE, el valor se lee de ese archivo (patrón de secretos de Docker).
// Si no, se usa la variable de entorno NOMBRE o el valor por defecto.
export function leerVariable(nombre, { porDefecto, entorno = process.env } = {}) {
  const archivo = entorno[`${nombre}_FILE`];
  if (archivo) {
    return readFileSync(archivo, "utf8").trim();
  }
  const valor = entorno[nombre] ?? porDefecto;
  if (valor === undefined || valor === "") {
    throw new Error(`Falta la variable de entorno ${nombre} (o ${nombre}_FILE)`);
  }
  return valor;
}

export function cargarConfig(entorno = process.env) {
  const leer = (nombre, opciones = {}) => leerVariable(nombre, { ...opciones, entorno });

  return {
    puerto: Number(leer("PORT", { porDefecto: "3000" })),
    version: leer("APP_VERSION", { porDefecto: "dev" }),
    db: {
      host: leer("DB_HOST", { porDefecto: "localhost" }),
      port: Number(leer("DB_PORT", { porDefecto: "5432" })),
      database: leer("DB_NAME"),
      user: leer("DB_USER"),
      password: leer("DB_PASSWORD"),
    },
  };
}
