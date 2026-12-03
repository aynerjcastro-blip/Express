// Registro de peticiones en formato JSON, una línea por petición.
// En contenedores los logs se escriben en stdout: Docker los recoge
// y se consultan con `docker compose logs`.
export function registroPeticiones({ salida = console.log } = {}) {
  return (req, res, next) => {
    const inicio = process.hrtime.bigint();
    res.on("finish", () => {
      if (req.path === "/api/salud") return; // evita el ruido del healthcheck
      const ms = Number(process.hrtime.bigint() - inicio) / 1e6;
      salida(JSON.stringify({
        nivel: "info",
        fecha: new Date().toISOString(),
        metodo: req.method,
        ruta: req.originalUrl,
        estado: res.statusCode,
        ms: Math.round(ms * 10) / 10,
      }));
    });
    next();
  };
}
