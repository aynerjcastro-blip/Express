import pg from "pg";

// Un único pool de conexiones para toda la aplicación.
export function crearPool(db) {
  const pool = new pg.Pool({
    ...db,
    max: 10,                       // conexiones máximas
    idleTimeoutMillis: 30000,      // cierra conexiones inactivas
    connectionTimeoutMillis: 2000, // no esperar indefinidamente una conexión
  });

  // Si PostgreSQL se detiene o se reemplaza, las conexiones inactivas del pool
  // reciben un error. Sin este manejador, el evento "error" no capturado
  // termina el proceso de Node y la API se cae junto con la base de datos.
  // Con él, la API responde 503 en /api/salud y se recupera sola al volver la base.
  pool.on("error", (err) => {
    console.log(JSON.stringify({
      nivel: "error",
      fecha: new Date().toISOString(),
      mensaje: "Conexión inactiva del pool perdida",
      detalle: err.message,
    }));
  });

  return pool;
}
