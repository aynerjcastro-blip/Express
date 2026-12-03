import { Router } from "express";

// Capa HTTP: traduce peticiones a llamadas al servicio.
// Express 5 envía automáticamente al manejador de errores
// cualquier promesa rechazada dentro de una ruta async.
export function crearRutasEstudiantes(servicio) {
  const rutas = Router();

  rutas.get("/", async (req, res) => {
    res.json(await servicio.listar({ grado: req.query.grado }));
  });

  rutas.get("/estadisticas", async (req, res) => {
    res.json(await servicio.estadisticas());
  });

  rutas.get("/:id", async (req, res) => {
    res.json(await servicio.obtener(req.params.id));
  });

  rutas.post("/", async (req, res) => {
    const creado = await servicio.crear(req.body);
    res.status(201).location(`/api/estudiantes/${creado.id}`).json(creado);
  });

  rutas.delete("/:id", async (req, res) => {
    await servicio.eliminar(req.params.id);
    res.status(204).end();
  });

  return rutas;
}
