import http from "node:http";
import { cargarConfig } from "./config/config.js";
import { crearPool } from "./db/pool.js";
import { crearEstudiantesRepositorio } from "./repositorios/estudiantes.repositorio.js";
import { crearEstudiantesServicio } from "./servicios/estudiantes.servicio.js";
import { crearApp } from "./app.js";

const log = (nivel, mensaje, extra = {}) =>
  console.log(JSON.stringify({ nivel, fecha: new Date().toISOString(), mensaje, ...extra }));

// Composición de dependencias: el único lugar que conoce las implementaciones reales
const config = cargarConfig();
const pool = crearPool(config.db);
const repositorio = crearEstudiantesRepositorio(pool);
const servicio = crearEstudiantesServicio({ repositorio });
const app = crearApp({
  servicio,
  version: config.version,
  verificarSalud: () => pool.query("SELECT 1"),
});

const servidor = http.createServer(app);
servidor.listen(config.puerto, () => {
  log("info", `API escuchando en el puerto ${config.puerto}`, { version: config.version });
});

// Apagado ordenado: `docker stop` envía SIGTERM y espera 10 s antes de SIGKILL.
let apagando = false;
function apagar(senal) {
  if (apagando) return;
  apagando = true;
  log("info", `Señal ${senal} recibida: cerrando el servidor`);

  servidor.close(async () => {
    await pool.end();
    log("info", "Servidor y pool de conexiones cerrados");
    process.exit(0);
  });
  servidor.closeIdleConnections();

  // Si algo se queda colgado, salir antes de que Docker fuerce el cierre
  setTimeout(() => process.exit(1), 8000).unref();
}

process.on("SIGTERM", () => apagar("SIGTERM"));
process.on("SIGINT", () => apagar("SIGINT"));
