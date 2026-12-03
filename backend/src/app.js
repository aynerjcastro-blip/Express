import express from "express";
import { HttpError } from "./errores/HttpError.js";
import { crearRutasEstudiantes } from "./rutas/estudiantes.rutas.js";
import { registroPeticiones } from "./middleware/registro.js";

export function manejadorErrores(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      error: { codigo: err.codigo, mensaje: err.message, detalles: err.detalles },
    });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: { codigo: "JSON_INVALIDO", mensaje: "El cuerpo de la petición no es JSON válido" },
    });
  }
  // Error inesperado: se registra completo pero no se expone al cliente
  console.error(JSON.stringify({ nivel: "error", mensaje: err.message, pila: err.stack }));
  res.status(500).json({
    error: { codigo: "ERROR_INTERNO", mensaje: "Ocurrió un error inesperado" },
  });
}

// La aplicación recibe sus dependencias: así se puede probar sin base de datos.
export function crearApp({ servicio, verificarSalud = async () => {}, version = "dev", registrar = true }) {
  const app = express();
  app.disable("x-powered-by");
  if (registrar) app.use(registroPeticiones());
  app.use(express.json({ limit: "100kb" }));

  // Endpoint de salud: lo usan el HEALTHCHECK de Docker y el frontend
  app.get("/api/salud", async (req, res) => {
    try {
      await verificarSalud();
      res.json({ estado: "ok", baseDeDatos: "conectada", version });
    } catch {
      res.status(503).json({ estado: "degradado", baseDeDatos: "sin conexión", version });
    }
  });

  app.use("/api/estudiantes", crearRutasEstudiantes(servicio));

  app.use((req, res) => {
    res.status(404).json({
      error: { codigo: "RUTA_NO_ENCONTRADA", mensaje: `No existe ${req.method} ${req.path}` },
    });
  });

  app.use(manejadorErrores);
  return app;
}
