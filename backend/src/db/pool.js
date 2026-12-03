import pg from "pg";

// Un único pool de conexiones para toda la aplicación.
export function crearPool(db) {
  return new pg.Pool({
    ...db,
    max: 10,                       // conexiones máximas
    idleTimeoutMillis: 30000,      // cierra conexiones inactivas
    connectionTimeoutMillis: 2000, // no esperar indefinidamente una conexión
  });
}
